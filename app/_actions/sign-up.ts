"use server";

import { api } from "@/lib/api";
import { AxiosError } from "axios";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

type SignInInput = {
  name: string;
  phone: string;
  email: string;
  password: string;
};

export async function signUpAction(data: SignInInput) {
  const cookie = await cookies();
  let shouldRedirect = false;
  try {
    const result = await api.post("/auth/register", data);
    shouldRedirect = true;
  } catch (error) {
    console.error(typeof error);
    if (error instanceof AxiosError) {
      return {
        success: false,
        error: error.response?.data.detail,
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
