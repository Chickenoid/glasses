import { describe, expect, it, vi } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

// Mock the Stripe module
vi.mock("./stripe", () => ({
  createCheckoutSession: vi.fn().mockResolvedValue({
    sessionId: "cs_test_123",
    url: "https://checkout.stripe.com/test",
    totalAmount: 34900,
  }),
  getCheckoutSession: vi.fn().mockResolvedValue({
    payment_status: "paid",
    customer_email: "test@example.com",
    amount_total: 34900,
    currency: "usd",
  }),
}));

// Mock the database
vi.mock("./db", () => ({
  getDb: vi.fn().mockResolvedValue({
    insert: vi.fn().mockReturnValue({
      values: vi.fn().mockResolvedValue(undefined),
    }),
    select: vi.fn().mockReturnValue({
      from: vi.fn().mockReturnValue({
        where: vi.fn().mockReturnValue({
          orderBy: vi.fn().mockResolvedValue([]),
          limit: vi.fn().mockResolvedValue([]),
        }),
      }),
    }),
  }),
}));

type AuthenticatedUser = NonNullable<TrpcContext["user"]>;

function createAuthContext(): TrpcContext {
  const user: AuthenticatedUser = {
    id: 1,
    openId: "test-user",
    email: "test@example.com",
    name: "Test User",
    loginMethod: "manus",
    role: "user",
    stripeCustomerId: null,
    createdAt: new Date(),
    updatedAt: new Date(),
    lastSignedIn: new Date(),
  };

  return {
    user,
    req: {
      protocol: "https",
      headers: {
        origin: "https://example.com",
        host: "example.com",
      },
    } as TrpcContext["req"],
    res: {
      clearCookie: vi.fn(),
    } as unknown as TrpcContext["res"],
  };
}

describe("checkout.createSession", () => {
  it("creates a checkout session for authenticated user", async () => {
    const ctx = createAuthContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.checkout.createSession({
      items: [
        {
          productId: "1",
          name: "Test Product",
          price: 349,
          quantity: 1,
          image: "/images/test.jpg",
        },
      ],
    });

    expect(result).toHaveProperty("url");
    expect(result).toHaveProperty("sessionId");
    expect(result.url).toBe("https://checkout.stripe.com/test");
    expect(result.sessionId).toBe("cs_test_123");
  });
});

describe("checkout.getSession", () => {
  it("retrieves checkout session details", async () => {
    const ctx = createAuthContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.checkout.getSession({
      sessionId: "cs_test_123",
    });

    expect(result).toHaveProperty("status");
    expect(result).toHaveProperty("customerEmail");
    expect(result.status).toBe("paid");
  });
});

describe("orders.list", () => {
  it("returns empty array for user with no orders", async () => {
    const ctx = createAuthContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.orders.list();

    expect(Array.isArray(result)).toBe(true);
  });
});
