"use server";

import { api } from "@/lib/api";
import { StoreWithPeriods } from "@/lib/types/store";
import { AxiosError } from "axios";

export async function findStoreBySlug(
  slug: string,
): Promise<StoreWithPeriods | null> {
  try {
    const { data } = await api.get<StoreWithPeriods>(`/store/${slug}/info`);
    return {
      ...data,
      periods: data.periods.map((period) => ({
        ...period,
        date: new Date(period.date),
      })),
    };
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
}
