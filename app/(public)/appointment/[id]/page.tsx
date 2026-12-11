import { loadAppointmentById } from "@/app/_actions/find-appointment-by-id";
import { format } from "date-fns";
import { CalendarDays, Check, MapPin } from "lucide-react";
import React from "react";

type AppointmentResumePageProps = {
  params: Promise<{ id: string }>;
};

const AppointmentResumePage: React.FC<AppointmentResumePageProps> = async ({
  params,
}) => {
  const { id } = await params;

  const loadData = async () => {
    try {
      return await loadAppointmentById(id);
    } catch (error) {
      console.log("error ");
    }
  };

  const data = await loadData();

  if (!data) {
    return <p>Error</p>;
  }

  return (
    <main className="store-booking-page flex flex-1 flex-col">
      <div className="sb-container sb-main flex-1 mt-15">
        <div className="sb-layout">
          <section
            className="sb-form-card"
            aria-labelledby="booking-form-title"
          >
            <div className="sb-success" role="status" aria-live="polite">
              <span className="sb-success-icon">
                <Check size={25} />
              </span>
              <span className="sb-eyebrow">Scheduled complete</span>
              <h2>Thanks, {data.clientName}.</h2>
              <p>
                Your example appointment at <strong>{data.store.name}</strong>{" "}
                is set for{" "}
                <strong>{format(data.scheduledAt!, "dd/MM/yyyy")}</strong> at{" "}
                <strong>{format(data.scheduledAt!, "HH:mm")}</strong>.
              </p>
            </div>
          </section>

          <aside className="sb-store-card" aria-label="Store information">
            <div className="sb-store-art">
              <span className="sb-store-art-mark">
                <CalendarDays size={30} />
              </span>
            </div>
            <div className="sb-store-copy">
              <span className="sb-eyebrow">Your service provider</span>
              <h2>{data.store.name}</h2>
              <p className="sb-location">
                <MapPin size={15} /> {data.store.address}
              </p>
              <div className="sb-store-divider" />
              <div className="sb-summary-row">
                <span>Duration</span>
                <strong>{data.store.scheduleDuration} minutes</strong>
              </div>

              {true && (
                <div className="sb-selected-summary">
                  <CalendarDays size={16} />
                  <span>
                    {format(data.scheduledAt!, "dd/MM/yyyy")}
                    {true
                      ? ` · ${format(data.scheduledAt!, "HH:mm")}`
                      : " · Pick a time next"}
                  </span>
                </div>
              )}
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
};

export default AppointmentResumePage;
