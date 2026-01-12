import Stripe from "stripe";
import { ENV } from "./_core/env";

// Initialize Stripe with the secret key
export const stripe = new Stripe(ENV.stripeSecretKey!, {
  apiVersion: "2025-12-15.clover",
});

export type CartItem = {
  productId: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
};

/**
 * Create a Stripe Checkout Session for the given cart items
 */
export async function createCheckoutSession({
  items,
  userId,
  userEmail,
  userName,
  origin,
}: {
  items: CartItem[];
  userId: number;
  userEmail: string | null;
  userName: string | null;
  origin: string;
}) {
  // Calculate total amount in cents
  const totalAmount = items.reduce((sum, item) => sum + item.price * item.quantity * 100, 0);

  const session = await stripe.checkout.sessions.create({
    payment_method_types: ["card"],
    mode: "payment",
    customer_email: userEmail || undefined,
    client_reference_id: userId.toString(),
    allow_promotion_codes: true,
    line_items: items.map((item) => ({
      price_data: {
        currency: "usd",
        product_data: {
          name: item.name,
          images: [`${origin}${item.image}`],
        },
        unit_amount: Math.round(item.price * 100), // Convert to cents
      },
      quantity: item.quantity,
    })),
    metadata: {
      user_id: userId.toString(),
      customer_email: userEmail || "",
      customer_name: userName || "",
      items: JSON.stringify(items),
    },
    success_url: `${origin}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${origin}/checkout/cancel`,
  });

  return {
    sessionId: session.id,
    url: session.url,
    totalAmount,
  };
}

/**
 * Verify and construct a Stripe webhook event
 */
export function constructWebhookEvent(payload: Buffer, signature: string) {
  return stripe.webhooks.constructEvent(payload, signature, ENV.stripeWebhookSecret!);
}

/**
 * Retrieve a checkout session by ID
 */
export async function getCheckoutSession(sessionId: string) {
  return stripe.checkout.sessions.retrieve(sessionId, {
    expand: ["payment_intent", "line_items"],
  });
}
