import { LockClosedIcon, StopIcon } from "@heroicons/react/24/outline";

import { LOCK_THRESHOLDS } from "../utils";

export default function Lock({ showScale = false, lockCount = 1 }: { showScale?: boolean; lockCount?: number }) {
   const MAX_LOCKS = LOCK_THRESHOLDS.length;
   const fill = MAX_LOCKS - lockCount;

   const lockIcons = [];
   const fillIcons = [];

   const WARNING_COLOR = "#ff3b3b";
   let fillColor = "#666";
   let lockColor = "#fff";

   if (showScale) {
      if (lockCount === 0) {
         fillColor = WARNING_COLOR;
      } else if (lockCount === 1) {
         lockColor = WARNING_COLOR;
      } else if (lockCount === MAX_LOCKS) {
         lockColor = "var(--on)";
         fillColor = "var(--on)";
      }
   }

   if (!showScale) {
      return <LockClosedIcon width="1rem" strokeWidth="2.5px" stroke={lockColor} />;
   } else {
      for (let i = 0; i < lockCount; i++) {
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
