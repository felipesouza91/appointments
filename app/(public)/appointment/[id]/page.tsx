import { CalendarDays, Check, MapPin } from "lucide-react";
import React from "react";

type AppointmentResumePageProps = {
  params: Promise<{ id: string }>;
};

const AppointmentResumePage: React.FC<AppointmentResumePageProps> = async ({
  params,
}) => {
  const { id } = await params;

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
              <span className="sb-eyebrow">Demo complete</span>
              <h2>Thanks, {"name"}.</h2>
              <p>
                Your example appointment at <strong>{"storeName"}</strong> is
                set for <strong>{"formatDate(date)"}</strong> at{" "}
                <strong>{"time"}</strong>.
              </p>
            </div>
          </section>

          <aside className="sb-store-card" aria-label="Store information">
            <div className="sb-store-art">
              <span className="sb-store-art-mark">
                <CalendarDays size={30} />
              </span>
              <span className="sb-store-status">
                <span /> Example schedule
              </span>
            </div>
            <div className="sb-store-copy">
              <span className="sb-eyebrow">Your service provider</span>
              <h2>{"storeName"}</h2>
              <p className="sb-location">
                <MapPin size={15} /> Local service provider
              </p>
              <div className="sb-store-divider" />
              <div className="sb-summary-row">
                <span>Service</span>
                <strong>Haircut &amp; styling</strong>
              </div>
              <div className="sb-summary-row">
                <span>Duration</span>
                <strong>45 minutes</strong>
              </div>
              <div className="sb-summary-row">
                <span>Starting at</span>
                <strong>$48</strong>
              </div>
              {true && (
                <div className="sb-selected-summary">
                  <CalendarDays size={16} />
                  <span>
                    {"formatDate(date)"}
                    {true ? ` · ${"time"}` : " · Pick a time next"}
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
