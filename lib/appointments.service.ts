import { api } from "./api";

export type AppointmentStoreResume = {
  id: string;
  name: string;
};

export type Appointment = {
  id: string;
  scheduledAt: Date;
  createdAt: Date;
  clientName: string;
  clientPhone: string;
  store: AppointmentStoreResume;
};

type LoadAppointmentsQuery = {
  storeId?: string;
  date?: Date;
};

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
