import { COOKIE_NAME } from "@shared/const";
import { eq } from "drizzle-orm";
import { z } from "zod";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { protectedProcedure, publicProcedure, router } from "./_core/trpc";
import { getDb } from "./db";
import { createCheckoutSession, getCheckoutSession, CartItem } from "./stripe";
import { orders, users } from "../drizzle/schema";

// Cart item schema for validation
const cartItemSchema = z.object({
  productId: z.string(),
  name: z.string(),
  price: z.number(),
  quantity: z.number(),
  image: z.string(),
});

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  checkout: router({
    // Create a checkout session
    createSession: protectedProcedure
      .input(z.object({
        items: z.array(cartItemSchema),
      }))
      .mutation(async ({ ctx, input }) => {
        const { items } = input;
        const origin = ctx.req.headers.origin || `${ctx.req.protocol}://${ctx.req.headers.host}`;

        // Create Stripe checkout session
        const { sessionId, url, totalAmount } = await createCheckoutSession({
          items: items as CartItem[],
          userId: ctx.user.id,
          userEmail: ctx.user.email,
          userName: ctx.user.name,
          origin,
        });

        // Create pending order in database
        const db = await getDb();
        if (db) {
          await db.insert(orders).values({
            userId: ctx.user.id,
            stripeSessionId: sessionId,
            status: "pending",
            totalAmount,
            currency: "usd",
            items: items,
            customerEmail: ctx.user.email,
          });
        }

        return { url, sessionId };
      }),

    // Get checkout session details (for success page)
    getSession: protectedProcedure
      .input(z.object({
        sessionId: z.string(),
      }))
      .query(async ({ input }) => {
        const session = await getCheckoutSession(input.sessionId);
        return {
          status: session.payment_status,
          customerEmail: session.customer_email,
          amountTotal: session.amount_total,
          currency: session.currency,
        };
      }),
  }),

  orders: router({
    // Get user's orders
    list: protectedProcedure.query(async ({ ctx }) => {
      const db = await getDb();
      if (!db) return [];

      const userOrders = await db
        .select()
        .from(orders)
        .where(eq(orders.userId, ctx.user.id))
        .orderBy(orders.createdAt);

      return userOrders.reverse(); // Most recent first
    }),

    // Get single order by ID
    getById: protectedProcedure
      .input(z.object({ orderId: z.number() }))
      .query(async ({ ctx, input }) => {
        const db = await getDb();
        if (!db) return null;

        const [order] = await db
          .select()
          .from(orders)
          .where(eq(orders.id, input.orderId))
          .limit(1);

        // Ensure user can only access their own orders
        if (!order || order.userId !== ctx.user.id) {
          return null;
        }

        return order;
      }),
  }),
});

export type AppRouter = typeof appRouter;
