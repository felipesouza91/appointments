"use server";

import { api } from "@/lib/api";
import { StoreWithPeriods } from "@/lib/store.service";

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
    console.error("Error finding store by slug:", error);
    return null;
  }
}
