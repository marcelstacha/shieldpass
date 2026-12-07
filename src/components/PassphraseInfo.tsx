import { XMarkIcon } from "@heroicons/react/24/outline";

import { LOCK_THRESHOLDS } from "../utils";
import words from "../words";
import Accordion from "./Accordion";
import Lock from "./Lock";

export default function PassphraseInfo({ onClick }: { onClick: () => void }) {
   return (
      <div className="popup info-container">
         <div className="subheading-container">
            <h2>Informationen zur Nutzung</h2>
            <button type="button" className="icon-button x" onClick={onClick} aria-label="Schließen">
               <XMarkIcon width="2rem" />
            </button>
         </div>
         <div className="info-text">
            <Accordion title="Zeichen">Anzahl der Zeichen, aus denen die generierte Passphrase besteht.</Accordion>
            <Accordion title="Wortanzahl">
               Anzahl der Wörter, bestimmt durch den Schieberegler. Jedes Wort wird zufällig aus einer Liste von {words.length} englischen
               Wörtern gewählt.
            </Accordion>
            <Accordion
               title={
                  <>
                     Schlösser <Lock />
                  </>
               }
            >
               Entropie der Passphrase. Gibt die Sicherheit gegen Brute-Force-Attacken in Abhängigkeit von Wortanzahl und Optionen an.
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
                  Eine Passphrase mit mindestens
                  <br />
                  <Lock showScale={true} lockCount={2} />
                  <br />
                  wird empfohlen.
               </div>
               <hr />
               Passphrasen erreichen höchstens 3 Schlösser. 4 und 5 Schlösser sind nur mit zufälligen Zeichen im Passwort-Generator möglich.
            </Accordion>
            <Accordion title="Großbuchstaben / ABC">
               Die Passphrase beginnt jedes Wort mit einem Großbuchstaben. <br />
               Das erhöht die Sicherheit nicht, erfüllt aber Passwortregeln, die Großbuchstaben verlangen.
            </Accordion>
            <Accordion title="Trennzeichen / #&%">
               Die Passphrase trennt die Wörter jeweils durch ein zufälliges Zeichen. <br />
               Zeichen: <span className="symbol-marker">+ % = x _ # & * $ @</span>
            </Accordion>
            <Accordion title="Zahl anhängen / +12">
               Die Passphrase erhält an einem zufälligen Wort eine zweistellige Zahl. <br />
               Damit erfüllt sie Passwortregeln, die eine Zahl verlangen.
            </Accordion>
            <Accordion title="Ersetzen / e→3">
               Die Passphrase ersetzt einzelne Buchstaben mit einer Wahrscheinlichkeit von 1/3 (33,33%) durch ähnlich aussehende Ziffern.
               <table className="substitute-table">
                  <tbody>
                     <tr>
                        <th scope="row">Buchstabe</th>
                        <td>a</td>
                        <td>e</td>
                        <td>i</td>
                        <td>o</td>
                        <td>s</td>
                        <td>t</td>
                     </tr>
                     <tr>
                        <th scope="row">Ziffer</th>
                        <td>4</td>
                        <td>3</td>
                        <td>1</td>
                        <td>0</td>
                        <td>5</td>
                        <td>7</td>
                     </tr>
                  </tbody>
               </table>
               Der erste Buchstabe eines Wortes wird nie verändert.
            </Accordion>
         </div>
      </div>
   );
}
