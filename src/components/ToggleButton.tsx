export default function ToggleButton({
   onClickHandler,
   state,
   textMobile,
   textDesktop,
}: {
   onClickHandler: () => void;
   state: boolean;
   textMobile: string;
   textDesktop: string;
}) {
   return (
      <>
         <button type="button" onClick={onClickHandler} aria-pressed={state} className={`card smallest ${state ? "on" : "off"}`}>
            <span className="mobile">{textMobile}</span>
            <span className="desktop">{textDesktop}</span>
         </button>
      </>
   );
}
