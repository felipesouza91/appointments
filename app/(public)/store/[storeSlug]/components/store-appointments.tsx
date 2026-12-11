import { StoreWithPeriods } from "@/lib/store.service";
import ScheduleForm from "./schedule-form";

export function StoreAppointmentPage({ store }: { store: StoreWithPeriods }) {
  return (
    <main className="store-booking-page flex flex-1 flex-col">
      <div className="sb-container sb-main">
        <div className="sb-intro">
          <span className="sb-eyebrow">Appointment booking</span>
          <h1>
            Book at <span>{store.name}</span>
          </h1>
          <p>
            Choose a day and time, then leave your contact details. It only
            takes a moment.
          </p>
        </div>
        <section className="sb-form-card" aria-labelledby="booking-form-title">
          <ScheduleForm periods={store.periods} storeId={store.id} />
        </section>
      </div>
    </main>
  );
}
