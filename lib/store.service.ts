import { api } from "./api";

export type Store = {
  id: string;
  name: string;
  description: string;
  address: string;
  scheduleDuration: number;
  createdAt: Date;
  updatedAt: Date;
};

export const loadStores = async (): Promise<Store[]> => {
  try {
    const { data } = await api.get<Store[]>("/store", {
      withCredentials: true,
    });
    console.log(data);
    return data;
  } catch (error) {
    console.error("Error loading stores:", error);
    throw error;
  }
};
