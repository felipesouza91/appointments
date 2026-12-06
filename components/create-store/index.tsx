"use client";

import StoreForm from "@/app/manage-stores/components/store-form";
import { Store } from "@/lib/store.service";
import { ArrowLeft, Check, UserRound } from "lucide-react";
import Link from "next/link";
import Footer from "../footer";

const weekdays = [
  { id: "monday", label: "Monday" },
  { id: "tuesday", label: "Tuesday" },
  { id: "wednesday", label: "Wednesday" },
  { id: "thursday", label: "Thursday" },
  { id: "friday", label: "Friday" },
  { id: "saturday", label: "Saturday" },
  { id: "sunday", label: "Sunday" },
];

type StoreFormPageProps = {
  mode?: "create" | "edit";
  store?: Store;
};

export function StoreFormPage({ mode = "create", store }: StoreFormPageProps) {
  const isEditing = mode === "edit";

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

      <main
        className="sw-create-store-main"
        aria-labelledby="create-store-heading"
      >
        <Link className="sw-create-store-back" href="/manage-stores">
          <ArrowLeft size={15} /> Back to stores
        </Link>
        <div className="sw-create-store-heading">
          <span className="sw-auth-kicker">YOUR SLOTWISE ACCOUNT</span>
          <h1 id="create-store-heading">
            {isEditing ? "Edit store information" : "Create a store"}
          </h1>
          <p>
            {isEditing
              ? "Update your business details and working hours."
              : "Add your business details and set the hours customers can book."}
          </p>
        </div>

        <StoreForm store={store} />
      </main>

      <Footer />
    </div>
  );
}
