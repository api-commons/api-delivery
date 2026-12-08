# Tool inventory

The 39 tools, registers, standards, rulesets, templates, generators and skills that make up the developer.overheid.nl delivery and governance toolchain, by lifecycle stage. Companion to [BLUEPRINT.md](BLUEPRINT.md). Talk timestamps (mm:ss) refer to the recording of Dimitri van Hees at apidays Paris, 3 December 2026; the [deck](https://dvh.github.io/slideshows/20261203-fost/) is public.

Everything named in the talk or deck, plus the directly adjacent pieces found in the [developer-overheid-nl](https://github.com/developer-overheid-nl) GitHub org (39 repos, read 7 Dec 2026). Licence is from the repo's LICENSE file; "EUPL-1.2" means the European Union Public Licence 1.2. **Unconfirmed** marks anything we could not source.

Owner: developer.overheid.nl (DON) is run by Geonovum (register write-access requests go to `developer.overheid@geonovum.nl`; `don-site` LICENSE reads "Copyright © Geonovum"). The ADR standard is maintained by Logius. Forum Standaardisatie keeps the mandatory list.

Reusable outside NL: **Yes** = generic tool, swap in your own rules/content; **Pattern** = Dutch-specific content but the shape transfers; **No** = Dutch-only.

## Summary by stage

| Stage | Count | Items |
| --- | --- | --- |
| 0. Standards and mandate | 6 | Pas toe of leg uit list, OAS 3.0/3.1, ADR, publiccode.yml, WCAG, Schema Design Rules (WIP) |
| 1. Design | 4 | API skill / skills, input.yaml syntax, Schema register (reuse), static.developer.overheid.nl components |
| 2. Validate | 5 | DON Checker, adr-rulesets, Geonovum standards-checker, OpenLint, Logius ADR linter |
| 3. Generate | 4 | OAS Generator, codegen-templates, OpenAPI Generator, don-tools / don-tools-api |
| 4. Document / open source | 4 | Repo Docs Generator, repository-template, ORT (OSS Review Toolkit) config/runner, SBOM skill |
| 5. Publish / register | 5 | API register, OSS register, Schema register, Skills register, don-crawler |
| 6. Discover | 5 | Knowledge base (don-site), llms.txt + markdown, AI widget, register-site-template / don-register-site, European OSS catalogue link |
| 7. Operate / deprecate | 2 | x-deprecated / x-sunset lifecycle extension, monitoring-triage skill |
| Agents (cross-cutting) | 3 | skills-marketplace, skills-developer-overheid-nl, skills-standaarden (+ geo, internet plugins) |
| Process | 1 | RFCs repo |
| **Total** | **39** | |

## 0. Standards and mandate

| Name | What it does | Owner | URL | Licence | Status | Reusable |
| --- | --- | --- | --- | --- | --- | --- |
| "Pas toe of leg uit" list (comply or explain) | Mandatory open standards list for Dutch government | Forum Standaardisatie / OBDO | <https://www.forumstandaardisatie.nl/open-standaarden> | n/a | Live | Pattern |
| OpenAPI Specification 3.0 / 3.1 | Every government REST API must have an OAS document. 3.1 status "Pas toe of leg uit" from **1 Jan 2027** (OBDO decision 29 Sep 2026; the Kennisplatform API's was *not* given "excellent stewardship" because it lacks formal structure and funding) | OAI; listed by Forum | <https://www.forumstandaardisatie.nl/open-standaarden/openapi-specification> | Apache-2.0 (spec) | 3.0 mandatory ~8 yrs; 3.1 from 2027-01-01 | Yes |
| NLGov REST API Design Rules (ADR) | Concrete, testable rules for government HTTP APIs (`/core/uri-version`, `/core/version-header`, problem details, publish `/openapi.json`, …); versions 2.0, 2.1, 2.2 | Logius (standard); Kennisplatform API's | Spec <https://logius-standaarden.github.io/API-Design-Rules/>; repo <https://github.com/Logius-standaarden/API-Design-Rules>; listing <https://www.forumstandaardisatie.nl/open-standaarden/rest-api-design-rules> | per repo LICENSE (not checked) | Mandatory ("Verplicht") | Pattern |
| publiccode.yml | Machine-readable metadata for public sector software (licence, status, maintenance, standards). "OAS for open source repositories" | European Commission funds maintenance; started in NL, evolved by Italy | <https://yml.publiccode.tools>, <https://github.com/publiccodeyml/publiccode.yml> | CC0/various (not checked) | v0.7 used in deck; candidate for the mandatory list (talk, 19:30; no Forum page found) | Yes |
| WCAG | Accessibility; mandatory in NL; knowledge base is WCAG-compliant | W3C | <https://www.w3.org/WAI/standards-guidelines/wcag/> | W3C | Mandatory | Yes |
| Schema Design Rules | Rules for JSON Schemas: title + description required and different, examples validate, naming, versioning, `x-jsonld-type`, `x-unit`, maybe sensitivity | Kennisplatform API's working group | [Schema register blog](https://github.com/developer-overheid-nl/don-site/blob/main/blog/2026/11/26-het-nieuwe-schema-register.md) | n/a | Work in progress | Pattern |

## 1. Design

| Name | What it does | Owner | URL | Licence | Status | Reusable |
| --- | --- | --- | --- | --- | --- | --- |
| API skill (`don-apis`, ADR skills) | Tells an agent a government API must follow ADR, use the generator, checker and templates | DON / Logius content | [skills-developer-overheid-nl](https://github.com/developer-overheid-nl/skills-developer-overheid-nl), [skills-standaarden](https://github.com/developer-overheid-nl/skills-standaarden) | EUPL-1.2 / unconfirmed | Concept | Pattern |
| input.yaml / input.json syntax | Minimal API description (resources, filters, `$ref` to register schemas) that the generator turns into OAS; itself schema-validated | DON | [schema.json](https://github.com/developer-overheid-nl/oas-generator/blob/main/src/specs/gen/schema.json), [example.json](https://github.com/developer-overheid-nl/oas-generator/blob/main/src/specs/gen/example.json) | EUPL-1.2 | Live | Yes |
| Schema register (reuse) | Search for an existing government schema before inventing one | DON | <https://schemas.developer.overheid.nl> | see §5 | Beta | Yes |
| static.developer.overheid.nl | Hosts ADR common components (`adr/2.2/common.yaml`: `API-Version` header, problem responses) and schema files | DON | <https://static.developer.overheid.nl>, [don-static](https://github.com/developer-overheid-nl/don-static) | EUPL-1.2 | Live | Pattern |

## 2. Validate

| Name | What it does | Owner | URL | Licence | Status | Reusable |
| --- | --- | --- | --- | --- | --- | --- |
| DON Checker | CLI + web validator. `validate --standard adr` (default ADR 2.2.0, pin with `--version`) and `--standard publiccode --version 0.7`; non-zero exit on errors | DON | [repo](https://github.com/developer-overheid-nl/don-checker), [npm @developer-overheid-nl/don-checker](https://www.npmjs.com/package/@developer-overheid-nl/don-checker) (v1.5.0), [web](https://developer-overheid-nl.github.io/don-checker/) | EUPL-1.2 | Live; replaces archived [oas-checker](https://github.com/developer-overheid-nl/oas-checker) and [publiccode-checker](https://github.com/developer-overheid-nl/publiccode-checker) | Yes (swap ruleset) |
| adr-rulesets | ADR 2.0 / 2.1 / 2.2 / draft as OpenLint rulesets (`nlgov:*` rules) | DON | [repo](https://github.com/developer-overheid-nl/adr-rulesets), npm `@developer-overheid-nl/adr-rulesets` 0.2.1 | EUPL-1.2 | Live | Pattern |
| Geonovum standards-checker | Engine under DON Checker: OpenLint-based validation, React UI, CLI toolkit | Geonovum | [repo](https://github.com/Geonovum/standards-checker), npm `@geonovum/standards-checker` | EUPL-1.2 | Live | Yes |
| OpenLint | Maintained successor to Spectral; same ruleset format. DON depends on `@openlint/openlint-core`, `-functions`, `-formats`, `-rulesets`, `ruleset-spectral-oas` | OpenLint community (DON participates; home at Open Source Europe per DON blog) | <https://openlint.org>, <https://github.com/openlint/openlint> | not checked | v1.0 on npm; **all DON tooling switched ~4 Nov 2026** ([blog](https://github.com/developer-overheid-nl/don-site/blob/main/blog/2026/11/04-openlint-vervangt-spectral.md)) | Yes |
| Logius ADR linter | Linter + test cases inside the ADR standard repo | Logius | [API-Design-Rules/linter](https://github.com/Logius-standaarden/API-Design-Rules/tree/main/linter) | not checked | Exists; relation to adr-rulesets **unconfirmed** | Pattern |

## 3. Generate

| Name | What it does | Owner | URL | Licence | Status | Reusable |
| --- | --- | --- | --- | --- | --- | --- |
| OAS Generator | input.yaml → ADR-compliant OAS 3.1 boilerplate; CLI exit 1 on invalid input, 2 on usage/IO | DON | [repo](https://github.com/developer-overheid-nl/oas-generator), [web](https://developer-overheid-nl.github.io/oas-generator/), `npx github:developer-overheid-nl/oas-generator` | EUPL-1.2 | Live | Yes |
| codegen-templates | OpenAPI Generator templates producing ADR-compliant servers: nodejs-express-server, nestjs-fastify, go-gin, java-spring-boot, rust-axum, python-fastapi; request validation, problem details, mock mode | DON | [repo](https://github.com/developer-overheid-nl/codegen-templates) | **no LICENSE file found** | Live | Yes |
| OpenAPI Generator | Upstream code generator the templates plug into | OpenAPITools | <https://github.com/OpenAPITools/openapi-generator> | Apache-2.0 | Live | Yes |
| don-tools / don-tools-api | Shared logic + HTTP API: validate, convert 3.0↔3.1, bundle, generate OAS, OAS→Postman, Arazzo→Markdown/Mermaid, Keycloak client creation | DON | [don-tools](https://github.com/developer-overheid-nl/don-tools) (no LICENSE found), [don-tools-api](https://github.com/developer-overheid-nl/don-tools-api) (EUPL-1.2) | mixed | Live | Yes |

## 4. Document / open source

| Name | What it does | Owner | URL | Licence | Status | Reusable |
| --- | --- | --- | --- | --- | --- | --- |
| Repo Docs Generator ("2000") | Web UI, CLI and agent skill from one template set: README, LICENSE, SECURITY, CODE_OF_CONDUCT, CONTRIBUTING, CHANGELOG, publiccode.yml; reads existing repos | DON | [repo](https://github.com/developer-overheid-nl/repo-docs-generator), [web](https://developer-overheid-nl.github.io/repo-docs-generator/) | EUPL-1.2 | Live | Yes |
| repository-template | Templates for files a healthy project should have | DON | [repo](https://github.com/developer-overheid-nl/repository-template) | not checked | Live | Yes |
| ORT config / runner | OSS Review Toolkit licence-compliance policy and runner | DON | [ort-config](https://github.com/developer-overheid-nl/ort-config), [ort-runner](https://github.com/developer-overheid-nl/ort-runner) | not checked | Not in talk | Yes |
| SBOM skill | Skill to produce CycloneDX / SPDX SBOMs | DON | [skills-sbom](https://github.com/developer-overheid-nl/skills-sbom) | not checked | Not in talk | Yes |

## 5. Publish / register

| Name | What it does | Owner | URL | Licence | Status | Reusable |
| --- | --- | --- | --- | --- | --- | --- |
| API register | All government APIs; entry requires an OAS URL; filter by OAS version and security; lifecycle status. Write via API for trusted (semi-)government clients only | DON | <https://apis.developer.overheid.nl>, [don-api-register](https://github.com/developer-overheid-nl/don-api-register) (Go) | EUPL-1.2 | Live (API v1, needs key) | Yes |
| OSS register | Government open source projects from publiccode.yml | DON | <https://oss.developer.overheid.nl>, [don-oss-register](https://github.com/developer-overheid-nl/don-oss-register) | EUPL-1.2 | Live | Yes |
| Schema register | Reusable government JSON Schemas with health score, dependencies, bundled version; 7 schemas at launch | DON + Schema Design Rules WG | <https://schemas.developer.overheid.nl>, [don-schema-register](https://github.com/developer-overheid-nl/don-schema-register); sources in [don-static/assets/schemas](https://github.com/developer-overheid-nl/don-static/tree/main/assets/schemas) | EUPL-1.2 | Beta, live ~26 Nov 2026 | Yes |
| Skills register | Register of government agent skills | DON | [don-skills-register](https://github.com/developer-overheid-nl/don-skills-register) (empty) | — | **Unconfirmed**: on test 3 Dec, promised "next week"; no public URL found | Pattern |
| don-crawler | Crawls publishers' repos for publiccode.yml to fill the OSS register (fork of Developers Italia publiccode-crawler) | DON | [repo](https://github.com/developer-overheid-nl/don-crawler) | EUPL-1.2 | Live | Yes |

## 6. Discover

| Name | What it does | Owner | URL | Licence | Status | Reusable |
| --- | --- | --- | --- | --- | --- | --- |
| Knowledge base (Kennisbank) | Docusaurus site: guidelines, standards, tutorials (incl. the 5-step "bouw een API" tutorial), blog; forkable | DON / Geonovum | <https://developer.overheid.nl>, [don-site](https://github.com/developer-overheid-nl/don-site) | LICENSE.md "Copyright © Geonovum" + LICENSES/ dir (REUSE); exact terms **unconfirmed** | Live | Yes (fork) |
| llms.txt + markdown pages | `/llms.txt`; append `.md` to any article for the markdown source | DON | <https://developer.overheid.nl/llms.txt> | — | Live (verified) | Yes |
| AI widget | "Open in chatbot" button on pages | DON | in don-site | — | Live (deck slide 5) | Yes |
| Register site template / don-register-site | Astro front end shared by API and OSS registers; template for other orgs | DON | [register-site-template](https://github.com/developer-overheid-nl/register-site-template) (EUPL-1.2), [don-register-site](https://github.com/developer-overheid-nl/don-register-site) | EUPL-1.2 | Live | Yes |
| European OSS catalogue link | OSS register connected to the EU catalogue | EC (Interoperable Europe) | <https://interoperable-europe.ec.europa.eu> | — | **Unconfirmed** (spoken claim, 20:00) | — |

## 7. Operate / deprecate

| Name | What it does | Owner | URL | Licence | Status | Reusable |
| --- | --- | --- | --- | --- | --- | --- |
| `x-deprecated` / `x-sunset` | Dates in OAS `info`; register derives active / deprecated / sunset / retired and warns ahead of future dates. APIs are never deleted, only retired. Lint them with this repo's [lifecycle ruleset](rulesets/) | DON | [register docs](https://github.com/developer-overheid-nl/don-register-site/blob/main/apps/api-register/src/pages/apis/toevoegen.md) | — | Live | Yes |
| Monitoring-triage skill | Skill + memory used locally and by a scheduled cloud agent to triage DON monitoring | DON | [skills-monitoring-triage](https://github.com/developer-overheid-nl/skills-monitoring-triage) | not checked | Not in talk | Pattern |

## Agents (cross-cutting)

| Name | What it does | Owner | URL | Licence | Status |
| --- | --- | --- | --- | --- | --- |
| skills-marketplace ("overheid-plugins") | Central catalogue of AI-assistant plugins for Dutch government (Claude Code, Codex, Cursor); 10 plugins listed incl. standaarden, developer-overheid, geo, internet, open-source-repo, NeRDS, NLDD design system | DON | [repo](https://github.com/developer-overheid-nl/skills-marketplace) | EUPL-1.2 | "CONCEPT" |
| skills-developer-overheid-nl | Knowledge-base skills: don-apis, don-leidraad, don-security, don-open-source, don-infra, don-data, don-front-end, don-programmeertalen | DON | [repo](https://github.com/developer-overheid-nl/skills-developer-overheid-nl) | EUPL-1.2 | Live |
| skills-standaarden / skills-geo / skills-internet | Plugins for Logius standards (88 repos, 9 domains), Geonovum geo standards, internet.nl standards | DON | [standaarden](https://github.com/developer-overheid-nl/skills-standaarden), [geo](https://github.com/developer-overheid-nl/skills-geo), [internet](https://github.com/developer-overheid-nl/skills-internet) | not checked | Concept |

MCP: Dimitri said they rely on skills rather than MCP (05:32). We found no DON MCP server.

## Process

| Name | What | URL |
| --- | --- | --- |
| RFCs | Proposals that touch more than one repo or are hard to reverse; RFC-0000 (draft) defines the process | <https://github.com/developer-overheid-nl/rfcs> |

## OpenLint: what can be sourced

1. Deck slide 33: DON Checker "Built on OpenLint, the successor of Spectral".
2. Code: `adr-rulesets`, `@geonovum/standards-checker` and `repo-docs-generator` depend on `@openlint/*` packages.
3. DON blog, 4 Nov 2026 (authors Dimitri van Hees, Joost Farla): all developer.overheid.nl tooling runs on OpenLint; DON involved since July in the ruleset-format specification and project direction; OpenLint was tested in July "as a fork under API Commons"; home at Open Source Europe; interest from Italy and Germany; existing ADR, OAS, publiccode.yml and JSON-FG rulesets work unchanged. Context: a 14 July 2026 supply-chain incident in `@asyncapi/specs`, a Spectral dependency.
Disclosure: Kin Lane (API Evangelist, which runs API Commons) is involved with OpenLint; the "fork under API Commons" in item 3 is that work.

4. Talk (15:33): "implemented OpenLint everywhere in the Dutch government ... at least where we can and that we know of" — spoken, not documented beyond DON.
