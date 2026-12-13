import { api } from "@/lib/api";
import { StoreResume } from "@/lib/types/store";

export const loadStores = async (): Promise<StoreResume[]> => {
  try {
    const { data } = await api.get<StoreResume[]>("/store", {
      withCredentials: true,
    });
    return data;
  } catch (error) {
    console.error("Error loading stores:", error);
    throw error;
  }
};
