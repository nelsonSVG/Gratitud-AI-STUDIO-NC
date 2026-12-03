# Canonical course reconciliation

Canonical source: `../../../CURSO MAGIA AI STUDIO/`, not the Git clone.
The original directory was not modified. Active files are adapted copies, not
byte-identical copies. No environments, credentials, seed files, private records,
services, databases, commits, pushes or deployments were accessed or operated.

## Functional restoration

- Original explicit, separate own-analytics consent, rejection and withdrawal.
  `/magia-i` is added beside historical `/` and `/arcano-2027` where appropriate.
- Original suspended Meta helpers and CAPI stub, with no active Pixel mount.
  Original `MarketingConsent` is copied but remains unmounted.
- Original manual-enrollment simulation default and visible test-mode control.
- Original optional phone behavior in lead and checkout flows. No Git-only phone
  requirement, active CAPI dispatch, implicit consent or test-checkout endpoint.
- Original metrics, webhook, manual enrollment, welcome, recovery, authorization,
  pricing, course content and frontend tree replace overlapping Git variants.
- Original metadata fields are reproduced in the `/magia-i` nested layout,
  including authors, keywords, creator, publisher, Open Graph and Twitter.
  Canonical and Open Graph URLs point to `/magia-i`.
- Course links, JSON-LD identifiers and email course invitations use `/magia-i`.
  Private welcome, payment and API URLs retain their original public paths.
- Original 14 SQL migrations are copied without execution. Additive Git migration
  `015_payment_phone.sql` remains versioned, also without execution.

## Compatibility boundaries

Imports, environment names and asset paths use the existing isolated namespace.
Manrope, source styles scoped to `.almas-magia`, and the original page component
tree remain. Layouts do not introduce nested `html` or `body` elements.
Current imported illustrations and brand resources are retained, not rewritten.
Unused source assets remain only in the untouched original directory.

`original-canonical-provenance.json` records canonical and normalized destination
SHA-256 values plus retained-resource hashes and archived Git-only files.
`almas-magia-provenance.json` remains the historical initial Git-import manifest,
not the canonical source authority.

The original hook remains operationally identical and the shared hook is not
modified. One test fixture needs an explicit TypeScript narrowing annotation;
its original assertions are retained. Two new email-route tests cover the
integration-only navigation change.

PostCSS dependency and override retain the original security floor `^8.5.33`.
The lockfile is regenerated without unrelated dependency-version upgrades.

## Verification

- Original module suite before extra navigation tests: 85 passing.
- Integrated suite after restoration: 129 passing.
- Final suite, lint and source typecheck results are reported to the parent.
- `tsconfig.canonical.json` checks all source while excluding stale `.next`
  route types. Default `tsc` can report removed Git-only route imports until
  the parent rebuilds Next's generated types.
- No browser, real email, payment, database or deployed behavior is claimed.

The import and finalization scripts document the allowlisted bulk-copy operation.
Do not rerun the raw import over reviewed adapters without reapplying and testing
the compatibility edits.
