# Spec Delta

## MODIFIED Requirements

### Requirement: Central formatDate function
The system SHALL provide a `formatDate(dateStr: string, locale?: Locale): string` function in `src/utils/format.ts` that formats date strings using the requested locale and defaults to `de-DE` (`TT.MM.JJJJ`).

#### Scenario: Format valid date string
- **WHEN** `formatDate("2026-07-25")` is called
- **THEN** it returns `"25.07.2026"`

#### Scenario: Format with English locale
- **WHEN** `formatDate("2026-07-25", "en")` is called
- **THEN** it returns `"07/25/2026"`

#### Scenario: Handle empty date string
- **WHEN** `formatDate("")` is called
- **THEN** it returns an empty string `""`

### Requirement: Consistent locale
The system SHALL use the active locale for date formatting and SHALL use `de-DE` when no locale is supplied. Direct locale formatting SHALL go through the central helper instead of hard-coded locale strings.

#### Scenario: All formatDate calls use de-DE
- **WHEN** `formatDate("2026-07-25")` is called without an explicit locale
- **THEN** it returns `"25.07.2026"` using the `de-DE` default

#### Scenario: Default locale remains German
- **WHEN** `formatDate("2026-07-25")` is called without a locale
- **THEN** it returns `"25.07.2026"`

#### Scenario: English locale is honored
- **WHEN** `formatDate("2026-07-25", "en")` is called
- **THEN** the result uses `en-US` formatting

#### Scenario: No hard-coded locale formatting remains
- **WHEN** searching for `toLocaleDateString` across the codebase
- **THEN** date formatting is delegated to the central helper rather than using hard-coded locales
