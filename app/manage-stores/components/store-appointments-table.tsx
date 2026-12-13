import { loadAppointments } from "@/lib/appointments.service";
import { Appointment } from "@/lib/types/appointment";
import { format } from "date-fns";
import { CalendarDays } from "lucide-react";
import React, { useEffect, useState } from "react";
type StoreAppointmentTableProps = {
  storeId?: string;
  date?: Date;
};

const StoreAppointmentTable: React.FC<StoreAppointmentTableProps> = ({
  storeId,
  date,
}) => {
  const [appointments, setAppointments] = useState<Appointment[]>([]);

  useEffect(() => {
    loadAppointments({ storeId, date }).then((data) => {
      setAppointments(data);
    });
  }, [storeId, date]);

  return (
    <section
      className="sw-appointments-card"
      aria-labelledby="store-appointments-heading"
    >
      <div className="sw-appointments-table-wrap">
        <table className="sw-appointments-table">
          <caption className="sr-only">
            Appointments for Studio Luma, including customer, service, date and
            time, and status
          </caption>
          <thead>
            <tr>
              <th scope="col">Store name</th>
              <th scope="col">Customer</th>
              <th scope="col">Customer Phone</th>
              <th scope="col">Date &amp; time</th>
            </tr>
          </thead>
          <tbody>
            {appointments.length === 0 ? (
              <tr>
                <td colSpan={5}>
                  <div className="sw-appointments-empty">
                    <span className="sw-appointments-empty-icon">
                      <CalendarDays size={22} aria-hidden="true" />
                    </span>
                    <h3>Store appointments will appear here</h3>
                    <p>
                      Appointment data isn&apos;t connected in this preview, so
                      there are no bookings to display yet.
                    </p>
                  </div>
                </td>
              </tr>
            ) : (
              appointments.map((appointment) => (
                <tr key={appointment.id}>
                  <td scope="col">{appointment.store.name}</td>
                  <td scope="col">{appointment.clientName}</td>
                  <td scope="col">{appointment.clientPhone}</td>
                  <td scope="col">
                    {format(appointment.scheduledAt, "dd/MM/yyyy HH:mm:ss")}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default StoreAppointmentTable;
