[Zu Englisch wechseln](README.md)

# [`@js-augment/bigint`](https://www.npmjs.com/package/@js-augment/bigint)

![NPM version](https://img.shields.io/npm/v/@type-check/guards?color=blue)
![Typescript project](https://img.shields.io/badge/Typescript-%23007ACC.svg?style=flat&logo=typescript&logoColor=white)
![Browser supported](https://img.shields.io/badge/Browser-supported-brightgreen)
![ESM supported](https://img.shields.io/badge/ESM-supported-brightgreen)
![Tree shaking](https://img.shields.io/badge/Tree--shaking-supported-brightgreen)

Einfache Verwendung als globale Erweiterung:

```ts
import "@js-augment/bigint/register-globals.mjs";

BigInt.isGreater(10n, 20n); // false
BigInt.Strict.isOdd(11n); // true
```

Oder als funktionaler Import:

```ts
import { isBigIntGreater, strictBigIntIsOdd } from "@js-augment/bigint";

isBigIntGreater(10n, 20n); // false
strictBigIntIsOdd(11n); // true
```

## Inhaltsverzeichnis

<details>
  <summary><b>Hier klicken um das Inhaltsverzeichnis zu öffnen</b></summary>

- [Was ist *@js-augment/bigint*?](#was-ist-js-augmentbigint)
- [Weshalb sollte ich *@js-augment/bigint* verwenden?](#weshalb-sollte-ich-js-augmentbigint-verwenden)
  * [Globale Erweiterung (Augmentation)](#globale-erweiterung-augmentation)
  * [Funktionales Design und Tree-Shaking](#funktionales-design-und-tree-shaking)
  * [Hervorragend für Design-Time Testing](#hervorragend-für-design-time-testing)
  * [Browsersupport](#browsersupport)
- [Wie verwende ich *@js-augment/bigint*?](#wie-verwende-ich-js-augmentbigint)
  * [Voraussetzungen](#voraussetzungen)
  * [Installation](#installation)
  * [package.json](#packagejson)
  * [tsconfig.json](#tsconfigjson)
  * [Import](#import)
    - [Lokaler Funktionen-Import](#lokaler-funktionen-import)
    - [Globaler Objekt-Import](#globaler-objekt-import)
    - [Browser Import & CDN (jsDelivr)](#browser-import)
  * [Verwendung](#verwendung)
  * [Beispiele](#beispiele)
  * [Beispiel mit tree-shakable-fähigen Funktionen](#beispiel-mit-tree-shakable-fähigen-funktionen)
  * [Beispiel mit globaler Erweiterung (Augmentation)](#beispiel-mit-globaler-erweiterung-augmentation)
- [Funktions-Übersicht (API)](#funktionen--methoden)
  * [Transformation](#transformation)
  * [Vergleich & Validierung](#vergleich--validierung)
  * [Type Guards & Klassifizierung](#type-guards)
  * [String-Literale](#string-literale)
- [Das @js-augment Ökosystem](#das-js-augment-ökosystem)
- [Unterstützen oder Fehler melden](#unterstützen-oder-fehler-melden)

</details>

<br>

## Was ist *@js-augment/bigint*?
*@js-augment/bigint* ist eine hochperformante, sicherheitsorientierte TypeScript-Utility-Library,
die speziell für professionelle Entwickler von [Roland Milto](https://roland.milto.de/) entwickelt wurde,
um die Arbeit mit großen Ganzzahlen (`bigint`) in JavaScript und TypeScript auf ein neues Niveau zu heben.

Die Bibliothek umfasst über 50 Funktionen, beispielsweise für die Manipulation von Daten ([bigIntClamp](docs/english/clamp.md), ...), 
verschiedene Type Guards von der Bereichs- und Inhaltsprüfung bis hin zu Zahlen-Klassifizierung ([isBigIntBetween](docs/english/isBetween.md), [isBigIntPositive](docs/english/isPositive.md), ...),
sichere Größenvergleiche mit Prüfung der Typen im Hintergrund ([isBigIntGreaterOrEqual](docs/english/isGreaterOrEqual.md), [isBigIntMaximum](docs/english/isMaximum.md), ...),
Eigenschaftsprüfungen ([isBigIntEven](docs/english/isEven.md), [isBigIntOdd](docs/english/isOdd.md), ...) und viele weitere.

<br>

## Weshalb sollte ich *@js-augment/bigint* verwenden?

Die Library verfolgt zwei komplementäre Ansätze, mit gewichtigen Vorteilen:

* **Professionelles TypeScript:**
  Die Library bietet erstklassige Typisierungen, nutzt Type Predicates für intelligentes Type-Narrowing und bietet Assertion Functions für maximale Sicherheit zur Entwicklungszeit.


* **Performance-Optimiert:**
  Jede Funktion ist auf Geschwindigkeit getrimmt (z. B. Bitwise-Operationen für Zweierpotenzen oder optimierte Primzahl-Algorithmen), 
  ohne dabei die mathematische Korrektheit zu vernachlässigen.


* **Sicherheitsorientiert:**
  Der Dual-Mode (Lenient vs. Strict) ermöglicht es, zwischen fehlertoleranten Berechnungen (Rückgabe von `null`) und harten Sicherheitsprüfungen (Exceptions) zu wählen,
  was ideal für TDD und unternehmenskritische Anwendungen ist.


* **Globale Augmentation:**
  Veredelt das native `BigInt`-Objekt sowie den Namespace `BigInt.Strict` nahtlos.


* **Maximales Tree-Shaking:**
  Bei funktionalem Import landen nur die Funktionen im Bundle, die Du wirklich verwendest.

Zusammengefasst ist **@js-augment/bigint** das Schweizer Taschenmesser für große Ganzzahl-Operationen, 
das die Flexibilität von funktionaler Programmierung mit der Eleganz globaler Sprach-Erweiterungen verbindet.

### Globale Erweiterung (Augmentation)
Sie veredelt das native `BigInt`-Objekt sowie den neuen Namespace `BigInt.Strict` um über 50 leistungsstarke mathematische Operationen, Type Guards und Validierungen.
Durch die Integration in das globale Objekt fühlt sich die Library wie ein nativer Teil der Sprache an,
bietet jedoch durch den Strict-Modus eine kompromisslose Laufzeit-Validierung, die sofort Fehler wirft, wenn ungültige Daten verarbeitet werden.

### Funktionales Design und Tree-Shaking
Für moderne Web-Applikationen, bei denen es auf jedes Kilobyte ankommt, ist `@js-augment/bigint` von Grund auf für maximales Tree-Shaking optimiert.
Wenn die Funktionen nicht an das globale BigInt-Objekt gebunden werden, sondern als Einzelmodule importiert (z. B. `import {strictBigIntCeil} from '@js-augment/bigint'`), 
landen ausschließlich diese Funktionen im finalen Bundle, die auch wirklich verwendet werden. 
Ballast wird vom Bundler (wie Vite, Webpack oder Rollup) vollständig entfernt.

### Hervorragend für Design-Time Testing

Obwohl für die Runtime optimiert, ist `@js-augment/bigint` die perfekte Ergänzung für Deine Test-Suiten:

- Nutze dieselben validen Prüfmechanismen in Deinen Unit-Tests wie in Deiner Produktionslogik.
- Keine aufwendige Konfiguration von Test-Runnern nötig – die Guards funktionieren überall: Node.js, Browser,
  Edge-Runtimes oder Serverless Functions.

### Browsersupport

> `@js-augment/bigint` unterstützt alle modernen Browser, einschließlich Chrome, Edge, Firefox, Opera und Safari.

<br>

## Wie verwende ich *@js-augment/bigint*?

### Voraussetzungen

Das Paket ist als natives **ES-Modul (ESM)** konzipiert und unterstützt alle modernen Umgebungen ab **ES2020+** (Node.js
18+, aktuelle Browser sowie Edge-Runtimes), um maximale Effizienz ohne unnötige Polyfills zu gewährleisten.

### Installation

Um `@js-augment/bigint` zu installieren, verwende den folgenden Befehl in der Kommandozeile:

```bash
npm install @js-augment/bigint
```

### package.json

Stelle sicher, dass `@js-augment/bigint` in Deine `package.json`-Abhängigkeiten aufgenommen ist und immer die neueste
Version verwendet wird:

```json
{
	"dependencies": {
		"@js-augment/bigint": "*"
	}
}
```

### tsconfig.json

Da `@js-augment/bigint` als ESM-Modul exportiert wird, ist es erforderlich,
die Option `moduleResolution` in der `tsconfig.json`-Datei anzupassen,
um Fehlermeldungen durch den TypeScript-Compiler zu vermeiden:

```json
{
 "compilerOptions": {
  "moduleResolution": "NodeNext"
 }
}
```

### Import

#### Lokaler Funktionen-Import

Individueller Import einzelner Funktionen (Empfohlen für Tree-Shaking):

```ts
import {isBigInt} from "@js-augment/bigint";

isBigInt(1337); // true
```

#### Globaler Objekt-Import

Verwende `@js-augment/bigint` als globalen Import für alle Funktionen über das `BigInt`-Objekt, sodass Du die Bibliothek *nur einmal* in Deinem
Projekt einbinden musst:

```ts
import '@js-augment/bigint/register-global.mjs';

BigInt.isOdd(7); // true
```

Falls Deine IDE nicht automatisch die Typen erkennt, kannst Du in der `tsconfig.json` die Typen manuell registrieren:

```json
{
 "compilerOptions": {
  "types": [
   "@js-augment/bigint/register-global"
  ]
 }
}
```

### Browser Import

Wenn das Bundle lokal gehostet werden soll, findet sich das minifizierte Bundle unter `dist/index.min.mjs` im
Paketverzeichnis.

Für eine schnelle Integration in Prototypen oder die direkte Verwendung im Browser (ohne Build-Schritt) kann
`@js-augment/bigint` über das Content Delivery Network (CDN) **jsDelivr** oder **unpkg** geladen werden:

```html
<script type="module">
 import {isBigIntEven, isBigIntBetween} from 'https://cdn.jsdelivr.net/npm/@js-augment/bigint/dist/index.min.mjs';

 console.log(isBigIntEven(1337n)); // false
 
 const min = 3n;
 const max = 10n;
 const inklusive = true;
 console.log(isBigIntBetween(5n, min, max, inklusive)); // true
</script>
```

> Für **unpkg** nutze diese URL: https://unpkg.com/@js-augment/bigint/dist/index.min.mjs

### Verwendung

Die Bibliothek ist so konzipiert, dass sie sowohl funktional (für maximales Tree-Shaking) als auch über das globale `BigInt`-Objekt genutzt werden kann.

Alle Funktionen nehmen als **erstes Argument** den zu prüfenden oder zu verarbeitenden Wert entgegen.
Viele mathematische Funktionen (wie `ceil`, `modulo` oder `isBetween`) nehmen **zusätzliche Parameter** entgegen, 
um die Operation zu steuern (z. B. Schrittweite oder Grenzwerte).

Es stehen zwei Modi zur Verfügung:
* **Lenient (Standard):** Nachsichtig; gibt bei ungültigen Eingaben `null` oder `false` zurück.


* **Strict:** Streng; wirft sofort einen `TypeError` oder `RangeError` bei ungültigen Parametern. 
* Funktionen im Strict-Mode tragen das Präfix `strict` (z. B. `strictIsBigIntOdd`) oder liegen im Namespace `BigInt.Strict` (global).

```typescript 
import { bigIntLerp, strictBigIntLerp, bigIntIsBetween, bigIntIsPrime } from "@js-augment/bigint";

// Lenient: Gibt null zurück bei ungültigen Typen oder logischen Fehlern
// (null ist das BigInt-Äquivalent für "kein Ergebnis", da NaN nicht existiert)
console.log(bigIntLerp(0n, 100n, "Hälfte" as any)); // null

console.log(bigIntIsBetween(42n, 10n, 50n)); // true
console.log(bigIntIsPrime(13n)); // true

// Strict: Wirft einen Fehler (Ideal für Entwicklung & Debugging)
// Throws TypeError: [BigInt.Strict.lerp] "start" must be a bigint.
strictBigIntLerp(0 as any, 100n, 50n);

// Throws RangeError: [BigInt.Strict.isBetween] "end" must be greater than "start".
strictBigIntIsBetween(5n, 100n, 10n);
```

### Beispiele

#### Beispieldaten

```ts
const transaction = {
 id: 9223372036854775807n, // Große 64-Bit ID (BigInt)
 amountInCents: 15000000n, // Betrag in Cent
 timestamp: 1705756800000n,
 metadata: {
  priority: 5n
 }
};
```

### Beispiel mit Tree-shakable-fähigen Funktionen

In diesem Modus werden nur die Funktionen in das finale Projekt-Bundle aufgenommen, die tatsächlich importiert werden.
Dies ist die empfohlene Methode für Web-Applikationen.

```ts
import { bigIntHasBigInt, bigIntIsPositive, bigIntClamp, strictBigIntIsPrime } from "@js-augment/bigint";

function processTransaction(data)
{
  // Sicherstellen, dass die ID positiv ist.
  if (!bigIntIsPositive(data.id))
    throw new TypeError("Ungültige Transaktions-ID");

  // Prüfen, ob eine bestimmte Ziffernfolge in der ID vorkommt.
  if (bigIntHasBigInt(data.id, "775")) {
    console.log("Spezielle ID-Sequenz erkannt.");
  }

  // Betrag innerhalb eines sicheren Bereichs halten.
  const safeAmount = bigIntClamp(data.amountInCents, 0n, 1000000000n);

  // Prüfen, ob die Priorität eine Primzahl ist (nur als striktes Beispiel).
  if (strictBigIntIsPrime(data.metadata.priority)) {
    console.log("Priorität ist eine Primzahl.");
  }
}

processTransaction(transaction);
```

### Beispiel mit globaler Erweiterung (Augmentation)

Nachdem die Bibliothek registriert wurde (über den Import von `register-global`), stehen alle Funktionen direkt am globalen `BigInt`-Objekt zur Verfügung.
Dies verbessert die Lesbarkeit und macht die Funktionen überall ohne expliziten Import verfügbar.

```ts
import "@js-augment/bigint/register-global";

function processTransaction(data)
{
  // Direkter Zugriff über das globale BigInt-Objekt.
  if (!BigInt.isPositive(data.id))
    throw new TypeError("Ungültige Transaktions-ID");

  // Die Methode 'clamp' steht nun direkt zur Verfügung.
  const safeAmount = BigInt.clamp(data.amountInCents, 0n, 1000000000n);

  // Zugriff auf den Strict-Namespace.
  if (BigInt.Strict.isPrime(data.metadata.priority)) {
    console.log("Priorität ist eine Primzahl.");
  }
}

processTransaction(transaction);
```

## Funktionen / Methoden

Die folgende Übersicht zeigt die verfügbaren Funktionen von **@js-augment/bigint**.
In der ersten Spalte finden Sie den Link zur detaillierten Dokumentation inklusive der vollständigen Signatur.

Bei Verwendung von `register-global` mit `import "@js-augment/bigint/register-global.mjs"`,
kann jede Funktion auch als Methode des globalen `BigInt`-Objekts aufgerufen werden.

Die hier dargestellten `strict`-Varianten, können über `BigInt.Strict` aufgerufen werden.

Beispiel:
* `isBigIntEven` wird zu `BigInt.isEven(42)`
* `strictIsBigIntEven` wird zu `BigInt.Strict.isEven(42)`

### Transformation

#### Manipulation
| Funktion (nachsichtig)                                 |       Strikt       |    Global     |   Global (Strikt)    |
|--------------------------------------------------------|:------------------:|:-------------:|:--------------------:|
| [bigIntClamp(value, min, max)](docs/english/clamp.md)  | strictBigIntClamp  | BigInt.clamp  | BigInt.Strict.clamp  |
| [bigIntLerp(start, end, amount)](docs/english/lerp.md) |  strictBigIntLerp  |  BigInt.lerp  |  BigInt.Strict.lerp  |
| [bigIntModulo(value, divisor)](docs/english/modulo.md) | strictBigIntModulo | BigInt.modulo | BigInt.Strict.modulo |
| [bigIntWrap(value, min, max)](docs/english/wrap.md)    |  strictBigIntWrap  |  BigInt.wrap  |  BigInt.Strict.wrap  |

### Vergleich & Validierung

#### Gleichheit
| Funktion (nachsichtig)                                   |        Strikt        |     Global      |    Global (Strikt)     |
|----------------------------------------------------------|:--------------------:|:---------------:|:----------------------:|
| [bigIntEquals(value, other)](docs/english/equals.md)     |  strictBigIntEquals  |  BigInt.equals  |  BigInt.Strict.equals  |
| [bigIntUnequals(value, other)](docs/english/unequals.md) | strictBigIntUnequals | BigInt.unequals | BigInt.Strict.unequals |

#### Größenvergleiche
| Funktion (nachsichtig)                                                       |            Strikt            |         Global          |        Global (Strikt)         |
|------------------------------------------------------------------------------|:----------------------------:|:-----------------------:|:------------------------------:|
| [isBigIntGreater(value, threshold)](docs/english/isGreater.md)               |    strictIsBigIntGreater     |    BigInt.isGreater     |    BigInt.Strict.isGreater     |
| [isBigIntGreaterOrEqual(value, threshold)](docs/english/isGreaterOrEqual.md) | strictIsBigIntGreaterOrEqual | BigInt.isGreaterOrEqual | BigInt.Strict.isGreaterOrEqual |
| [isBigIntLess(value, threshold)](docs/english/isLess.md)                     |      strictIsBigIntLess      |      BigInt.isLess      |      BigInt.Strict.isLess      |
| [isBigIntLessOrEqual(value, threshold)](docs/english/isLessOrEqual.md)       |  strictIsBigIntLessOrEqual   |  BigInt.isLessOrEqual   |  BigInt.Strict.isLessOrEqual   |
| [isBigIntMaximum(value, maximum)](docs/english/isMaximum.md)                 |    strictIsBigIntMaximum     |    BigInt.isMaximum     |    BigInt.Strict.isMaximum     |
| [isBigIntMinimum(value, minimum)](docs/english/isMinimum.md)                 |    strictIsBigIntMinimum     |    BigInt.isMinimum     |    BigInt.Strict.isMinimum     |

#### Eigenschaftsprüfung
| Funktion (nachsichtig)                                          |          Strikt          |       Global        |      Global (Strikt)       |
|-----------------------------------------------------------------|:------------------------:|:-------------------:|:--------------------------:|
| [isBigIntEven(value)](docs/english/isEven.md)                   |    strictIsBigIntEven    |    BigInt.isEven    |    BigInt.Strict.isEven    |
| [isBigIntMultipleOf(value, base)](docs/english/isMultipleOf.md) | strictIsBigIntMultipleOf | BigInt.isMultipleOf | BigInt.Strict.isMultipleOf |
| [isBigIntOdd(value)](docs/english/isOdd.md)                     |    strictIsBigIntOdd     |    BigInt.isOdd     |    BigInt.Strict.isOdd     |
| [isBigIntPowerOf(value, base)](docs/english/isPowerOf.md)       |  strictIsBigIntPowerOf   |  BigInt.isPowerOf   |  BigInt.Strict.isPowerOf   |

### Type Guards

#### Bereiche und Inhaltsprüfung
| Funktion (nachsichtig)                                                     |        Strikt         |      Global      |     Global (Strikt)     |
|----------------------------------------------------------------------------|:---------------------:|:----------------:|:-----------------------:|
| [hasBigInt(value, has)](docs/english/hasBigInt.md)                         |    strictHasBigInt    | BigInt.hasBigInt | BigInt.Strict.hasBigInt |
| [isBigIntBetween(value, start, end, inclusive)](docs/english/isBetween.md) | strictIsBigIntBetween | BigInt.isBetween | BigInt.Strict.isBetween |
| [isBigIntIn(value, list)](docs/english/isIn.md)                            |   strictIsBigIntIn    |   BigInt.isIn    |   BigInt.Strict.isIn    |

#### Zahlen-Klassifizierung
| Funktion (nachsichtig)                                      |          Strikt           |        Global        |       Global (Strikt)       |
|-------------------------------------------------------------|:-------------------------:|:--------------------:|:---------------------------:|
| [isBigInt(value)](docs/english/isBigInt.md)                 |             -             |   BigInt.isBigInt    |              -              |
| [isBigIntNegative(value)](docs/english/isNegative.md)       |  strictIsBigIntNegative   |  BigInt.isNegative   |  BigInt.Strict.isNegative   |
| [isBigIntNonNegative(value)](docs/english/isNonNegative.md) | strictIsBigIntNonNegative | BigInt.isNonNegative | BigInt.Strict.isNonNegative |
| [isBigIntNonPositive(value)](docs/english/isNonPositive.md) | strictIsBigIntNonPositive | BigInt.isNonPositive | BigInt.Strict.isNonPositive |
| [isBigIntNonZero(value)](docs/english/isNonZero.md)         |   strictIsBigIntNonZero   |   BigInt.isNonZero   |   BigInt.Strict.isNonZero   |
| [isBigIntPositive(value)](docs/english/isPositive.md)       |  strictIsBigIntPositive   |  BigInt.isPositive   |  BigInt.Strict.isPositive   |
| [isBigIntPrime(value)](docs/english/isPrime.md)             |    strictIsBigIntPrime    |    BigInt.isPrime    |    BigInt.Strict.isPrime    |

### String-Literale

Die direkte Übergabe von Zahlen jeglicher Art in Variablen führt in JavaScript dazu, dass dies intern in eine normale Zahl umgewandelt wird.
Es kann daher nicht geprüft werden, ob die Zahl beispielsweise als Oktalzahl oder Hexadezimalzahl angegeben wurde.
Die Prüfung kann daher nur anhand von String-Literalen erfolgen.

| Funktion (nachsichtig)                                      |       Strikt        |        Global        |       Global (Strikt)       |
|-------------------------------------------------------------|:-------------------:|:--------------------:|:---------------------------:|
| [isBigIntBinary(value)](docs/english/isBinary.md)           |   strictIsBinary    |   BigInt.isBinary    |   BigInt.Strict.isBinary    |
| [isBigIntHexadecimal(value)](docs/english/isHexadecimal.md) | strictIsHexadecimal | BigInt.isHexadecimal | BigInt.Strict.isHexadecimal |
| [isBigIntOctal(value)](docs/english/isOctal.md)             |    strictIsOctal    |    BigInt.isOctal    |    BigInt.Strict.isOctal    |

Wird `import from "register-globals.mjs` verwendet, wird das [globale Objekt `BigInt`](https://developer.mozilla.org/de/docs/Web/JavaScript/Reference/Global_Objects/BigInt) erweitert.
Somit stehen neben den neuen Methoden, auch **alle** statischen Methoden und Eigenschaften von `BigInt` zur Verfügung.

<br>

## Das *@js-augment* Ökosystem

`@js-augment` ist als Erweiterung von `@type-check/guards` gedacht, die einzelne Typen noch detaillierter prüft.

Bibliotheken, die auf `@type-check/guards` im Namespace `@js-augment` basieren:
* [@js-augment/array](https://github.com/roland-milto/js-augment-array)
* [@js-augment/bigint](https://github.com/roland-milto/js-augment-bigint)
* [@js-augment/number](https://github.com/roland-milto/js-augment-number)
* [@js-augment/numbers](https://github.com/roland-milto/js-augment-numbers)
* [@js-augment/object](https://github.com/roland-milto/js-augment-object)
* [@js-augment/string](https://github.com/roland-milto/js-augment-string)

<br>

## Unterstützen oder Fehler melden

Wenn Du ebenfalls einen Beitrag zur Bibliothek leisten möchtest (z.&nbsp;B. Übersetzungen), bist Du herzlich dazu
eingeladen.
Informationen dazu findest Du unter [CONTRIBUTING.md](CONTRIBUTING.md).
Du wirst auch in der Datei [AUTHORS.md](AUTHORS.md) erwähnt.

Bei Fehlern oder Ideen zu sinnvollen Erweiterungen kannst Du Dich direkt
auf [GitHub](https://github.com/roland-milto/js-augment-number/issues) beteiligen.