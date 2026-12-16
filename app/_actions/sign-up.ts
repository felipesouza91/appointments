"use server";

import { api } from "@/lib/api";
import { AxiosError } from "axios";
import { redirect } from "next/navigation";

type SignInInput = {
  name: string;
  phone: string;
  email: string;
  password: string;
};

export async function signUpAction(data: SignInInput) {
  let shouldRedirect = false;
  try {
    const result = await api.post("/auth/register", data);
    shouldRedirect = true;
  } catch (error) {
    if (error instanceof AxiosError) {
      if (error.code === "ETIMEDOUT") {
        return {
          success: false,
          error: "Request timed out",
        };
      }
      if (error.status && error.status >= 400 && error.status <= 599) {
        return {
          success: false,
          error: error.response?.data?.detail || error.message,
        };
      }

      return {
        success: false,
        error: "Unknown error, try again later.",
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
