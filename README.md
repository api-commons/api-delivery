# API Delivery

**A blueprint, tool inventory and lifecycle ruleset for delivering and governing government APIs: mandate a few open standards, turn them into generators and validators that run on the command line, publish everything to registers, and give the same tools to people and agents.**

This repository generalises the public work of the Dutch government developer portal **[developer.overheid.nl](https://developer.overheid.nl)**, as presented by **Dimitri van Hees** at apidays Paris on 3 December 2026 (*From Prompt to Production: A Compliant-by-Design Toolchain for Government APIs*, [deck](https://dvh.github.io/slideshows/20261203-fost/)). Their code is open at <https://github.com/developer-overheid-nl>.

## Who it is for

- Government agencies and standards bodies setting up an API program, in any country.
- Platform and governance teams who want compliance to be the easy path instead of a review board.
- Teams putting AI agents to work building APIs, who need deterministic tools in the loop.

## What is here

| File | What |
| --- | --- |
| [BLUEPRINT.md](BLUEPRINT.md) | Principles, the delivery lifecycle (mandate, design, generate, validate, code, document, register, discover, deprecate), the registers model, governance, agents, adoption phases and a checklist |
| [blueprint.json](blueprint.json) | The same blueprint in machine-readable form: stages, tools with URLs, registers, checklist |
| [TOOLS.md](TOOLS.md) | The 39 tools, registers, standards, rulesets, templates, generators and skills behind developer.overheid.nl, with owner, licence, status and lifecycle stage |
| [rulesets/](rulesets/) | A Spectral-format ruleset for the `x-deprecated` / `x-sunset` lifecycle extensions, with fixtures and a test harness (`npm test`) |

## Sibling: authorization

Delivery and governance is one half. The other is authorization: how clients are onboarded once and how calls between agencies are authorised. See **[api-commons/api-authorization](https://github.com/api-commons/api-authorization)** and its [Government API Authorization Blueprint](https://github.com/api-commons/api-authorization/blob/main/BLUEPRINT.md), generalised from Germany's FAAI. The two meet in the design rules, the API register record and the agents section of each blueprint.

## On OpenLint

The developer.overheid.nl validator, the DON Checker, is built on [OpenLint](https://openlint.org) (deck, slide 33; its rulesets depend on `@openlint/*` packages). The team's blog post of 4 November 2026, [*Het is zover: OpenLint vervangt Spectral*](https://github.com/developer-overheid-nl/don-site/blob/main/blog/2026/11/04-openlint-vervangt-spectral.md), says all developer.overheid.nl tooling moved from Spectral to OpenLint and that OpenLint was tested in July 2026 as a fork under API Commons. Disclosure: Kin Lane, who runs API Commons and API Evangelist, is involved with OpenLint. The rulesets here use the Spectral ruleset format so they run under both.

## Credits

Credit to **Dimitri van Hees** (Geonovum; former product owner of developer.overheid.nl), the **developer.overheid.nl team**, **[Geonovum](https://www.geonovum.nl)**, which runs developer.overheid.nl, and **[Logius](https://www.logius.nl)**, steward of the [NLGov REST API Design Rules](https://logius-standaarden.github.io/API-Design-Rules/). Also to Forum Standaardisatie, the Kennisplatform API's, the publiccode.yml community and the OpenLint community.

**API Commons generalises their public work. It does not speak for Dimitri van Hees, Geonovum, Logius, Forum Standaardisatie or the Dutch government.** Where the blueprint says the Dutch do something, it links the source; anything else is our suggestion or marked *unconfirmed*. Sources were read on 7 December 2026, mostly in Dutch. Read the originals before relying on a detail.

## License

Two licenses, by kind of thing:

- **Code and rulesets**, the rulesets, custom function, fixtures, test harness and packaging, are **[Apache-2.0](LICENSE)**.
- **Prose and documentation**, this README, BLUEPRINT.md, blueprint.json, TOOLS.md and rulesets/README.md, are **[CC BY-NC-SA 4.0](LICENSE-DOCS)** (Attribution-NonCommercial-ShareAlike).

The tools described in TOOLS.md belong to their owners under their own licences (mostly EUPL-1.2).

## Part of API Commons

A building block from **[API Commons](https://apicommons.org)**: open specifications, schemas and tools for the APIs you produce and consume. See the rest at **[apicommons.org](https://apicommons.org)**.
