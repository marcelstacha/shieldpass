import { ChevronDownIcon, ChevronUpIcon } from "@heroicons/react/24/outline";
import { AnimatePresence, motion } from "motion/react";
import { ReactNode, useState } from "react";

export default function Accordion({ title, children }: { title: string | ReactNode; children: ReactNode }) {
   const [isOpen, setIsOpen] = useState(false);

   return (
      <div className={`accordion ${isOpen ? "active-accordion" : ""}`}>
         <h5 className="info-title">
            <button type="button" className="accordion-button" aria-expanded={isOpen} onClick={() => setIsOpen((prev) => !prev)}>
               {title}
               <span className="chevron">{isOpen ? <ChevronUpIcon width="1.5rem" /> : <ChevronDownIcon width="1.5rem" />}</span>
            </button>
         </h5>

         <AnimatePresence>
            {isOpen && (
               <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.15, ease: "easeInOut" }}
                  className="info-paragraph"
               >
                  <hr />
                  {children}
               </motion.div>
            )}
         </AnimatePresence>
      </div>
   );
}
