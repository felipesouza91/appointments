export type AppointmentResponse = {
  id: string;
  scheduledAt: Date;
  createdAt: Date;
  clientName: string;
  clientPhone: string;
};

export type AppointmentStoreResume = {
  id: string;
  name: string;
};

export type CreateAppoinmentInput = {
  clientName: string;
  clientPhone: string;
  scheduledAt: Date;
  storeId: string;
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
