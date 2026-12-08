# A blueprint for delivering and governing government APIs

**How any government agency can make compliant APIs the easy path: mandate a few open standards, encode them as generators and validators that run on the command line, publish everything to registers, and hand the same tools to humans and agents.**

This blueprint generalises the public work of the Dutch government developer portal **[developer.overheid.nl](https://developer.overheid.nl)**, run by **[Geonovum](https://www.geonovum.nl)**, as presented by **Dimitri van Hees** at apidays Paris (FOST) on 3 December 2026 ([deck](https://dvh.github.io/slideshows/20261203-fost/)). Their code is open at <https://github.com/developer-overheid-nl>.

> **This is not an official Dutch government document.** It reads developer.overheid.nl's published talk, repositories and blog and restates them in jurisdiction-neutral form. Where it says "the Dutch do X", it links the source; anything else is an API Commons suggestion or marked *unconfirmed*. Source state as read 7 Dec 2026. Detail and evidence: [TOOLS.md](TOOLS.md). Executable lifecycle rules: [rulesets/](rulesets/). Machine-readable form: [blueprint.json](blueprint.json).

---

## 1. Why

- **Review boards do not scale; pipelines do.** A style guide in a PDF is checked by whoever remembers it. A ruleset in CI is checked on every commit.
- **Agents produce more, faster, and are confidently wrong.** "The risk that agents mess it up and that you make much more within less time is higher. So validators are very important" (talk, 14:42). The model interprets intent; deterministic tools decide what is correct.
- **Repetition is waste.** Generators remove the parts nobody should design twice: version headers, error responses, licence files. Fewer tokens, less hallucination, same output every time.
- **Lower the bar and raise the floor.** Dimitri had a compliant first API running within an hour with the tooling, after ten years in APIs without having designed one from scratch (27:11).
- **Reuse needs findability.** An API, schema or repository nobody can find gets rebuilt. Registers fed by machine-readable files make reuse the default.

## 2. Principles

1. **Mandatory open standards.** A short, official, comply-or-explain list: OpenAPI for every HTTP API, a national API design ruleset, publiccode.yml for code, accessibility. The Dutch list is kept by [Forum Standaardisatie](https://www.forumstandaardisatie.nl/open-standaarden); OAS 3.1 becomes "Pas toe of leg uit" on 1 Jan 2027.
2. **Pick one answer and move on.** For contested choices (versioning) choose one, mandate it, change it later if wrong. Uniformity makes the later change cheaper.
3. **Open source by default.** Code paid for with public money is published unless there is a stated reason. publiccode.yml lets a team publish a proof of concept while saying "not for production".
4. **Everything machine-readable.** No register entry without the artifact: no OpenAPI, no API register entry; no publiccode.yml, no OSS register entry.
5. **Tools in the loop, for humans and agents.** Generators for the repetitive work, validators for the truth question, both with a CLI, exit codes and structured output. Every step works without an agent.
6. **Rules are executable.** Each testable design rule exists as a lint rule with an id that matches the published standard.
7. **Publish to registers.** Registration is the last step of delivery, not a separate chore.
8. **Build once, let others fork.** Knowledge base, register front ends and tools are reusable components.

## 3. The lifecycle

| Stage | What happens | Dutch tool | Generic alternatives |
| --- | --- | --- | --- |
| **0. Mandate** | Standards list and design rules exist and are versioned | Forum Standaardisatie list; [NLGov ADR](https://logius-standaarden.github.io/API-Design-Rules/) (Logius) | Your national standards body; adopt or adapt ADR, Zalando, Google AIP, UK API standards |
| **1. Design** | Human and/or agent load the API skill, write a minimal input file, reuse schemas from the schema register | [skills-marketplace](https://github.com/developer-overheid-nl/skills-marketplace); input syntax in [oas-generator](https://github.com/developer-overheid-nl/oas-generator); [Schema register](https://schemas.developer.overheid.nl) | Agent skills / AGENTS.md; TypeSpec; a JSON Schema registry |
| **2. Generate contract** | Input → OAS 3.1 boilerplate with shared components (version header, problem details) by `$ref` | [OAS Generator](https://developer-overheid-nl.github.io/oas-generator/) | TypeSpec emitters, Smithy, templated OAS skeletons, shared `common.yaml` |
| **3. Validate** | Contract linted against the design rules; non-zero exit sends the agent or pipeline back | [DON Checker](https://github.com/developer-overheid-nl/don-checker) + [adr-rulesets](https://github.com/developer-overheid-nl/adr-rulesets) on [OpenLint](https://openlint.org) | OpenLint/Spectral rulesets, Redocly CLI, Vacuum |
| **4. Generate code** | Server stubs that already honour the rules; team writes business logic | [codegen-templates](https://github.com/developer-overheid-nl/codegen-templates) on [OpenAPI Generator](https://github.com/OpenAPITools/openapi-generator) | OpenAPI Generator custom templates, oapi-codegen, Kiota |
| **5. Document / open source** | README, LICENSE, SECURITY, CONTRIBUTING, CODE_OF_CONDUCT, CHANGELOG, publiccode.yml generated and validated | [Repo Docs Generator](https://github.com/developer-overheid-nl/repo-docs-generator); DON Checker `--standard publiccode` | repository templates, REUSE, publiccode.yml editor, ORT |
| **6. Publish / register** | OAS location → API register; repo → OSS register; schemas → schema register; skills → skills register | [API register](https://apis.developer.overheid.nl), [OSS register](https://oss.developer.overheid.nl), [don-crawler](https://github.com/developer-overheid-nl/don-crawler) | APIs.json index, Backstage catalog, data.gov-style catalogue, EU OSS catalogue |
| **7. Discover** | Docs as HTML, markdown and llms.txt; registers searchable by people and agents | [developer.overheid.nl](https://developer.overheid.nl) (Docusaurus), [llms.txt](https://developer.overheid.nl/llms.txt), [register-site-template](https://github.com/developer-overheid-nl/register-site-template) | Any static docs site with markdown twins; APIs.io |
| **8. Operate / deprecate** | Lifecycle dates in the contract drive register status; APIs are retired, not deleted | `info.x-deprecated`, `info.x-sunset` → active / deprecated / sunset / retired ([docs](https://github.com/developer-overheid-nl/don-register-site/blob/main/apps/api-register/src/pages/apis/toevoegen.md)) | `Deprecation` (RFC 9745) and `Sunset` (RFC 8594) headers; `deprecated: true` on operations |

## 4. The registers model

Each register is fed by an artifact that lives with the thing it describes, and accepts nothing without it.

| Register | Source artifact | Minimum record (API Commons suggestion, informed by the Dutch registers) |
| --- | --- | --- |
| **API** | OpenAPI document at a stable URL (ADR: publish at `/openapi.json`) | owning organisation; OAS URL; title, description, version; OAS version; servers/environments; security schemes; contact; lifecycle status + deprecation/sunset dates; ruleset results (which rules, which version, pass/fail); link to source repo |
| **Schema** | JSON Schema file with `$id` | `$id` URL; title and description (different); examples that validate; owner; version; dependencies (`$ref`s); bundled form; health score from schema design rules; semantic link (e.g. `x-jsonld-type`); sensitivity flag |
| **Open source** | `publiccode.yml` in repo root | name; url; licence (SPDX); developmentStatus; softwareType; maintenance type and contacts; standards it implements; publisher; vitality |
| **Skills** | Skill/plugin manifest in a repo | name; description; what tools/CLIs it calls; standards it encodes (with versions); owner; status (concept/stable); supported agents; licence |

Rules for all registers: write access for verified public bodies only (the Dutch use trusted API clients); read is open; each register has its own API and the front end is a reusable component; nothing is deleted, only retired.

## 5. Governance

- **Mandatory standards list** with comply-or-explain status, effective dates, and a steward with formal structure and funding. (The Dutch OAS 3.1 decision noted that the Kennisplatform API's lacks both.)
- **Design rules as executable rulesets**, versioned alongside the standard (ADR 2.0/2.1/2.2/draft each exist as a ruleset). Rule ids match the published rule ids. Non-technical rules are documented as such.
- **One validator, many rulesets.** Same CLI for ADR, publiccode.yml, and future schema rules: "Swap the ruleset, and it works for anything with rules" (slide 40).
- **Lifecycle status extension** in the contract until a standard field exists; mirror it to `Deprecation`/`Sunset` headers at runtime (suggestion). Lint the dates in CI: [rulesets/api-lifecycle.yaml](rulesets/api-lifecycle.yaml).
- **CI checks**: lint the OAS, validate publiccode.yml, check licences (ORT), and fail the build on errors. Same commands the agent runs.
- **Shared components by reference** (`common.yaml`) so compliance is inherited, not re-typed.
- **An RFC process** for changes that touch more than one repo ([DON rfcs](https://github.com/developer-overheid-nl/rfcs)).
- **Supply chain**: pin and maintain the linter itself. The Dutch moved from Spectral to OpenLint after a 2026 dependency compromise and slow upstream maintenance ([DON blog](https://github.com/developer-overheid-nl/don-site/blob/main/blog/2026/11/04-openlint-vervangt-spectral.md)). The same post says OpenLint was tested in July 2026 as a fork under API Commons. Disclosure: Kin Lane, who runs API Commons, is involved with OpenLint. The talk claimed OpenLint is in use across Dutch government "where we can and that we know of"; only the developer.overheid.nl tooling is documented.

## 6. Agents

- **Skills register / marketplace.** Skills written in plain language that tell the agent which standards apply and which CLI to run. They teach humans too. The Dutch rely on skills rather than MCP (talk, 05:32).
- **CLI first.** Every browser tool also runs as `npx …` with exit codes; agents "call a tool, read the output, decide" (slide 28).
- **llms.txt and markdown twins** for every docs page, plus an "open in chatbot" widget.
- **MCP** is optional: wrap the register APIs and the validator if your agents need it (suggestion; no Dutch MCP server found).
- **The loop:** skill → input → generator → validator (iterate until exit 0) → code templates → repo docs → validator → register.

## 7. Adoption phases

| Phase | Do | Exit criteria |
| --- | --- | --- |
| **1. Mandate** | Put OpenAPI and a design-rules standard on the official list; publish the rules with ids | Standards listed with effective dates; rules published and versioned |
| **2. Executable rules** | Ship rulesets and one validator (web + CLI) | Every testable rule has a lint rule; validator returns non-zero on error; used in at least one CI pipeline |
| **3. Registers** | Launch the API register (OAS required) and OSS register (publiccode.yml required) | First agencies registered via API; lifecycle status shown |
| **4. Generators** | OAS generator, code templates, repo docs generator | A new API can go from input file to compliant, registered service using only published tools |
| **5. Agents** | Skills marketplace, llms.txt, markdown twins | An agent following the skill produces a contract that passes the validator without human fixes to rule violations |
| **6. Schemas** | Schema design rules + schema register with health score | Shared schemas referenced by `$ref` from registered APIs |
| **7. Measure** | Adoption and time-to-first-compliant-API metrics | Published numbers (the Dutch do not have these yet) |

## 8. Checklist

- [ ] OpenAPI (3.1) is mandatory for every HTTP API, on an official list with a date
- [ ] National API design rules published with stable rule ids and versions
- [ ] Rules available as an OpenLint/Spectral-format ruleset, one per version
- [ ] One validator with web UI and CLI; non-zero exit on error; structured output
- [ ] Shared OpenAPI components (version header, error responses) published at a stable URL
- [ ] Minimal input format + OAS generator (web and CLI)
- [ ] Server code templates that honour the rules, in the languages agencies use
- [ ] Repo docs generator producing licence, security, contributing files and publiccode.yml
- [ ] publiccode.yml validated in CI
- [ ] API register that requires an OAS URL and shows lifecycle status
- [ ] Lifecycle dates in the contract (`x-deprecated`/`x-sunset` or standard equivalent) and runtime headers
- [ ] OSS register fed by a publiccode.yml crawler
- [ ] Schema register with design rules and a health score
- [ ] Skills published in a register/marketplace, each pointing at the CLIs
- [ ] Docs site with markdown twins and llms.txt
- [ ] Write access to registers limited to verified public bodies; reads open
- [ ] Everything open source under an OSI/EUPL licence with a LICENSE file in every repo
- [ ] Linter dependency maintained and pinned
- [ ] Adoption metrics defined and published

## 9. What the Dutch have not solved

- **Adoption and mandate to use the tools.** No ministry can tell every agency to use them; "not invented here" is strong (Q&A, 24:01).
- **Metrics.** No numbers on time saved or adoption yet.
- **Steward funding.** The Kennisplatform API's was not given "excellent stewardship" for OAS 3.1 because it lacks formal structure and structural funding ([Forum](https://www.forumstandaardisatie.nl/open-standaarden/openapi-specification)).
- **Lifecycle in OpenAPI** is still a custom extension.
- **Schema design rules** are a working group, not a standard; the schema register is beta with a handful of schemas.
- **Skills register** was not public at the time of writing (*unconfirmed* launch).
- **publiccode.yml** is not yet on the mandatory list.
- **Non-technical design rules** cannot be validated automatically.
- **Licence hygiene**: a few DON repos (codegen-templates, don-tools) have no LICENSE file.
- **Too many code flavours**: six language templates to maintain.

## 10. How this pairs with the authorization blueprint

This blueprint covers **delivery and governance**: how an API is designed, checked, built, documented, registered and retired. The [Government API Authorization Blueprint](https://github.com/api-commons/api-authorization/blob/master/BLUEPRINT.md) (generalised from Germany's FAAI) covers **authorization**: how clients are onboarded once and how calls across agencies are authorised. They meet at three points:

1. The **design rules** should include the authorization profile's rules (security schemes, scopes), and the same validator should run both rulesets.
2. The **API register** record should carry the security metadata the authorization blueprint requires, so clients can discover how to onboard.
3. **Agents** need both: skills that produce compliant contracts, and an authorization model that treats them as confidential clients.

## 11. Credits and sources

Credit to **Dimitri van Hees** (Geonovum; former product owner of developer.overheid.nl), the **developer.overheid.nl team** and **Geonovum**, **Logius** (steward of the NLGov API Design Rules and many standards), **Forum Standaardisatie**, the **Kennisplatform API's**, the publiccode.yml community and the **European Commission**, and the OpenLint community. Blog co-author named in the OpenLint post: Joost Farla.

Sources: [deck](https://dvh.github.io/slideshows/20261203-fost/); [developer-overheid-nl on GitHub](https://github.com/developer-overheid-nl); [developer.overheid.nl](https://developer.overheid.nl); [Forum Standaardisatie: OpenAPI Specification](https://www.forumstandaardisatie.nl/open-standaarden/openapi-specification), [REST-API Design Rules](https://www.forumstandaardisatie.nl/open-standaarden/rest-api-design-rules); [Logius ADR](https://logius-standaarden.github.io/API-Design-Rules/); [publiccode.yml](https://yml.publiccode.tools); [OpenLint](https://openlint.org).

*This blueprint generalises their public work. It does not speak for Geonovum, Logius, Forum Standaardisatie or the Dutch government. Read the originals, mostly in Dutch, before relying on a detail.*
