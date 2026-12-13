import { api } from "@/lib/api";
import { CreateStoreDTO, Store } from "@/lib/types/store";

export const updateStore = async (
  id: string,
  data: CreateStoreDTO,
): Promise<Store> => {
  try {
    const { data: result } = await api.put<Store>(`/store/${id}`, data, {
      withCredentials: true,
    });
    return result;
  } catch (error) {
    throw error;
  }
};
