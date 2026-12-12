import { InformationCircleIcon, QrCodeIcon } from "@heroicons/react/24/outline";
import { useCallback, useEffect, useRef, useState } from "react";

import CopyGenerateButtons from "../components/CopyGenerateButtons";
import InputRange from "../components/InputRange";
import Lock from "../components/Lock";
import PassphraseInfo from "../components/PassphraseInfo";
import QR from "../components/QR";
import ToggleButton from "../components/ToggleButton";
import { copyToClipboard, getLockCount, getRandomInt, startGenerateAnimation, stopGenerateAnimation } from "../utils";
import words from "../words";

const divider: string[] = ["+", "%", "=", "x", "_", "#", "&", "*", "$", "@"];
const substituteMap: Record<string, string> = { a: "4", e: "3", i: "1", o: "0", s: "5", t: "7" };

const desktopText: string[] = ["Großbuchstaben", "Trennzeichen", "Zahl anhängen", "Ersetzen"];
const mobileText: string[] = ["ABC", "#&%", "+12", "e→3"];

const MIN_WORDS = 4;
const MAX_WORDS = 9;

const SUB_CHANCE = 3;
const SUB_BITS = Math.log2(SUB_CHANCE) - ((SUB_CHANCE - 1) / SUB_CHANCE) * Math.log2(SUB_CHANCE - 1);

function substituteLetters(word: string): { result: string; bits: number } {
   let result = "";
   let bits = 0;

   for (let i = 0; i < word.length; i++) {
      const char = word[i];
      const substitute = substituteMap[char];

      if (i > 0 && substitute) {
         bits += SUB_BITS;
         result += getRandomInt(SUB_CHANCE) === 0 ? substitute : char; // 1 aus 3 => 33,33%
      } else {
         result += char;
      }
   }

   return { result, bits };
}

export default function PassphrasePage() {
   const [isUpper, setIsUpper] = useState<boolean>(true);
   const [isDivider, setIsDivider] = useState<boolean>(true);
   const [isNumber, setIsNumber] = useState<boolean>(false);
   const [passphrase, setPassphrase] = useState<string>("");
   const [wordCount, setWordCount] = useState<number>(6);
   const [isSubstitute, setIsSubstitute] = useState<boolean>(false);
   const [isOpenQR, setIsOpenQR] = useState<boolean>(false);
   const [isCopied, setIsCopied] = useState<boolean>(false);
   const [isCopyFailed, setIsCopyFailed] = useState<boolean>(false);
   const [isOpenInfo, setIsOpenInfo] = useState<boolean>(false);
   const [entropyBits, setEntropyBits] = useState<number>(0);
   const intervalId = useRef<number | undefined>(undefined);

   const lockCount = getLockCount(entropyBits);

   const generate: () => void = useCallback(() => {
      let phrase: string = "";
      let word: string = "";
      let bits: number = wordCount * Math.log2(words.length);
      const numberIndex: number = getRandomInt(wordCount);

      for (let i = 0; i < wordCount; i++) {
         const selectedDivider: number = getRandomInt(divider.length);
         word = words[getRandomInt(words.length)];
         if (isSubstitute) {
            const substituted = substituteLetters(word);
            word = substituted.result;
            bits += substituted.bits;
         }
         if (isUpper) word = word.charAt(0).toUpperCase() + word.slice(1);
         if (isNumber && i === numberIndex) word += String(getRandomInt(100)).padStart(2, "0");

         if (isDivider && i !== wordCount - 1) {
            phrase += word + divider[selectedDivider];
         } else {
            phrase += word;
         }
      }
      if (isDivider) bits += (wordCount - 1) * Math.log2(divider.length);
      if (isNumber) bits += Math.log2(wordCount) + Math.log2(100);

      setPassphrase(phrase);
      setEntropyBits(bits);
   }, [isDivider, isNumber, isSubstitute, isUpper, wordCount]);

   function handleGenerate(): void {
      startGenerateAnimation(generate, intervalId);
   }

   function handleCopy() {
      stopGenerateAnimation(intervalId);
      copyToClipboard(passphrase, setIsCopied, setIsCopyFailed);
   }

   function handleQR() {
      setIsOpenInfo(false);
      setIsOpenQR((prev) => !prev);
   }

   function handleInfo() {
      setIsOpenQR(false);
      setIsOpenInfo((prev) => !prev);
   }

   useEffect(() => {
      stopGenerateAnimation(intervalId);

      generate();
   }, [generate]);

   useEffect(() => {
      handleGenerate();
      return () => stopGenerateAnimation(intervalId);
      // eslint-disable-next-line react-hooks/exhaustive-deps
   }, []);

   return (
      <>
         <div className="top subheading-container">
            <button type="button" className="icon-button" onClick={handleQR} aria-label="QR-Code anzeigen">
               <QrCodeIcon className="info-icon" />
            </button>
            <h2>Passphrasen-Generator</h2>
            <button type="button" className="icon-button" onClick={handleInfo} aria-label="Informationen anzeigen">
               <InformationCircleIcon className="info-icon" />
            </button>
         </div>
         {isOpenInfo && <PassphraseInfo onClick={handleInfo} />}
         {isOpenQR && <QR password={passphrase} onClick={handleQR} />}
         {!isOpenInfo && !isOpenQR && (
            <div className="card-container">
               <div className="card big output passphrase">
                  <span>{passphrase}</span>
               </div>
               <div className="calc-container possible info dark">
                  <span>{passphrase.length} Zeichen</span>
               </div>
               <div className="length-container info">
                  <span className="length">{wordCount}</span>
               </div>
               <div className="entropy-container info dark">
                  <Lock showScale={true} lockCount={lockCount} />
                  <span className="sr-only">Sicherheitsstufe {lockCount} von 5</span>
               </div>

               <InputRange value={wordCount} setValue={setWordCount} label="Wortanzahl" min={MIN_WORDS} max={MAX_WORDS} step={1} />
               <div className="toggle-row">
                  <ToggleButton
                     onClickHandler={() => setIsUpper((prev) => !prev)}
                     state={isUpper}
                     textMobile={mobileText[0]}
                     textDesktop={desktopText[0]}
                  />

                  <ToggleButton
                     onClickHandler={() => setIsDivider((prev) => !prev)}
                     state={isDivider}
                     textMobile={mobileText[1]}
                     textDesktop={desktopText[1]}
                  />
                  <ToggleButton
                     onClickHandler={() => setIsNumber((prev) => !prev)}
                     state={isNumber}
                     textMobile={mobileText[2]}
                     textDesktop={desktopText[2]}
                  />

                  <ToggleButton
                     onClickHandler={() => setIsSubstitute((prev) => !prev)}
                     state={isSubstitute}
                     textMobile={mobileText[3]}
                     textDesktop={desktopText[3]}
                  />
               </div>
               <CopyGenerateButtons handleCopy={handleCopy} handleGenerate={handleGenerate} isCopied={isCopied} isCopyFailed={isCopyFailed} />
            </div>
         )}
      </>
   );
}
