import { format } from "date-fns";
import { Check } from "lucide-react";
import React from "react";

type ScheduledSuccessProps = {
  name: string;
  date: Date;
  time: string;
  storeName: string;
};

const ScheduledSuccess: React.FC<ScheduledSuccessProps> = ({
  name,
  date,
  storeName,
}) => {
  return (
    <div className="sb-success" role="status" aria-live="polite">
      <span className="sb-success-icon">
        <Check size={25} />
      </span>
      <h2>Thanks, {name}.</h2>
      <p>
        Your example appointment at <strong>{storeName}</strong> is set for{" "}
        <strong>{format(date, "dd/MM/yyyy hh:mm:ss")}</strong>
      </p>
      <p className="sb-demo-note">
        This is a preview only. The appointment has not been sent to the store
        or saved.
      </p>
    </div>
  );
};

export default ScheduledSuccess;
