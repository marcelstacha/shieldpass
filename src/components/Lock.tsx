import { LockClosedIcon, StopIcon } from "@heroicons/react/24/outline";

import { LOCK_THRESHOLDS } from "../utils";

export default function Lock({ isFilled = false, size = 1 }: { isFilled?: boolean; size?: number }) {
   const MAX_LOCKS = LOCK_THRESHOLDS.length;
   const fill = MAX_LOCKS - size;

   const lockIcons = [];
   const fillIcons = [];

   const WARNING_COLOR = "#ff3b3b";
   let fillColor = "#666";
   let lockColor = "#fff";

   if (isFilled) {
      if (size === 0) {
         fillColor = WARNING_COLOR;
      } else if (size === 1) {
         lockColor = WARNING_COLOR;
      } else if (size === MAX_LOCKS) {
         lockColor = "var(--on)";
         fillColor = "var(--on)";
      }
   }

   if (!isFilled) {
      return <LockClosedIcon width="1rem" strokeWidth="2.5px" stroke={lockColor} />;
   } else {
      for (let i = 0; i < size; i++) {
         lockIcons.push(<LockClosedIcon key={`lock${i}`} width="1rem" strokeWidth="2.5px" stroke={lockColor} />);
      }
      for (let i = 0; i < fill; i++) {
         fillIcons.push(<StopIcon key={`stop${i}`} width="1rem" strokeWidth="2.5px" stroke={fillColor} />);
      }
   }
   return (
      <>
         {lockIcons}
         {fillIcons}
      </>
   );
}
