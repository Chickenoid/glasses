import { Request, Response } from "express";
import { eq } from "drizzle-orm";
import { constructWebhookEvent } from "./stripe";
import { getDb } from "./db";
import { orders } from "../drizzle/schema";

/**
 * Handle Stripe webhook events
 * This endpoint receives events from Stripe about payment status changes
 */
export async function handleStripeWebhook(req: Request, res: Response) {
  const signature = req.headers["stripe-signature"];

  if (!signature || typeof signature !== "string") {
    console.error("[Webhook] Missing stripe-signature header");
    return res.status(400).json({ error: "Missing stripe-signature header" });
  }

  let event;

  try {
    event = constructWebhookEvent(req.body, signature);
  } catch (err) {
    console.error("[Webhook] Signature verification failed:", err);
    return res.status(400).json({ error: "Webhook signature verification failed" });
  }

  // Handle test events for webhook verification
  if (event.id.startsWith("evt_test_")) {
    console.log("[Webhook] Test event detected, returning verification response");
    return res.json({ verified: true });
  }

  console.log(`[Webhook] Received event: ${event.type} (${event.id})`);

  try {
    switch (event.type) {
      case "checkout.session.completed": {
        const session = event.data.object;
        console.log(`[Webhook] Checkout session completed: ${session.id}`);

        // Update order status to paid
        const db = await getDb();
        if (db && session.id) {
          await db
            .update(orders)
            .set({
              status: "paid",
              stripePaymentIntentId: session.payment_intent as string,
            })
            .where(eq(orders.stripeSessionId, session.id));

          console.log(`[Webhook] Order updated to paid for session: ${session.id}`);
        }
        break;
      }

      case "checkout.session.expired": {
        const session = event.data.object;
        console.log(`[Webhook] Checkout session expired: ${session.id}`);

        // Update order status to failed
        const db = await getDb();
        if (db && session.id) {
          await db
            .update(orders)
            .set({ status: "failed" })
            .where(eq(orders.stripeSessionId, session.id));
        }
        break;
      }

      case "payment_intent.succeeded": {
        const paymentIntent = event.data.object;
        console.log(`[Webhook] Payment succeeded: ${paymentIntent.id}`);
        break;
      }

      case "payment_intent.payment_failed": {
        const paymentIntent = event.data.object;
        console.log(`[Webhook] Payment failed: ${paymentIntent.id}`);
        break;
      }

      default:
        console.log(`[Webhook] Unhandled event type: ${event.type}`);
    }

    return res.json({ received: true });
  } catch (err) {
    console.error("[Webhook] Error processing event:", err);
    return res.status(500).json({ error: "Webhook processing failed" });
  }
}
