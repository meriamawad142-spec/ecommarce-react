"use server";

import { getMyToken } from "@/utilities";
import { decode } from "next-auth/jwt";
import { cookies } from "next/headers";
import type { CartProductType } from "@/api/types/product.type";
export async function addToCart(productId: string) {
const token=await getMyToken()
const res = await fetch(`https://ecommerce.routemisr.com/api/v2/cart`, {
    method: "POST",
    headers: {
        token: token as string,
        "content-type": "application/json",
    },
    body: JSON.stringify({ productId: productId }),
});

const data = await res.json();
return data

}
export async function getLoggedUserCart() {
const token=await getMyToken()
const res = await fetch(`https://ecommerce.routemisr.com/api/v1/cart`, {
    method: "GET",
    headers: {
        token: token as string,
        "content-type": "application/json",
    },

});

const data = await res.json();
return data

}
// actions/cart.action.ts
export async function getCartCount() {
  const token = await getMyToken();
  if (!token) return 0;

  const res = await fetch("https://ecommerce.routemisr.com/api/v1/cart", {
    headers: { token: token as string },
    cache: "no-store",
  });

  const data = await res.json();
  const products: { count: number }[] = data?.data?.products ?? [];
  return products.reduce((total, p) => total + p.count, 0);
}
export async function updateProductQuantity(productId:string,count:number) {
  const token = await getMyToken();
  if (!token) {
    throw new Error("please Login First")
  };

  const res = await fetch(`https://ecommerce.routemisr.com/api/v1/cart/${productId}`, {
   method:"PUT",
   headers:{
    token:token as string,
    "content-type":"application/json"
   },
   body :JSON.stringify({count:count}),
  });

  const data = await res.json();
  return data;
}
import { revalidatePath } from "next/cache";

export async function removeCartItem(productId: string) {
  const token = await getMyToken();

  const res = await fetch(
    `https://ecommerce.routemisr.com/api/v1/cart/${productId}`,
    {
      method: "DELETE",
      headers: { token: token as string },
    }
  );

  const data = await res.json();
  revalidatePath("/", "layout"); // يحدّث عداد الـ Navbar
  return data;
}

export async function clearCart() {
  const token = await getMyToken();

  const res = await fetch("https://ecommerce.routemisr.com/api/v1/cart", {
    method: "DELETE",
    headers: { token: token as string },
  });

  const data = await res.json();
  revalidatePath("/", "layout");
  return data;
}