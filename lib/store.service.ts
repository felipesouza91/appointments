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
    const { data } = await api.get<StoreResume[]>("/store", {
      withCredentials: true,
    });
    console.log(data);
    return data;
  } catch (error) {
    console.error("Error loading stores:", error);
    throw error;
  }
};

// export const loadStoreById = async (id: string): Promise<Store> => {
//   try {
//     const { data } = await api.get<Store>(`/store/${id}`, {
//       withCredentials: true,
//     });
//     console.log(data);
//     return data;
//   } catch (error) {
//     console.error("Error loading stores:", error);
//     throw error;
//   }
// };

export const createStore = async (data: CreateStoreDTO): Promise<Store> => {
  try {
    const { data: result } = await api.post<Store>("/store", data, {
      withCredentials: true,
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
    const { data: result } = await api.put<Store>(`/store/${id}`, data, {
      withCredentials: true,
    });
    return result;
  } catch (error) {
    throw error;
  }
};
