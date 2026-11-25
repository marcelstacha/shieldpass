# Shieldpass 3.0

**Shieldpass 3.0** ist ein clientseitiger Passwort- und Passphrase-Generator auf Basis von React, TypeScript und Vite. Alle Passwörter und Passphrasen werden mithilfe der Web Crypto API (`crypto.getRandomValues`) lokal im Browser erzeugt.

---

## Funktionsumfang

### 1. PasswordGenerator (`/`)

- **Kryptografisch sichere Zufallszahlen:** Verwendet `crypto.getRandomValues(new Uint32Array(1))` statt `Math.random()`.
- **Flexible Zeichensätze:** Individuell kombinierbare Zeichengruppen (mindestens eine Gruppe bleibt immer aktiv):
   - Kleinbuchstaben (`a–z`)
   - Großbuchstaben (`A–Z`)
   - Zahlen (`0–9`)
   - Sonderzeichen (`@#&*=^_~`)
- **Lookalike-Filter (`oO0`):** Schließt auf Wunsch leicht verwechselbare Zeichen (`O`, `0`, `o`, `1`, `i`, `I`, `l`, `S`, `5`, `s`, `@`) zur besseren Lesbarkeit aus.
- **Konfigurierbare Länge:** Einstellbar von **8 bis 48 Zeichen** in 2er-Schritten.
- **Echtzeit-Entropieberechnung:** Berechnet die Passwort-Entropie in Bit über $H = L \cdot \log_2(N)$ und visualisiert die Sicherheitsstufe über eine 5-stufige Schloss-Skala (`< 40 Bit` bis `>= 256 Bit`).
- **Integrierte Hilfe:** Aufklappbare Informations-Overlays (Akkordeons) erklären Zeichenpools, Entropie-Stufen und die herausgefilterten Lookalike-Zeichen.

### 2. PassphraseGenerator (`/passphrase`)

- **Wortlisten-basierte Passphrasen:** Kombiniert **3 bis 9 englische Wörter** aus einem kuratierten Wortschatz (`src/words.tsx`).
- **Anpassbare Formatierung:** Optionales Capitalizing der Wortanfänge (`ABC`) sowie zufällige Trennzeichen (`-`, `+`, `%`, `=`, `x`, `_`, `#`, `*`, `$`, `@`).

### 3. Komfort & Export

- **1-Klick-Zwischenablage:** Kopiert das generierte Passwort bzw. die Passphrase direkt über die Clipboard API inklusive visuellem Feedback.
- **QR-Code-Anzeige:** Erzeugt lokal im Browser einen hochauflösenden SVG-QR-Code (`qrcode.react`), um Passwörter schnell auf ein Mobilgerät zu übertragen.
- **Responsive Design:** Optimiertes 10-Spalten-CSS-Grid für Desktop-, Tablet- und Smartphone-Viewports.

---

## Tech-Stack

- **Framework:** React 18 & TypeScript
- **Build-Tool:** Vite 5
- **Routing:** React Router DOM 7
- **Icons & Animationen:** Heroicons (`@heroicons/react`), Motion (`motion/react`)
- **QR-Code-Generierung:** `qrcode.react`

---

## Projektstruktur

```text
Password-Generator/
├── public/                 # Statische Assets (Schriftarten, Logo, Netlify _redirects)
├── src/
│   ├── components/
│   │   ├── Accordion.tsx           # Aufklappbare Info-Sektionen
│   │   ├── CopyGenerateButtons.tsx # Aktionsbuttons mit Klick-Animation
│   │   ├── Info.tsx                # Hilfe-Overlay mit Entropie- und Zeichenübersicht
│   │   ├── InputRange.tsx          # Schieberegler für Passwort-/Wortlänge
│   │   ├── Layout.tsx              # Navigation, Header, Hauptcontainer und Footer
│   │   ├── Lock.tsx                # Visuelle 5-Stufen-Entropieanzeige
│   │   ├── QR.tsx                  # QR-Code-Overlay
│   │   └── ToggleButton.tsx        # Responsive Umschaltflächen für Optionen
│   ├── pages/
│   │   ├── PasswordPage.tsx        # Hauptansicht: Passwort-Generator
│   │   └── PassphrasePage.tsx      # Unterseite: Passphrase-Generator
│   ├── App.css                     # Globales Styling, Grid-Layout und Breakpoints
│   ├── main.tsx                    # Einstiegspunkt & Routing-Konfiguration
│   └── words.tsx                   # Wortliste für den Passphrase-Generator
├── index.html
├── package.json
└── vite.config.ts
```

---

## Installation & Lokale Entwicklung

### Voraussetzungen

- Node.js (Version 18 oder neuer)
- npm

### Schritte

1. **Abhängigkeiten installieren:**

   ```bash
   npm install
   ```

2. **Entwicklungsserver starten:**

   ```bash
   npm run dev
   ```

   Die Anwendung ist anschließend lokal (sowie im lokalen Netzwerk via `--host`) erreichbar.

3. **Produktions-Build erstellen:**

   ```bash
   npm run build
   ```

   Erzeugt das optimierte Bundle im Ordner `dist/`.

4. **Code-Qualität prüfen (ESLint):**
   ```bash
   npm run lint
   ```
