# site/i18n Specification

## Purpose

Stellt ein gemeinsames DE/EN-Locale-Modell für die Website bereit, damit bestehende und künftige Seiten dieselbe URL-Zuordnung, dieselben UI-Texte, dieselben SEO-Metadaten und denselben Sprachumschalter verwenden.

## Requirements

### Requirement: Locale URLs preserve existing paths

The system SHALL serve German content at the existing unprefixed paths and English content only at additional `/en`-prefixed paths. No existing German URL SHALL be changed by this capability.

#### Scenario: German URL stays unchanged
- **WHEN** a user requests `/booking`
- **THEN** the German page is served at `/booking` and no redirect to a locale-prefixed path occurs

#### Scenario: English counterpart is additive
- **WHEN** a user requests `/en/booking`
- **THEN** the English counterpart is served at `/en/booking` and the German URL remains available

#### Scenario: Locale switch preserves query parameters
- **WHEN** a user switches language on `/booking?theme=electric-night`
- **THEN** the alternate page is loaded at `/en/booking?theme=electric-night`

### Requirement: Every menu destination has a locale counterpart

The system SHALL serve English counterparts under `/en` for the homepage and all menu destinations: DJ info, mixes overview, mix archive, mix details, labels overview, label details, videos, photos, work, booking and imprint. `/links` is the only English-only exception. Navigation links SHALL point to the active locale.

#### Scenario: English homepage exists
- **WHEN** a user requests `/en`
- **THEN** the English homepage is served there and `/` remains the German homepage

#### Scenario: Menu stays in the active locale
- **WHEN** a user views any localized English page
- **THEN** its menu links target `/en` routes and the active item matches the German counterpart's active item

### Requirement: Shared UI strings exist for both locales

The system SHALL provide a complete set of shared UI strings for German and English, covering navigation, footer, skip link, breadcrumb home label, FAQ heading, ARIA labels and pagination text.

#### Scenario: English page renders localized chrome
- **WHEN** a user views an English localized page
- **THEN** navigation, footer, skip link and shared ARIA labels are rendered in English

#### Scenario: German page renders localized chrome
- **WHEN** a user views a German localized page
- **THEN** navigation, footer, skip link and shared ARIA labels are rendered in German

#### Scenario: No untranslated shared label is shown
- **WHEN** any supported locale renders the shared chrome
- **THEN** no raw dictionary key and no hard-coded label of the other locale is displayed

### Requirement: Locale-specific SEO metadata is generated consistently

The system SHALL derive `html lang`, canonical URL, `hreflang` alternates and `og:locale` from the page locale and path, with `x-default` pointing to the German URL.

#### Scenario: German page metadata
- **WHEN** the source of a German localized page is inspected
- **THEN** it declares `lang="de"`, `og:locale="de_DE"`, its unprefixed canonical URL and `hreflang` links for `de`, `en` and `x-default`

#### Scenario: English page metadata
- **WHEN** the source of an English localized page is inspected
- **THEN** it declares `lang="en"`, `og:locale="en_US"`, its `/en`-prefixed canonical URL and `hreflang` links for `de`, `en` and `x-default`

### Requirement: Language switcher is available in the menu

The system SHALL render a compact `DE | EN` switcher in both the desktop and mobile menus on every localized page, showing the current locale as active and linking to the corresponding alternate locale page. The English-only `/links` page SHALL remain the sole exception without a switcher.

#### Scenario: Switcher on a German page
- **WHEN** a German localized page is rendered
- **THEN** `DE` is marked as current and `EN` links to the `/en`-prefixed counterpart

#### Scenario: Switcher on an English page
- **WHEN** an English localized page is rendered
- **THEN** `EN` is marked as current and `DE` links to the unprefixed counterpart

#### Scenario: Switcher works without JavaScript
- **WHEN** JavaScript is disabled and a user activates the alternate locale link
- **THEN** the browser navigates directly to the alternate localized page

### Requirement: Active navigation is locale-independent

The system SHALL identify the active navigation item from the locale-independent page path, so localized counterparts mark the same item as active.

#### Scenario: German booking page navigation
- **WHEN** a user views `/booking`
- **THEN** the Booking navigation item is marked active

#### Scenario: English booking page navigation
- **WHEN** a user views `/en/booking`
- **THEN** the Booking navigation item is marked active

### Requirement: Site-level structured data follows the locale

The system SHALL render the shared LocalBusiness and SiteNavigationElement structured data with language-appropriate names, descriptions and canonical URLs for the active locale.

#### Scenario: English structured data
- **WHEN** the source of an English localized page is inspected
- **THEN** the shared structured data uses English navigation and business text and references the English canonical URL

### Requirement: Booking uses the shared locale behavior

The system SHALL keep the booking hero language switch available while using the shared locale metadata and menu switcher for both `/booking` and `/en/booking`.

#### Scenario: Switch from the booking hero
- **WHEN** a user activates the hero language link on `/booking`
- **THEN** the browser navigates to `/en/booking` with the correct `hreflang` relationship

#### Scenario: Switch from the booking menu
- **WHEN** a user activates the menu switcher on `/en/booking`
- **THEN** the browser navigates to `/booking` with the correct `hreflang` relationship

### Requirement: Links page is English-only

The system SHALL serve `/links` as an English-only page at its existing URL, without a language switcher and without locale alternates.

#### Scenario: Links page language
- **WHEN** a user requests `/links`
- **THEN** the page declares `lang="en"`, renders English text and uses `/links` as its canonical URL

#### Scenario: Links page has no switcher or alternates
- **WHEN** the source of `/links` is inspected
- **THEN** it contains neither a language switcher nor `hreflang` alternate links
