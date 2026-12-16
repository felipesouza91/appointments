import { UTCDate } from "@date-fns/utc";
import { AxiosError } from "axios";
import { formatISO } from "date-fns";
import { api } from "./api";
import {
  Appointment,
  AppointmentResponse,
  CreateAppoinmentInput,
  LoadAppointmentsQuery,
} from "./types/appointment";
import { Period } from "./types/store";

export async function loadAppointments({
  date,
  storeId,
}: LoadAppointmentsQuery): Promise<Appointment[]> {
  try {
    const { data } = await api.get<Appointment[]>("/appointments", {
      withCredentials: true,
      params: {
        date,
        storeId,
      },
    });
    return data.map((appointment) => ({
      ...appointment,
      scheduledAt: new Date(appointment.scheduledAt),
      createdAt: new Date(appointment.createdAt),
    }));
  } catch (error) {
    throw error;
  }
}

export async function findAppointmentsPeriods({
  date,
  storeId,
}: LoadAppointmentsQuery): Promise<Period[]> {
  try {
    const { data } = await api.get<Period[]>(`/store/${storeId}/periods`, {
      withCredentials: true,
      params: {
        date,
      },
    });
    return data.map((period) => ({
      ...period,
      date: new Date(period.date),
    }));
  } catch (error) {
    throw error;
  }
}

export async function createAppointment(
  data: CreateAppoinmentInput,
): Promise<AppointmentResponse> {
  try {
    const utcDate = formatISO(new UTCDate(data.scheduledAt));
    const response = await api.post<AppointmentResponse>(
      "/appointments",
      {
        ...data,
        scheduledAt: utcDate,
      },
      {
        withCredentials: true,
      },
    );
    return response.data;
  } catch (error) {
    if (error instanceof AxiosError) {
      throw new Error(error.response?.data?.detail || "Unknown error");
    }
    throw new Error("Internal server error, try again later!");
  }
}
