import { createStore } from "@/app/_actions/create-store";
import { updateStore } from "@/app/_actions/update-store";
import { ErrorResponse } from "@/lib/error-response";
import { Store } from "@/lib/types/store";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, LoaderIcon } from "lucide-react";
import { redirect } from "next/navigation";
import React from "react";
import { Controller, useForm } from "react-hook-form";
import { toast } from "react-toastify";
import z from "zod";
import StoreFormPeriods from "./store-form-periods";

const storeFormSchema = z.object({
  name: z.string("Name is required").min(1),
  address: z.string("Address is required").min(1),
  scheduleDuration: z.coerce
    .number()
    .min(1, "Schedule Duration is required")
    .max(120),
  description: z.string().optional(),
  configurations: z.array(
    z.object({
      id: z.string().optional(),
      day: z.string(),
      startHour: z.string(),
      endHour: z.string(),
    }),
  ),
});

type TStoreFormSchema = z.infer<typeof storeFormSchema>;

type StoreFormProps = {
  store?: Store;
};

const StoreForm: React.FC<StoreFormProps> = ({ store }) => {
  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(storeFormSchema),
    defaultValues: store,
  });

  async function handleSave(data: TStoreFormSchema) {
    let savedStore;
    if (store) {
      savedStore = await updateStore(store.id, data);
    } else {
      savedStore = await createStore(data);
    }

    if (store instanceof ErrorResponse) {
      toast(store.error, { type: "error" });
    } else {
      redirect("/manage-stores");
    }
  }

  return (
    <form onSubmit={handleSubmit(handleSave)}>
      <section
        className="sw-create-store-card"
        aria-labelledby="store-details-heading"
      >
        <div className="sw-create-store-card-heading">
          <h2 id="store-details-heading">Store details</h2>
          <p>Tell customers about your business and appointment slots.</p>
        </div>
        <div className="sw-create-store-fields">
          <label className="sw-create-store-field" htmlFor="store-name">
            <div className="flex flex-row gap-2 items-center justify-between">
              <span>Store name</span>
              {errors.name && (
                <span className="text-xs font-bold text-red-500">
                  {errors.name.message}
                </span>
              )}
            </div>
            <input
              type="text"
              placeholder="e.g. Studio Luma"
              {...register("name")}
            />
          </label>
          <label className="sw-create-store-field" htmlFor="store-address">
            <div className="flex flex-row gap-2 items-center justify-between">
              <span>Address</span>
              {errors.address && (
                <span className="text-xs font-bold text-red-500">
                  {errors.address.message}
                </span>
              )}
            </div>
            <input
              type="text"
              placeholder="Street address, city, and postal code"
              {...register("address")}
            />
          </label>
          <label
            className="sw-create-store-field"
            htmlFor="appointment-duration"
          >
            <div className="flex flex-row gap-2 items-center justify-between">
              <span>Schedule duration</span>
              {errors.scheduleDuration && (
                <span className="text-xs font-bold text-red-500">
                  {errors.scheduleDuration.message}
                </span>
              )}
            </div>
            <select {...register("scheduleDuration")}>
              <option value="0">Select a duration</option>
              <option value="15">15 minutes</option>
              <option value="30">30 minutes</option>
              <option value="45">45 minutes</option>
              <option value="60">60 minutes</option>
              <option value="90">90 minutes</option>
            </select>
            <small>Length of each bookable appointment.</small>
          </label>
          <label
            className="sw-create-store-field sw-create-store-field-full"
            htmlFor="store-description"
          >
            <span>Description</span>
            <textarea
              rows={4}
              placeholder="Describe your store and the services you offer."
              {...register("description")}
            />
          </label>
        </div>
      </section>
      <Controller
        control={control}
        name="configurations"
        render={({ field: { onChange, value }, fieldState: { error } }) => (
          <StoreFormPeriods
            onChange={onChange}
            error={error?.message}
            value={value}
          />
        )}
      />

      <div className="sw-create-store-actions">
        <button
          className="sw-button sw-create-store-submit"
          type="submit"
          aria-describedby="store-form-note"
          disabled={isSubmitting}
        >
          {store ? "Update" : "Create"} store
          {isSubmitting ? <LoaderIcon size={17} /> : <ArrowRight size={16} />}
        </button>
      </div>
    </form>
  );
};

export default StoreForm;
