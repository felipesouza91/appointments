"use server";
import { api } from "@/lib/api";
import { CreateStoreDTO, Store } from "@/lib/store.service";
import { cookies } from "next/headers";

export const createStore = async (data: CreateStoreDTO): Promise<Store> => {
  try {
    const cookie = await cookies();
    const authToken = cookie.get("auth")?.value;
    const { data: result } = await api.post<Store>("/store", data, {
      headers: {
        Authorization: `Bearer ${authToken}`,
      },
    });
    return result;
  } catch (error) {
    throw error;
  }
};
