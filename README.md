# ShieldPass

**ShieldPass** ist ein clientseitiger Passwort- und Passphrasen-Generator auf Basis von React und TypeScript. Alle Passwörter und Passphrasen werden mit der Web Crypto API (`crypto.getRandomValues`) lokal im Browser erzeugt und verlassen das Gerät nicht.

---

## Funktionen

### Passwort-Generator (`/`)

- **Kryptografisch sichere Zufallszahlen** über `crypto.getRandomValues` statt `Math.random()`
- **Kombinierbare Zeichengruppen**: Kleinbuchstaben, Großbuchstaben, Zahlen und Sonderzeichen (`@ # & % * = ^ _ ~`). Mindestens eine Gruppe bleibt immer aktiv.
- **Lookalike-Filter**: entfernt auf Wunsch leicht verwechselbare Zeichen (`O 0 o 1 i I l S 5 s @`)
- **Länge** von 8 bis 48 Zeichen
- **Entropie in Echtzeit**: Berechnung über `Länge × log₂(mögliche Zeichen)`, dargestellt als 5-stufige Schloss-Skala (ab 40, 72, 128, 192 und 256 Bit)

### Passphrasen-Generator (`/passphrase`)

- **4 bis 9 Wörter** aus einer kuratierten englischen Wortliste, standardmäßig 6
- **Großbuchstaben** am Wortanfang
- **Trennzeichen**: ein zufälliges Zeichen zwischen den Wörtern (`- + % = x _ # & * $ @`)
- **Zahl anhängen**: eine zweistellige Zahl an einem zufälligen Wort, damit gängige Passwortregeln erfüllt werden
- **Ersetzen**: Buchstaben werden mit einer Wahrscheinlichkeit von 1/3 durch ähnlich aussehende Ziffern ersetzt (`a→4 e→3 i→1 o→0 s→5 t→7`)
- **Entropie** aus Wortanzahl und aktiven Optionen, auf derselben Schloss-Skala wie beim Passwort

### Allgemein

- **Kopieren** in die Zwischenablage mit visuellem Feedback
- **QR-Code** zum schnellen Übertragen auf ein Mobilgerät, lokal erzeugt
- **Info-Overlays** mit aufklappbaren Erklärungen zu allen Optionen und zur Entropie
- **Barrierefreiheit**: vollständig per Tastatur bedienbar, sichtbare Fokus-Rahmen, `aria-pressed` für Schalter, `aria-expanded` für Akkordeons, Labels für Screenreader
- **Responsive Design** auf Basis eines 10-spaltigen CSS-Grids

---

## Technische Umsetzung

- **Entropie-Berechnung**: Jede Zufallsentscheidung wird einzeln bewertet. Bei Passwörtern ist das jedes Zeichen, bei Passphrasen jedes Wort, Trennzeichen, die Zahl samt Position und jede Ersetzung.
- **Gemeinsame Logik** in `utils.ts`: Zufallszahl, Schloss-Stufen und deren Schwellenwerte werden von beiden Generatoren genutzt.
- **Wiederverwendbare Komponenten** für Schalter, Schieberegler, Akkordeons, Schloss-Skala und QR-Code
- **Routing** mit React Router und einem gemeinsamen Layout für beide Seiten

---

## Tech-Stack

- React
- TypeScript
- Vite
- React Router
- Motion (Animationen)
- Heroicons
- qrcode.react

---

## Projektstruktur

```text
shieldpass/
├── public/                       # Schriftarten, Logo, Netlify-Redirects
├── src/
│   ├── components/
│   │   ├── Accordion.tsx         # Aufklappbare Info-Einträge
│   │   ├── CopyGenerateButtons.tsx
│   │   ├── Info.tsx              # Info-Overlay Passwort
│   │   ├── InputRange.tsx        # Schieberegler für Länge bzw. Wortanzahl
│   │   ├── Layout.tsx            # Navigation, Header, Footer
│   │   ├── Lock.tsx              # Schloss-Skala
│   │   ├── PassphraseInfo.tsx    # Info-Overlay Passphrase
│   │   ├── QR.tsx                # QR-Code-Overlay
│   │   └── ToggleButton.tsx      # Schalter für Optionen
│   ├── pages/
│   │   ├── PasswordPage.tsx
│   │   └── PassphrasePage.tsx
│   ├── App.css
│   ├── main.tsx                  # Einstiegspunkt und Routing
│   ├── utils.ts                  # Zufallszahl und Entropie-Stufen
│   └── words.ts                  # Wortliste
├── index.html
└── package.json
```

---

## Installation

```bash
npm install
npm run dev
```

Produktions-Build:

```bash
npm run build
```
