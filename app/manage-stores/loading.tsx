import Footer from "@/components/footer";
import { Check, UserRound } from "lucide-react";
import Link from "next/link";
import React from "react";

const ManageStoreLoading: React.FC = () => {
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
        <p>Loading...</p>
      </main>

      <Footer />
    </div>
  );
};

export default ManageStoreLoading;
