"use client";

import { loadStores, Store } from "@/lib/store.service";
import { Pencil } from "lucide-react";
import Link from "next/link";
import React, { useEffect, useState } from "react";

const StoreSelect: React.FC = () => {
  const [stores, setStores] = useState<Store[]>([]);
  const [selectedStore, setSelectedStore] = useState<Store | undefined>();

  useEffect(() => {
    loadStores().then((data) => setStores(data));
  });

  return (
    <div className="sw-store-controls">
      <label className="sw-store-select-field" htmlFor="store-select">
        <span>Select a store</span>
        <select
          className="sw-store-select"
          id="store-select"
          name="store"
          defaultValue="studio-luma"
          aria-describedby="store-select-note"
          onChange={(data) =>
            setSelectedStore(
              stores.find((store) => store.id === data.target.value),
            )
          }
        >
          <option>Select a store</option>
          {stores.map((store) => (
            <option
              key={store.id}
              value={store.id}
              selected={store.id === selectedStore?.id}
            >
              {store.name}
            </option>
          ))}
        </select>
        <span className="sw-store-field-note" id="store-select-note">
          {selectedStore?.description}
        </span>
      </label>
      <Link
        className="sw-button sw-store-edit-button"
        href={`/manage-stores/${selectedStore?.id}/edit`}
      >
        <Pencil size={15} aria-hidden="true" /> Edit store
      </Link>
    </div>
  );
};

export default StoreSelect;
