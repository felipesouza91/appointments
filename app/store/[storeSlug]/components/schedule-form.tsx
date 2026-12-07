"use client";
import {
  createAppointment,
  findAppointmentsPeriods,
} from "@/lib/appointments.service";
import { Period } from "@/lib/store.service";
import { zodResolver } from "@hookform/resolvers/zod";
import { format } from "date-fns";
import { ArrowRight, CalendarDays, Clock3 } from "lucide-react";
import React, { useEffect, useState } from "react";
import DatePicker from "react-datepicker";
import { Controller, useForm } from "react-hook-form";
import z from "zod";
type ScheduleFormProps = {
  storeId: string;
  periods: Period[];
};

const formSchema = z.object({
  clientName: z.string().min(2).max(100),
  clientPhone: z.string().min(10).max(15),
  scheduledAt: z.coerce.date(),
  storeId: z.uuid(),
});

type CreateForm = z.infer<typeof formSchema>;

const ScheduleForm: React.FC<ScheduleFormProps> = ({
  storeId,
  periods: startPeriods,
}) => {
  const [periods, setPeriods] = useState<Period[]>(startPeriods);
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitSuccessful },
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
    try {
      await createAppointment(data);
    } catch (error) {
      console.error(error);
    }
  }

  return (
    <form onSubmit={handleSubmit(handleSave)}>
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
        <legend>
          <span className="sb-step-number">2</span>
          <span>
            <strong>Choose a time</strong>
            <small>{`Times for ${format(selectedDate, "dd/MM/yyyy")}`}</small>
          </span>
        </legend>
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
            <p>We&apos;ll use these for this demo confirmation.</p>
          </div>
        </div>
        <div className="sb-input-grid">
          <label htmlFor="guest-name">
            Your name
            <input placeholder="e.g. Alex Morgan" {...register("clientName")} />
          </label>
          <label htmlFor="guest-phone">
            Phone number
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
        <button className="sb-submit-button" type="submit">
          Review appointment <ArrowRight size={17} />
        </button>
      </section>
    </form>
  );
};

export default ScheduleForm;
