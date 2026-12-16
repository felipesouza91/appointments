"use client";
import {
  createAppointment,
  findAppointmentsPeriods,
} from "@/lib/appointments.service";
import { AppointmentResponse } from "@/lib/types/appointment";
import { Period } from "@/lib/types/store";
import { zodResolver } from "@hookform/resolvers/zod";
import { format } from "date-fns";
import {
  ArrowRight,
  CalendarDays,
  CircleExclamationPoint,
  Clock3,
  LoaderIcon,
} from "lucide-react";
import { redirect } from "next/navigation";
import React, { useEffect, useState } from "react";
import DatePicker from "react-datepicker";
import { Controller, useForm } from "react-hook-form";
import z from "zod";
type ScheduleFormProps = {
  storeId: string;
  periods: Period[];
};

const formSchema = z.object({
  clientName: z.string().min(1, "Client name is required"),
  clientPhone: z.string().min(10, "Phone is required").max(15),
  scheduledAt: z.coerce.date("Appointment time is required"),
  storeId: z.uuid(),
});

type CreateForm = z.infer<typeof formSchema>;

const ScheduleForm: React.FC<ScheduleFormProps> = ({
  storeId,
  periods: startPeriods,
}) => {
  const [error, setError] = useState<string | undefined>();
  const [periods, setPeriods] = useState<Period[]>(startPeriods);
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
    watch,
  } = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      storeId: storeId,
    },
  });
  const selectedPeriod = watch("scheduledAt");

  useEffect(() => {
    findAppointmentsPeriods({ date: selectedDate, storeId }).then((data) =>
      setPeriods(data),
    );
  }, [selectedDate]);

  async function handleSave(data: CreateForm) {
    let shouldRedirect = false;
    let result: AppointmentResponse | undefined = undefined;
    try {
      result = await createAppointment(data);
      shouldRedirect = true;
    } catch (error) {
      let message = "Internal server error, try again later!";
      if (error instanceof Error) {
        message = error.message;
      }
      setError(message);
      shouldRedirect = false;
    }
    if (shouldRedirect && result) {
      redirect(`/appointment/${result.id}`);
    }
  }

  return (
    <form onSubmit={handleSubmit(handleSave)}>
      {error && (
        <div className="flex flex-row gap-3 items-center p-3 bg-red-300 font-bold rounded-lg mb-5">
          <CircleExclamationPoint className="text-red-800" />
          <span className=" text-red-800">{error}</span>
        </div>
      )}
      <div className="sb-form-heading">
        <span className="sb-step-number">1</span>
        <div>
          <h2 id="booking-form-title">Choose a date</h2>
          <p>Select the day you&apos;d like to visit.</p>
        </div>
      </div>
      <label className="sb-date-label" htmlFor="appointment-date">
        <span>
          <CalendarDays size={17} /> Appointment date
        </span>
        <DatePicker
          id="appointment-date"
          selected={selectedDate}
          dateFormat="dd/MM/yyyy"
          onChange={(date: any) => setSelectedDate(date)}
        />
      </label>

      <fieldset className="sb-time-fieldset">
        <div className="flex flex-row items-center justify-between">
          <legend>
            <span className="sb-step-number">2</span>
            <span>
              <strong>Choose a time</strong>
              <small>{`Times for ${format(selectedDate, "dd/MM/yyyy")}`}</small>
            </span>
          </legend>
          {errors.scheduledAt && (
            <span className="text-xs font-bold text-red-500">
              {errors.scheduledAt.message}
            </span>
          )}
        </div>

        {periods.length !== 0 ? (
          <Controller
            control={control}
            name="scheduledAt"
            render={({ field: { onChange } }) => (
              <div className="sb-time-grid">
                {periods.map((slot) => (
                  <button
                    className={
                      (selectedPeriod as Date)?.getTime() ===
                      slot.date.getTime()
                        ? "sb-time-option sb-time-option-selected cursor-not-allowed"
                        : "sb-time-option cursor-not-allowed"
                    }
                    disabled={!slot.available}
                    type="button"
                    key={slot.date.getTime()}
                    onClick={() => {
                      onChange(slot.date);
                    }}
                  >
                    <Clock3 size={15} />
                    {format(slot.date, "hh:mm")}
                  </button>
                ))}
              </div>
            )}
          />
        ) : (
          <span className="flex flex-1 items-center justify-center font-bold text-xl">
            No available times for {format(selectedDate, "dd/MM/yyyy")}
          </span>
        )}
      </fieldset>

      <section className="sb-contact-section" aria-labelledby="contact-heading">
        <div className="sb-form-heading">
          <span className="sb-step-number">3</span>
          <div>
            <h2 id="contact-heading">Your contact details</h2>
          </div>
        </div>
        <div className="sb-input-grid">
          <label htmlFor="guest-name">
            <div className="flex flex-row items-center justify-between">
              <p>Your name</p>
              {errors.clientName && (
                <span className="text-xs font-bold text-red-500">
                  {errors.clientName.message}
                </span>
              )}
            </div>
            <input placeholder="e.g. Alex Morgan" {...register("clientName")} />
          </label>
          <label htmlFor="guest-phone">
            <div className="flex flex-row items-center justify-between">
              <p> Phone number</p>
              {errors.clientPhone && (
                <span className="text-xs font-bold text-red-500">
                  {errors.clientPhone.message}
                </span>
              )}
            </div>
            <input
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              placeholder="e.g. (555) 123-4567"
              title="Enter 7–20 digits, spaces, parentheses, plus signs, or hyphens."
              {...register("clientPhone")}
            />
          </label>
        </div>
        <button
          className="sb-submit-button"
          type="submit"
          disabled={isSubmitting}
        >
          Create Appointment{" "}
          {isSubmitting ? <LoaderIcon size={17} /> : <ArrowRight size={17} />}
        </button>
      </section>
    </form>
  );
};

export default ScheduleForm;
