# Sitepackage „Gasthaus Zur Linde“ (`zur_linde`)

TYPO3-14-Sitepackage für die Website des fiktiven Gasthauses „Zur Linde“.
Projektarbeit in der Lehrveranstaltung CMS3, FH OÖ Campus Hagenberg, WS 2026/27.

- **Composer-Paket:** `fhooe/zur-linde`
- **Extension-Key:** `zur_linde`
- **Basis:** Bootstrap Package 16 (Site Set `bootstrap-package/full`)
- **Sprachen:** Deutsch (Standard) und Englisch (`/en/`)

## Installation

Das Paket liegt im Projekt unter `packages/zur_linde` und wird als Path-Repository eingebunden:

```bash
composer require fhooe/zur-linde:@dev
vendor/bin/typo3 cache:flush
```

Danach in der Site-Konfiguration das Set **„Zur Linde“** (`fhooe/zur-linde`) hinzufügen.

Benötigte Extensions: `bk2k/bootstrap-package`, `b13/container`, `georgringer/news`,
`friendsoftypo3/content-blocks`, `jvdp/jpfaq`, `typo3/cms-form`, `typo3/cms-felogin`.

## Aufbau

| Ordner | Inhalt |
| --- | --- |
| `Configuration/Sets/SitePackage/` | Site Set: Abhängigkeiten, Settings, Site-Settings-Definitionen (Seiten-IDs), TypoScript, Page TSconfig |
| `Configuration/Form/ZurLinde/` | Konfiguration für das Form Framework (Templates, Übersetzungen) |
| `ContentBlocks/ContentElements/` | Eigene Inhaltselemente: `raum-karten`, `damals-heute` (mit JavaScript) |
| `Resources/Private/Templates`, `Partials` | Überschriebene Templates des Bootstrap Package |
| `Resources/Private/Extensions/` | Template-Overrides für News, jpFAQ, Form und Felogin |
| `Resources/Private/Forms/` | Formulardefinition `anfrage.form.yaml` (mehrstufiges Anfrageformular) |
| `Resources/Private/Language/` | Sprachdateien Englisch (Quelle) und Deutsch (`de.*`) |
| `Resources/Public/Scss/Theme/` | Theme-SCSS: Variablen, Schriften, Layout; Inhaltselemente pro Bereich in `Content/` |
| `Resources/Public/JavaScript/` | `countdown.js` für den Kundenbereich |
| `Resources/Public/Fonts/`, `Images/`, `Icons/` | Lokale Schriften (Inter, Playfair Display), Logos, Favicon |

## Hinweise

- Extension-Templates werden ausschließlich im Sitepackage überschrieben, nie in den Extensions selbst.
- Feste Texte stehen in XLF-Dateien, nicht im Template.
- Seiten-IDs (Header-Button, Footer, Login) sind Site Settings (`zurLinde.pages.*`) und im Backend unter Sites → Setup → Edit site settings änderbar.
- Nach Änderungen an Sets, TSconfig oder XLF: `vendor/bin/typo3 cache:flush`.
