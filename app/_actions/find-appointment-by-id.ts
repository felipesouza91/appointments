"use server";
import { api } from "@/lib/api";

export type GetAppointmentStoreResponse = {
  id: string;
  name: string;
  address: string;
  scheduleDuration: number;
};

export type GetAppointmentByIdResponse = {
  id: string;
  scheduledAt: Date;
  createdAt: Date;
  clientName: string;
  clientPhone: string;
  store: GetAppointmentStoreResponse;
};

export const loadAppointmentById = async (
  id: string,
): Promise<GetAppointmentByIdResponse> => {
  try {
    const { data } = await api.get<GetAppointmentByIdResponse>(
      `/appointments/${id}`,
    );
    return data;
  } catch (error) {
    throw error;
  }
};
