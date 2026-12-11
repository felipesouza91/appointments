import { Plus, Trash2 } from "lucide-react";
import React, { useEffect, useRef, useState } from "react";

// import { Container } from './styles';
export const weekdays = [
  { id: "monday", label: "Monday" },
  { id: "tuesday", label: "Tuesday" },
  { id: "wednesday", label: "Wednesday" },
  { id: "thursday", label: "Thursday" },
  { id: "friday", label: "Friday" },
  { id: "saturday", label: "Saturday" },
  { id: "sunday", label: "Sunday" },
];

type Period = {
  id?: string;
  day: string;
  startHour: string;
  endHour: string;
};

type StoreFormPeriodsProps = {
  value?: Period[];
  onChange?: (periods: Period[]) => void;
  error?: string;
};

const StoreFormPeriods: React.FC<StoreFormPeriodsProps> = ({
  onChange,
  error,
  value = [],
}) => {
  const [periods, setPeriods] = useState<Period[]>(value);

  const nextPeriodId = useRef(weekdays.length + 1);

  function updatePeriod(
    id: string,
    field: "day" | "startHour" | "endHour",
    value: string,
  ) {
    setPeriods((current) =>
      current.map((period) =>
        period.id === id ? { ...period, [field]: value } : period,
      ),
    );
  }

  function addWorkingPeriod() {
    const id = nextPeriodId.current++;
    setPeriods((current) => [
      ...current,
      {
        id: String(id),
        day: "monday".toUpperCase(),
        startHour: "",
        endHour: "",
      },
    ]);
  }

  function removeWorkingPeriod(id: string) {
    setPeriods((current) => current.filter((period) => period.id !== id));
  }

  useEffect(() => {
    onChange && onChange(periods);
  }, [periods, onChange]);

  return (
    <section
      className="sw-create-store-card"
      aria-labelledby="working-hours-heading"
    >
      <div className="sw-create-store-card-heading">
        <div className="flex flex-row gap-2 items-center justify-between">
          <h2 id="working-hours-heading">Working hours</h2>
          {error && (
            <span className="text-xs font-bold text-red-500">{error}</span>
          )}
        </div>
        <p>
          Add a time period for each day the store is open. Add multiple periods
          for split shifts; leave a day blank when closed.
        </p>
      </div>
      <div className="sw-create-hours-wrap">
        <table className="sw-create-hours-table">
          <caption className="sr-only">
            Store working periods by day, including opening and closing times
          </caption>
          <thead>
            <tr>
              <th scope="col">Day</th>
              <th scope="col">Opens</th>
              <th scope="col">Closes</th>
              <th scope="col">
                <span className="sr-only">Actions</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {periods.map((period, index) => {
              const dayLabel =
                weekdays.find((day) => day.id === period.day)?.label ?? "Day";

              return (
                <tr key={period.id}>
                  <td>
                    <label
                      className="sr-only"
                      htmlFor={`period-${period.id}-day`}
                    >
                      Day for working period {index + 1}
                    </label>
                    <select
                      id={`period-${period.id}-day`}
                      name={`hours[${period.id}][day]`}
                      value={period.day.toUpperCase()}
                      onChange={(event) =>
                        updatePeriod(
                          period.id!,
                          "day",
                          event.target.value.toUpperCase(),
                        )
                      }
                    >
                      {weekdays.map((day) => (
                        <option key={day.id} value={day.id.toUpperCase()}>
                          {day.label}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td>
                    <label
                      className="sr-only"
                      htmlFor={`period-${period.id}-opens`}
                    >
                      {dayLabel} working period {index + 1} opening time
                    </label>
                    <input
                      id={`period-${period.id}-startHour`}
                      name={`hours[${period.id}][startHour]`}
                      type="time"
                      value={period.startHour}
                      onChange={(event) =>
                        updatePeriod(
                          period.id!,
                          "startHour",
                          event.target.value,
                        )
                      }
                    />
                  </td>
                  <td>
                    <label
                      className="sr-only"
                      htmlFor={`period-${period.id}-closes`}
                    >
                      {dayLabel} working period {index + 1} closing time
                    </label>
                    <input
                      id={`period-${period.id}-endHour`}
                      name={`hours[${period.id}][endHour]`}
                      type="time"
                      value={period.endHour}
                      onChange={(event) =>
                        updatePeriod(period.id!, "endHour", event.target.value)
                      }
                    />
                  </td>
                  <td>
                    <button
                      className="sw-create-remove-period"
                      type="button"
                      aria-label={`Remove ${dayLabel} working period ${index + 1}`}
                      onClick={() => removeWorkingPeriod(period.id!)}
                    >
                      <Trash2 size={15} aria-hidden="true" />
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <div className="sw-create-hours-actions">
        <button
          className="sw-create-add-period"
          type="button"
          onClick={addWorkingPeriod}
        >
          <Plus size={15} aria-hidden="true" /> Add working period
        </button>
        <span>
          Each row is one working period. A day can appear more than once.
        </span>
      </div>
    </section>
  );
};

export default StoreFormPeriods;
