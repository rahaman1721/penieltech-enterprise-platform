# Enterprise ERP Portal — Bilingual (EN / AR) WCAG 2.1 AA Audit

- **RTL Direction Parity:** Arabic localization toggles document `dir="rtl"` alongside logical CSS margin/padding utilities so tax calculators mirror cleanly.
- **Tax Calculator Accessibility:** Numeric inputs provide `inputMode="decimal"`, explicit AED currency labels, and live formatted result summaries (`aria-live="polite"`).
- **SEO Redirect Integrity:** Legacy `.php` routes resolve with deterministic 301 mappings without intermediate open-redirect query parameters.
