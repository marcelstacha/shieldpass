import { useState } from "react";

export default function CopyGenerateButtons({
   handleCopy,
   handleGenerate,
   isCopied,
}: {
   handleCopy: () => void;
   handleGenerate: () => void;
   isCopied: boolean;
}) {
   const [clickCount, setClickCount] = useState(0);

   function handleGenerateAndAnimate() {
      setClickCount((prev) => prev + 1);
      handleGenerate();
   }

   return (
      <>
         <button type="button" onClick={handleCopy} className="card mid dark copy">
            <span key={isCopied ? "copied" : "copy"} className={`text-animate ${isCopied ? "green-text" : ""}`}>
               {isCopied ? "Kopiert" : "Kopieren"}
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
