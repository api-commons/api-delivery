# API lifecycle rulesets

Lint the lifecycle dates in an OpenAPI `info` object: `x-deprecated` and `x-sunset`, the two extensions the Dutch government API register reads.

## Field semantics (source)

From the developer.overheid.nl API register documentation, section *Versionering & lifecycle* ([toevoegen.md](https://github.com/developer-overheid-nl/don-register-site/blob/main/apps/api-register/src/pages/apis/toevoegen.md), read 7 Dec 2026, in Dutch):

| Extension | Meaning | Past date | Future date |
| --- | --- | --- | --- |
| `info.x-deprecated` | Date (`YYYY-mm-dd`) from which the API is no longer supported or developed, though it may still be used | status `deprecated` | still active, with a warning that support ends on that date |
| `info.x-sunset` | Date (`YYYY-mm-dd`) from which the API is taken offline | status `retired` | warning that the API is being phased out and unusable after that date |

The two can be used together or separately. APIs are never deleted from the register, only retired. With neither date the API is `active`.

**Assumptions** (where the source does not say):

- The register also shows a `sunset` status. We read it as "`x-sunset` is set and still in the future"; the docs describe the warning but not the status name for that case.
- `YYYY-mm-dd` is treated as an RFC 3339 `full-date` (`YYYY-MM-DD`), validated by pattern (month 01-12, day 01-31; impossible dates like 31 February are not caught).
- `x-sunset` earlier than `x-deprecated` is treated as an error. The docs' example puts sunset after deprecation, but do not state it as a rule.
- A deprecated API without `x-sunset` is a warning, not an error: the docs allow either extension alone. This is an API Commons recommendation.

## Files

| File | Rules | Functions |
| --- | --- | --- |
| [`api-lifecycle.yaml`](api-lifecycle.yaml) | `lifecycle-deprecated-date-format` (error), `lifecycle-sunset-date-format` (error), `lifecycle-deprecated-declares-sunset` (warn) | built-in only (`schema`); runs under OpenLint and Spectral |
| [`api-lifecycle-strict.yaml`](api-lifecycle-strict.yaml) | the above, plus `lifecycle-sunset-not-before-deprecated` (error) and `lifecycle-sunset-in-past` (info) | one custom function, [`functions/lifecycleDates.js`](functions/lifecycleDates.js) |

Why two files: built-in functions cannot compare one field with another, or a field with today's date. Those two checks need a few lines of JavaScript, so they live in the strict file and the base file stays portable to any Spectral-format linter.

`lifecycle-sunset-in-past` depends on the day you run it. The good fixtures use dates in 2030-2031; update them before then.

## Run

```bash
npm install
npx openlint lint openapi.yaml -r rulesets/api-lifecycle.yaml
npx openlint lint openapi.yaml -r rulesets/api-lifecycle-strict.yaml
npm test
```

`npm test` lints every fixture in [`../fixtures`](../fixtures) against both rulesets and asserts the exact set of rules that fire: each bad fixture fires its rule and nothing else, the good fixtures are silent, and `control-outside-info.yaml` (invalid values placed outside `info`) is a negative control that must stay silent.

Mirror the dates at runtime with the `Deprecation` ([RFC 9745](https://www.rfc-editor.org/rfc/rfc9745)) and `Sunset` ([RFC 8594](https://www.rfc-editor.org/rfc/rfc8594)) response headers (suggestion).
