"use server";

import { cookies } from "next/headers";
import { decode } from "next-auth/jwt";

const BASE = "https://ecommerce.routemisr.com/api/v1";

export type ShippingAddress = {
  details: string;
  phone: string;
  city: string;
};

// ⚠️ لو في cart.action.ts عندك function بتجيب الـ token، استخدمها هنا بدل دي.
// دي بتفترض إن الـ token متخزن في الـ JWT بتاع next-auth باسم "token".
async function getAuthToken(): Promise<string | null> {
  const store = await cookies();
  const raw =
    store.get("__Secure-next-auth.session-token")?.value ??
    store.get("next-auth.session-token")?.value;

  if (!raw) return null;

  const decoded = await decode({
    token: raw,
    secret: process.env.NEXTAUTH_SECRET!,
  });

  return (decoded as { token?: string } | null)?.token ?? null;
}

// POST /api/v1/orders/:cartId  (Cash on Delivery)
export async function createCashOrder(
  cartId: string,
  shippingAddress: ShippingAddress
) {
  const token = await getAuthToken();
  if (!token) return { status: "error", message: "Please login first" };

  const res = await fetch(`${BASE}/orders/${cartId}`, {
    method: "POST",
    headers: { "Content-Type": "application/json", token },
    body: JSON.stringify({ shippingAddress }),
    cache: "no-store",
  });

  return res.json();
}

// POST /api/v1/orders/checkout-session/:cartId?url=...  (Stripe)
export async function createCheckoutSession(
  cartId: string,
  shippingAddress: ShippingAddress,
  returnUrl: string
) {
  const token = await getAuthToken();
  if (!token) return { status: "error", message: "Please login first" };

  const res = await fetch(
    `${BASE}/orders/checkout-session/${cartId}?url=${encodeURIComponent(returnUrl)}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json", token },
      body: JSON.stringify({ shippingAddress }),
      cache: "no-store",
    }
  );

  return res.json();
}