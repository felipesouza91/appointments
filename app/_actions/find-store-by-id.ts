"use server";
import { api } from "@/lib/api";
import { Store } from "@/lib/types/store";
import { AxiosError } from "axios";
import { cookies } from "next/headers";

export const loadStoreById = async (id: string): Promise<Store | null> => {
  try {
    const cookie = await cookies();
    const authToken = cookie.get("auth")?.value;
    const { data } = await api.get<Store>(`/store/${id}`, {
      headers: {
        Authorization: `Bearer ${authToken}`,
      },
    });
    return data;
  } catch (error) {
    console.log(error);
    if (error instanceof AxiosError) {
      if (error.code === "ETIMEDOUT") {
        throw new Error("Request timed out");
      }
      if (error.status && error.status === 404) {
        return null;
      }
      throw new Error("Unknown error, try again later.");
    }
    throw new Error("Internal server error");
  }
};
