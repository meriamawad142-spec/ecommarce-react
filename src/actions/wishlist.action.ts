// actions/wishlist.action.ts
"use server";

import { getMyToken } from "@/utilities";



const BASE = "https://ecommerce.routemisr.com/api/v1/wishlist";

export async function getWishlist() {
  const token = await getMyToken();
  if (!token) return { status: "fail", count: 0, data: [] };

  const res = await fetch(BASE, {
    headers: { token: token as string },
    cache: "no-store",
  });

  return res.json();
}

export async function addToWishlist(productId: string) {
  const token = await getMyToken();

  const res = await fetch(BASE, {
    method: "POST",
    headers: {
      token: token as string,
      "content-type": "application/json",
    },
    body: JSON.stringify({ productId }),
  });

  return res.json();
}

export async function removeFromWishlist(productId: string) {
  const token = await getMyToken();

  const res = await fetch(`${BASE}/${productId}`, {
    method: "DELETE",
    headers: { token: token as string },
  });

  return res.json();
}