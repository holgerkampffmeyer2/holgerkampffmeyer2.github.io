# dj/mix-localization Specification

## Purpose

Diese Capability stellt sicher, dass Mix-Detailseiten in der jeweils gewählten Sprache vollständig und konsistent erscheinen, obwohl die Quelldaten aus Mixcloud überwiegend englisch sind.

## Requirements

### Requirement: Mix detail pages exist in both locales

The system SHALL serve every published mix detail page in German at its existing unprefixed URL and additionally in English under the `/en` prefix.

#### Scenario: German mix URL stays unchanged
- **WHEN** a user requests `/dj/mixes/[number]`
- **THEN** the German mix detail page is served at that unchanged URL

#### Scenario: English mix counterpart is additive
- **WHEN** a user requests `/en/dj/mixes/[number]`
- **THEN** the English counterpart of the same mix is served under `/en`

#### Scenario: Locale variants contain the same mixes
- **WHEN** the generated page sets for both locales are compared
- **THEN** each published mix appears exactly once in each locale

### Requirement: Mix text is homogeneous in the active locale

The system SHALL render the mix title, description, tags and all editorial text in the active locale. No page SHALL show English editorial copy on a German page or German editorial copy on an English page.

#### Scenario: German mix page hides English source copy
- **WHEN** a German mix detail page is rendered
- **THEN** its title, description and tags are German and no English Mixcloud description is visible

#### Scenario: English mix page hides German SEO copy
- **WHEN** an English mix detail page is rendered
- **THEN** its title, description and tags are English and no German generated SEO description is visible

#### Scenario: Missing translation is not silently mixed
- **WHEN** a published mix lacks text for one supported locale
- **THEN** the build or test run reports the missing locale instead of displaying text from the other locale

### Requirement: Proper nouns are preserved across locales

The system SHALL keep artist names, track titles, label names and catalog numbers unchanged when rendering a localized mix page.

#### Scenario: Tracklist entries remain stable
- **WHEN** the same mix is opened in German and English
- **THEN** track titles, artists and label names are identical in both variants

### Requirement: Mix UI and metadata follow the locale

The system SHALL localize tracklist headings, related-mix labels, share labels, breadcrumbs, SEO metadata and structured data for mix detail pages.

#### Scenario: German mix UI
- **WHEN** a German mix detail page is rendered
- **THEN** tracklist, related mixes, share controls, breadcrumbs and JSON-LD use German text and `de` language metadata

#### Scenario: English mix UI
- **WHEN** an English mix detail page is rendered
- **THEN** tracklist, related mixes, share controls, breadcrumbs and JSON-LD use English text and `en` language metadata

### Requirement: Mix metadata survives data refreshes

The system SHALL keep localized mix text available when Mixcloud data is fetched or regenerated.

#### Scenario: Refresh keeps translations
- **WHEN** Mixcloud data is refreshed after localized mix text has been added
- **THEN** the localized text is still used on both locale variants
