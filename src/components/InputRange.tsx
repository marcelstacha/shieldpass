import { useId } from "react";

export default function InputRange({
   value,
   label,
   min,
   max,
   step,
   setValue,
}: {
   value: number;
   label: string;
   min: number;
   max: number;
   step: number;
   setValue: (value: number) => void;
}) {
   const id = useId();

   return (
      <>
         <div className="big input dark">
            <span className="input-minmax">{min}</span>
            <label htmlFor={id} className="sr-only">
               {label}
            </label>
            <input
               type="range"
               className="slider"
               id={id}
               min={min}
               max={max}
               step={step}
               value={value}
               onChange={(e) => setValue(parseInt(e.target.value, 10))}
            />
            <span className="input-minmax">{max}</span>
         </div>
      </>
   );
}
