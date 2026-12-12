"use server";

import { api } from "@/lib/api";
import { AxiosError } from "axios";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

type SignInInput = {
  email: string;
  password: string;
};

export async function signInAction(data: SignInInput) {
  const cookie = await cookies();
  let shouldRedirect = false;
  try {
    const response = await api.post("/auth/sign-in", data);
    cookie.set("auth", response.data.accessToken, {
      httpOnly: true,
      secure: true,
      domain: process.env.NEXT_PUBLIC_API_URL,
    });
    shouldRedirect = true;
  } catch (error) {
    console.log(error);
    if (error instanceof AxiosError) {
      console.log(error.cause);
      return {
        success: false,
        error: error.response?.data?.detail || error.message,
      };
    }
    return {
      success: false,
      error: "Internal server error",
    };
  }

  if (shouldRedirect) {
    redirect("/manage-stores");
  }
}
