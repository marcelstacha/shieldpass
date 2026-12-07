import Accordion from "./Accordion";

import { XMarkIcon } from "@heroicons/react/24/outline";
import { LOCK_THRESHOLDS } from "../utils";
import Lock from "./Lock";

export default function PasswordInfo({ onClick }: { onClick: () => void }) {
   return (
      <>
         <div className="popup info-container">
            <div className="subheading-container">
               <h2>Informationen zur Nutzung</h2>
               <button type="button" className="icon-button x" onClick={onClick} aria-label="Schließen">
                  <XMarkIcon width="2rem" />
               </button>
            </div>
            <div className="info-text">
               <Accordion title="Mögliche Zeichen">Anzahl der möglichen Zeichen, die ein Passwort enthalten kann.</Accordion>
               <Accordion title="Passwortlänge">Länge des generierten Passworts, bestimmt durch den Schieberegler.</Accordion>
               <Accordion
                  title={
                     <>
                        Schlösser <Lock />
                     </>
                  }
               >
                  Entropie des Passworts. Gibt die Sicherheit gegen Brute-Force-Attacken in Abhängigkeit von Zeichen und Länge an.
                  <hr />
                  <div className="lock-info-container">
                     <b>Anzahl Schlösser:</b>
                     <div className="lock-info-container">
                        {LOCK_THRESHOLDS.map((threshold, index) => {
                           return (
                              <span className="lock-info-row" key={threshold}>
                                 <span className="lock-info-icon">
                                    <Lock showScale={true} lockCount={index + 1} />
                                 </span>
                                 : <span className="lock-info-text">min. {threshold} Bit</span>
                              </span>
                           );
                        })}
                     </div>
                  </div>
                  <hr />
                  <div className="info-text-icon-row">
                     Ein Passwort mit mindestens
                     <br />
                     <Lock showScale={true} lockCount={2} />
                     <br />
                     wird empfohlen.
                  </div>
               </Accordion>
               <Accordion title="Kleinbuchstaben / abc">
                  Das Passwort enthält mindestens einen Kleinbuchstaben. <br />
                  Ohne Lookalike/oO0 fehlen die Buchstaben
                  <span className="symbol-marker">o i l s</span>
                  zur besseren Lesbarkeit.
               </Accordion>
               <Accordion title="Großbuchstaben / ABC">
                  Das Passwort enthält mindestens einen Großbuchstaben. <br />
                  Ohne Lookalike/oO0 fehlen die Buchstaben <span className="symbol-marker">O I S</span> zur besseren Lesbarkeit.
               </Accordion>
               <Accordion title="Ziffern / 123">
                  Das Passwort enthält mindestens eine Ziffer. <br />
                  Ohne Lookalike/oO0 fehlen die Ziffern <span className="symbol-marker">0 1 5</span> zur besseren Lesbarkeit.
               </Accordion>
               <Accordion title="Sonderzeichen / #&%">
                  Das Passwort enthält mindestens ein Sonderzeichen.
                  <br />
                  Mögliche Sonderzeichen: <span className="symbol-marker">@ # & % * = ^ _ ~</span>. <br />
                  Ohne Lookalike/oO0 fehlt das Zeichen <span className="symbol-marker">@</span> zur besseren Lesbarkeit.
               </Accordion>
               <Accordion title="Lookalike / oO0">
                  Das Passwort darf Zeichen enthalten, die anderen Zeichen ähneln können. <br />
                  Zeichen: <span className="symbol-marker">O 0 o 1 i I l S 5 s @</span>
               </Accordion>
            </div>
         </div>
      </>
   );
}
