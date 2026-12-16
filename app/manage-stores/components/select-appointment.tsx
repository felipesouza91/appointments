"use client";

import { loadStores } from "@/app/_actions/load-store";
import { ErrorResponse } from "@/lib/error-response";
import { StoreResume } from "@/lib/types/store";
import { Pencil } from "lucide-react";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import DatePicker from "react-datepicker";
import { toast } from "react-toastify";
import StoreAppointmentTable from "./store-appointments-table";

const StoreAppointment: React.FC = () => {
  const [selectedStore, setSelectedStore] = useState<StoreResume | undefined>();
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [stores, setStores] = useState<StoreResume[]>([]);

  useEffect(() => {
    loadStores().then((data) => {
      if (data instanceof ErrorResponse) {
        toast.error(data.error);
      } else {
        setStores(data);
      }
    });
  }, []);

  return (
    <>
      <div className="flex flex-row">
        <div className="sw-store-controls flex-1">
          <label className="sw-store-select-field" htmlFor="store-select">
            <span>Select a store</span>
            <select
              className="sw-store-select"
              id="store-select"
              name="store"
              defaultValue="studio-luma"
              aria-describedby="store-select-note"
              value={selectedStore?.id}
              onChange={(data) =>
                setSelectedStore(
                  stores.find((store) => store.id === data.target.value),
                )
              }
            >
              <option>Select a store</option>
              {stores.map((store) => (
                <option key={store.id} value={store.id}>
                  {store.name}
                </option>
              ))}
            </select>
            <span className="sw-store-field-note" id="store-select-note">
              {selectedStore?.description}
            </span>
          </label>
          {selectedStore && (
            <Link
              className="sw-button sw-store-edit-button"
              href={`/manage-stores/${selectedStore?.id}/edit`}
            >
              <Pencil size={15} aria-hidden="true" /> Edit store
            </Link>
          )}
        </div>
        <div>
          <label className="sw-store-select-field" htmlFor="store-select">
            <span className="self-end">Select a date</span>
            <DatePicker
              className="sw-store-select"
              selected={selectedDate}
              dateFormat="dd/MM/yyyy"
              onChange={(date: any) => setSelectedDate(date)}
            />
          </label>
        </div>
      </div>
      <StoreAppointmentTable storeId={selectedStore?.id} date={selectedDate} />
    </>
  );
};

export default StoreAppointment;
