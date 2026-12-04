import { InformationCircleIcon, QrCodeIcon } from "@heroicons/react/24/outline";
import { useCallback, useEffect, useRef, useState } from "react";

import CopyGenerateButtons from "../components/CopyGenerateButtons";
import InputRange from "../components/InputRange";
import Lock from "../components/Lock";
import Info from "../components/PasswordInfo";
import QR from "../components/QR";
import ToggleButton from "../components/ToggleButton";
import { getLockCount, randomInt } from "../utils";

const LOWERCASE = { all: "abcdefghijklmnopqrstuvwxyz", readable: "abcdefghjkmnpqrtuvwxyz" };
const UPPERCASE = { all: LOWERCASE.all.toUpperCase(), readable: LOWERCASE.readable.toUpperCase().concat("L") };
const NUMBERS = { all: "0123456789", readable: "2346789" };
const SPECIAL = { all: "@#&%*=^_~", readable: "#&*%=^_~" };

const desktopText: string[] = ["Kleinbuchstaben", "Großbuchstaben", "Ziffern", "Sonderzeichen", "Lookalike"];
const mobileText: string[] = ["abc", "ABC", "123", "#&%", "oO0"];

const MIN_LENGTH = 8;
const MAX_LENGTH = 48;

function insertRandomSymbol(generatedPasswordArray: string[], group: string) {
   const index = randomInt(generatedPasswordArray.length + 1);
   const newSymbol = group.charAt(randomInt(group.length));
   generatedPasswordArray.splice(index, 0, newSymbol);
}

export default function PasswordPage() {
   const [isLower, setIsLower] = useState<boolean>(true);
   const [isUpper, setIsUpper] = useState<boolean>(true);
   const [isNumber, setIsNumber] = useState<boolean>(true);
   const [isSpecial, setIsSpecial] = useState<boolean>(true);
   const [isLookalike, setIsLookalike] = useState<boolean>(true);

   const [isOpenInfo, setIsOpenInfo] = useState<boolean>(false);
   const [isOpenQR, setIsOpenQR] = useState<boolean>(false);

   const [password, setPassword] = useState<string>("");
   const [passwordLength, setPasswordLength] = useState<number>(16);
   const [isCopied, setIsCopied] = useState<boolean>(false);

   const intervalId = useRef<number | undefined>(undefined);

   const variant = isLookalike ? "all" : "readable";

   let symbols = "";

   if (isLower) symbols += LOWERCASE[variant];
   if (isUpper) symbols += UPPERCASE[variant];
   if (isNumber) symbols += NUMBERS[variant];
   if (isSpecial) symbols += SPECIAL[variant];

   const entropyBits = passwordLength * Math.log2(symbols.length);
   const lockCount = getLockCount(entropyBits);

   const symbolGroupCount: number = Number(isLower) + Number(isUpper) + Number(isNumber) + Number(isSpecial);

   const generate: () => void = useCallback(() => {
      let generatedPassword = "";

      for (let i = 0; i < passwordLength - symbolGroupCount; i++) {
         generatedPassword += symbols.charAt(randomInt(symbols.length));
      }

      const generatedPasswordArray: string[] = generatedPassword.split("");

      if (isLower) {
         insertRandomSymbol(generatedPasswordArray, LOWERCASE[variant]);
      }
      if (isUpper) {
         insertRandomSymbol(generatedPasswordArray, UPPERCASE[variant]);
      }
      if (isNumber) {
         insertRandomSymbol(generatedPasswordArray, NUMBERS[variant]);
      }
      if (isSpecial) {
         insertRandomSymbol(generatedPasswordArray, SPECIAL[variant]);
      }

      generatedPassword = generatedPasswordArray.join("");
      setPassword(generatedPassword);
   }, [isLower, isNumber, isSpecial, isUpper, passwordLength, symbolGroupCount, symbols, variant]);

   async function handleCopy(): Promise<void> {
      clearInterval(intervalId.current);
      try {
         await navigator.clipboard.writeText(password);
         setIsCopied(true);
         setTimeout(() => setIsCopied(false), 1200);
      } catch {
         setIsCopied(false);
      }
   }

   function handleGenerate(): void {
      clearInterval(intervalId.current);
      let count = 0;

      intervalId.current = window.setInterval(() => {
         generate();
         count++;
         if (count === 14) clearInterval(intervalId.current);
      }, 40); // 40ms pausen, 14 x = 560ms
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
      clearInterval(intervalId.current);
      generate();
   }, [generate]);

   useEffect(() => {
      handleGenerate();
      return () => clearInterval(intervalId.current);
      // eslint-disable-next-line react-hooks/exhaustive-deps
   }, []);

   return (
      <>
         <div className="top subheading-container">
            <button type="button" className="icon-button" onClick={handleQR} aria-label="QR-Code anzeigen">
               <QrCodeIcon className="info-icon" />
            </button>
            <h2>Passwort-Generator</h2>
            <button type="button" className="icon-button" onClick={handleInfo} aria-label="Informationen anzeigen">
               <InformationCircleIcon className="info-icon" />
            </button>
         </div>
         {isOpenInfo && <Info onClick={handleInfo} />}
         {isOpenQR && <QR password={password} onClick={handleQR} />}
         {!isOpenInfo && !isOpenQR && (
            <div className="card-container">
               <div className="card big output password">
                  <span>{password}</span>
               </div>

               <div className="calc-container possible info dark">
                  <span>
                     {symbols.length} <span className="desktop-text">mögliche</span> Zeichen
                  </span>
               </div>
               <div className="length-container info">
                  <span className="length">{passwordLength}</span>
               </div>
               <div className="entropy-container info dark">
                  <Lock isFilled={true} size={lockCount} />
               </div>

               <InputRange
                  value={passwordLength}
                  setValue={setPasswordLength}
                  label="Passwortlänge"
                  min={MIN_LENGTH}
                  max={MAX_LENGTH}
                  step={2}
               />
               <ToggleButton
                  onClickHandler={symbolGroupCount === 1 ? () => setIsLower(true) : () => setIsLower((prev) => !prev)}
                  state={isLower}
                  textMobile={mobileText[0]}
                  textDesktop={desktopText[0]}
               />
               <ToggleButton
                  onClickHandler={symbolGroupCount === 1 ? () => setIsUpper(true) : () => setIsUpper((prev) => !prev)}
                  state={isUpper}
                  textMobile={mobileText[1]}
                  textDesktop={desktopText[1]}
               />
               <ToggleButton
                  onClickHandler={symbolGroupCount === 1 ? () => setIsNumber(true) : () => setIsNumber((prev) => !prev)}
                  state={isNumber}
                  textMobile={mobileText[2]}
                  textDesktop={desktopText[2]}
               />
               <ToggleButton
                  onClickHandler={symbolGroupCount === 1 ? () => setIsSpecial(true) : () => setIsSpecial((prev) => !prev)}
                  state={isSpecial}
                  textMobile={mobileText[3]}
                  textDesktop={desktopText[3]}
               />
               <ToggleButton
                  onClickHandler={() => setIsLookalike((prev) => !prev)}
                  state={isLookalike}
                  textMobile={mobileText[4]}
                  textDesktop={desktopText[4]}
               />

               <CopyGenerateButtons handleCopy={handleCopy} handleGenerate={handleGenerate} isCopied={isCopied} />
            </div>
         )}
      </>
   );
}
