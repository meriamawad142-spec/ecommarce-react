"use server"
import { registerSchemaType } from '@/schemas/auth.schema';
import { loginSchemaType } from '@/schemas/auth.schema';
import { cookies } from 'next/headers';


export async function registerUser(data: registerSchemaType) {
  try {
    const res = await fetch(
      "https://ecommerce.routemisr.com/api/v1/auth/signup",
      {
        method: "POST",
        body: JSON.stringify(data),
        headers: {
          "content-type": "application/json",
        },
      }
    );

    const result = await res.json();

    console.log("status:", res.status);
    console.log("result:", result);

    return {
      ok: res.ok,
      message: result.message,
    };
  } catch (error) {
    console.log(error);

    return {
      ok: false,
      message: "Something went wrong. Please try again.",
    };
  }
}

export async function LoginUser(data: loginSchemaType) {
  
}
