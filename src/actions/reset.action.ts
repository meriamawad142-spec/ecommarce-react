
"use server";

import { getMyToken } from "@/utilities";

// 1. Forgot Password
export async function forgotPassword(email: string) {
  const res = await fetch(
    "https://ecommerce.routemisr.com/api/v1/auth/forgotPasswords",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email,
      }),
    }
  );

  const data = await res.json();
  return data;
}

// 2. Verify Reset Code
export async function verifyResetCode(resetCode: string) {
  const res = await fetch(
    "https://ecommerce.routemisr.com/api/v1/auth/verifyResetCode",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        resetCode,
      }),
    }
  );

  const data = await res.json();
  return data;
}

// 3. Reset Password (Forgot Password Flow)
export async function resetPassword(
  email: string,
  newPassword: string,
  confirmPassword: string
) {
  const res = await fetch(
    "https://ecommerce.routemisr.com/api/v1/auth/resetPassword",
    {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email,
        newPassword,
        confirmPassword,
      }),
    }
  );

  const data = await res.json();
  return data;
}

// 4. Change Logged User Password
export async function changeMyPassword(
  currentPassword: string,
  password: string,
  rePassword: string
) {
  const token = await getMyToken();

  if (!token) {
    return {
      message: "You must be logged in",
    };
  }

  const res = await fetch(
    "https://ecommerce.routemisr.com/api/v1/users/changeMyPassword",
    {
      method: "PUT",
      headers: {
        token: token as string,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        currentPassword,
        password,
        rePassword,
      }),
    }
  );

  const data = await res.json();
  return data;
}

// 5. Update Logged User Data
export async function updateLoggedUserData(
  name: string,
  email: string,
  phone: string
) {
  const token = await getMyToken();

  if (!token) {
    return {
      message: "You must be logged in",
    };
  }

  const res = await fetch(
    "https://ecommerce.routemisr.com/api/v1/users/updateMe/",
    {
      method: "PUT",
      headers: {
        token: token as string,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name,
        email,
        phone,
      }),
    }
  );

  const data = await res.json();
  return data;
}
