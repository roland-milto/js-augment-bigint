# Contributing

This repository uses GitHub pull requests for code review.

## English instructions

* Larger helper functions should be stored in `src/utils`.
* Add new functions to the `src/functions` folder.
* Then add the function as an export and import in alphabetical order to the `src/index.ts` file.
* Add the function to the interface of the `src/register-global.ts` file.
  Make sure that the alphabetical and thematic order is correct.
* Add the new function to the comments of the `registerNumberExtensions()` function in the `src/register-global.ts` file.
* Create a file `FUNCTION_NAME.md` in the `docs` folder under `english` and a file
  `FUNCTION_NAME.de.md` under `deutsch`.
  Follow the scheme of the other Markdown files.
* Add the function to `readme.md` and `readme.de.md` under **Functions / Methods** and
  reference it to the Markdown file of the respective language created in the `docs` folder.
* Run `npm run build` to test and validate the changes.

**Note:** Since the libraries `@js-augment/number` and `@js-augment/bigint` are similar, it is essential to check
whether a function added here cannot also be added to the other library.

## Deutsche Anleitung

* Größere Helferfunktionen sollten in `src/utils` abgelegt werden.
* Füge neue Funktionen in den Ordner `src/functions` hinzu.
* Füge anschließend die Funktion als Export und Import in alphabetischer Reihenfolge in die Datei `src/index.ts` ein.
* Füge die Funktion im Interface der Datei `src/register-global.ts` hinzu.
  Achte dabei auf die korrekte alphabetische, und thematische Reihenfolge.
* Füge in der Datei `src/register-global.ts` in den Kommentaren der Funktion `registerNumberExtensions()` die neue Funktion hinzu.
* Erstelle im Ordner `docs` unter `english` eine Datei `FUNCTION_NAME.md` und unter `deutsch` eine Datei
  `FUNCTION_NAME.de.md` hinzu.
  Halte dich an das Schema der anderen Markdown-Dateien.
* Füge die Funktion in der `readme.md` und in der `readme.de.md` unter dem Punkt **Funktionen / Methoden** hinzu und
  referenzier diesen auf die im Ordner `docs` erstellte Markdown-Datei der jeweiligen Sprache.
* Führe `npm run build` aus, um die Änderungen zu testen und zu validieren.

**Hinweis:** Da die Bibliotheken `@js-augment/number` und `@js-augment/bigint` ähnlich sind, sollte unbedingt geprüft werden,
ob eine hier hinzugefügte Funktion nicht auch in der anderen Bibliothek hinzugefügt werden kann.