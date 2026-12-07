import { useState } from "react";

export default function CopyGenerateButtons({
   handleCopy,
   handleGenerate,
   isCopied,
   isCopyFailed,
}: {
   handleCopy: () => void;
   handleGenerate: () => void;
   isCopied: boolean;
   isCopyFailed: boolean;
}) {
   const [clickCount, setClickCount] = useState(0);

   function handleGenerateAndAnimate() {
      setClickCount((prev) => prev + 1);
      handleGenerate();
   }

   return (
      <>
         <button type="button" onClick={handleCopy} className="card mid dark copy">
            <span
               key={isCopied ? "copied" : isCopyFailed ? "failed" : "copy"}
               className={`text-animate ${isCopied ? "green-text" : ""} ${isCopyFailed ? "red-text" : ""}`}
            >
               {isCopied ? "Kopiert" : isCopyFailed ? "Fehler" : "Kopieren"}
            </span>
         </button>
         <button type="button" onClick={handleGenerateAndAnimate} className="card mid dark">
            <span className="text-animate" key={clickCount}>
               Generieren
            </span>
         </button>
      </>
   );
}
