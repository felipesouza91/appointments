"use server";
import { api } from "@/lib/api";
import { AxiosError } from "axios";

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
): Promise<GetAppointmentByIdResponse | null> => {
  try {
    const { data } = await api.get<GetAppointmentByIdResponse>(
      `/appointments/${id}`,
    );
    return data;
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
};
