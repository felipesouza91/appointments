"use server";
import { api } from "@/lib/api";
import { Store } from "@/lib/store.service";
import { cookies } from "next/headers";

export const loadStoreById = async (id: string): Promise<Store> => {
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
    //console.error("Error loading stores:", error);
    throw error;
  }
};
