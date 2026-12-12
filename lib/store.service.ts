import { cookies } from "next/headers";
import { api } from "./api";

export type StorePeriod = {
  id: string;
  day: string;
  startHour: string;
  endHour: string;
};

export type StoreResume = {
  id: string;
  name: string;
  description?: string;
  address: string;
  scheduleDuration: number;
  createdAt: Date;
  updatedAt: Date;
};

export type Store = {
  id: string;
  name: string;
  description?: string;
  address: string;
  scheduleDuration: number;
  createdAt: Date;
  updatedAt: Date;
  configurations: StorePeriod[];
};

export type Period = {
  date: Date;
  available: boolean;
};

export type StoreWithPeriods = {
  id: string;
  name: string;
  description?: string;
  address: string;
  scheduleDuration: number;
  createdAt: Date;
  updatedAt: Date;
  slug: string;
  periods: Period[];
};

export type PeriodCreateStoreDTO = {
  day: string;
  startHour: string;
  endHour: string;
};

export type CreateStoreDTO = {
  name: string;
  description?: string;
  address: string;
  scheduleDuration: number;
  configurations: PeriodCreateStoreDTO[];
};

export const loadStores = async (): Promise<StoreResume[]> => {
  try {
    const cookieStore = await cookies();
    const auth = cookieStore.get("auth")?.value;
    const { data } = await api.get<StoreResume[]>("/store", {
      headers: {
        Authorization: `Bearer ${auth}`,
      },
      withCredentials: true,
    });
    return data;
  } catch (error) {
    console.error("Error loading stores:", error);
    throw error;
  }
};

export const createStore = async (data: CreateStoreDTO): Promise<Store> => {
  try {
    const cookieStore = await cookies();
    const auth = cookieStore.get("auth")?.value;
    const { data: result } = await api.post<Store>("/store", data, {
      headers: {
        Authorization: `Bearer ${auth}`,
      },
    });
    return result;
  } catch (error) {
    throw error;
  }
};

export const updateStore = async (
  id: string,
  data: CreateStoreDTO,
): Promise<Store> => {
  try {
    const cookieStore = await cookies();
    const auth = cookieStore.get("auth")?.value;
    const { data: result } = await api.put<Store>(`/store/${id}`, data, {
      headers: {
        Authorization: `Bearer ${auth}`,
      },
      withCredentials: true,
    });
    return result;
  } catch (error) {
    throw error;
  }
};
