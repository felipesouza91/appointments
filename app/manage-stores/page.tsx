import { ArrowRight } from "lucide-react";
import Link from "next/link";
import StoreAppointment from "./components/select-appointment";

export default async function ManageStoresRoute() {
  return (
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

      <StoreAppointment />
    </main>
  );
}
