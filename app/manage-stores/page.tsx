import Footer from "@/components/footer";
import { ArrowRight, CalendarDays, Check, UserRound } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import StoreSelect from "./components/select-store";

export const metadata: Metadata = {
  title: "Manage stores | Slotwise",
  description: "Select a store to view its appointment schedule with Slotwise.",
};

export default async function ManageStoresRoute() {
  return (
    <div className="slotwise sw-appointments-page">
      <header className="sw-header">
        <div className="sw-container sw-auth-header sw-appointments-header">
          <Link className="sw-brand" href="/" aria-label="Slotwise home">
            <span className="sw-brand-mark">
              <Check size={19} strokeWidth={2.6} />
            </span>
            <span>slotwise</span>
          </Link>

          <div
            className="sw-appointments-user"
            aria-label="Account name placeholder"
          >
            <span className="sw-appointments-avatar">
              <UserRound size={17} aria-hidden="true" />
            </span>
            <span className="sw-appointments-user-name">Your name</span>
          </div>
        </div>
      </header>

      <main className="sw-appointments-main" aria-labelledby="stores-heading">
        <div className="sw-appointments-heading">
          <div>
            <span className="sw-auth-kicker">YOUR SLOTWISE ACCOUNT</span>
            <h1 id="stores-heading">Manage stores</h1>
            <p>Select a store to view its appointment schedule.</p>
          </div>
          <div className="sw-store-create-wrap">
            <Link
              className="sw-button sw-appointments-action sw-store-create-button"
              href="/manage-stores/new"
            >
              Create a store <ArrowRight size={16} />
            </Link>
            <span className="sw-store-field-note">
              Add store details and working hours.
            </span>
          </div>
        </div>

        <StoreSelect />

        <section
          className="sw-appointments-card"
          aria-labelledby="store-appointments-heading"
        >
          <div className="sw-appointments-card-heading">
            <div>
              <h2 id="store-appointments-heading">Studio Luma appointments</h2>
              <p>Bookings scheduled at this store.</p>
            </div>
          </div>
          <div className="sw-appointments-table-wrap">
            <table className="sw-appointments-table">
              <caption className="sr-only">
                Appointments for Studio Luma, including customer, service, date
                and time, and status
              </caption>
              <thead>
                <tr>
                  <th scope="col">Customer</th>
                  <th scope="col">Service</th>
                  <th scope="col">Date &amp; time</th>
                  <th scope="col">Status</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td colSpan={4}>
                    <div className="sw-appointments-empty">
                      <span className="sw-appointments-empty-icon">
                        <CalendarDays size={22} aria-hidden="true" />
                      </span>
                      <h3>Store appointments will appear here</h3>
                      <p>
                        Appointment data isn&apos;t connected in this preview,
                        so there are no bookings to display yet.
                      </p>
                      <Link href="/stores/studio-luma">
                        View customer booking page <ArrowRight size={15} />
                      </Link>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
