import Header from "@/app/store/[storeSlug]/components/header";
import ScheduleForm from "@/app/store/[storeSlug]/components/schedule-form";
import { StoreWithPeriods } from "@/lib/store.service";

const timeSlots = [
  "9:00 AM",
  "10:30 AM",
  "12:00 PM",
  "1:30 PM",
  "3:00 PM",
  "4:30 PM",
];

function todayAsDateValue() {
  const today = new Date();
  const localDate = new Date(
    today.getTime() - today.getTimezoneOffset() * 60_000,
  );
  return localDate.toISOString().slice(0, 10);
}

function formatDate(dateValue: string) {
  if (!dateValue) return "";
  const [year, month, day] = dateValue.split("-").map(Number);
  return new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  }).format(new Date(year, month - 1, day));
}

export function StoreAppointmentPage({ store }: { store: StoreWithPeriods }) {
  return (
    <main className="store-booking-page">
      <Header />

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
