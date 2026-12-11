"use client";

import StoreForm from "@/app/manage-stores/components/store-form";
import { Store } from "@/lib/store.service";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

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
  );
}
