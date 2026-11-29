"use server";

import { api } from "@/lib/api";
import { AxiosError } from "axios";
import { redirect } from "next/navigation";
import { SignUpSchemaType } from "./signup/components/signup-form";

export async function signUpAction({
  userName,
  phoneNumer,
  email,
  password,
}: SignUpSchemaType) {
  let shouldRedirect = false;
  try {
    const result = await api.post("/auth/register", {
      name: userName,
      password,
      phone: phoneNumer,
      email,
    });
    shouldRedirect = true;
  } catch (error) {
    console.error(typeof error);
    if (error instanceof AxiosError) {
      return {
        success: false,
        error: error.response?.data,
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
