# Licensing

The agent packages in this repository are dual-licensed: under the GNU Affero
General Public License v3.0 only (AGPL-3.0-only, see [`LICENSE`](LICENSE)), or
under a commercial license from the copyright holder.

Copyright (C) 2026-2027 Yu Zheng (AutoByteus) <!-- privacy-check: allow -->

This covers every agent, agent team, agent org and skill here, with their
templates, scripts and images, and the repository's own files. The exceptions
are listed under [Third-party material](#third-party-material).

> This page is a summary, not legal advice. The license texts govern.

## What AGPL-3.0 means for agent packages

- **Use and change:** you may use the packages and change them, also at work
  and for paid work, and also in other software that can load them.
- **Private use:** using them yourself or inside your company, changed or not,
  does not require you to publish anything.
- **Passing them on:** if you give others a package or a changed version, for
  example in your own repository, plugin or product, keep the copyright notice,
  say what you changed, and license it under AGPL-3.0 with its source.
- **Running them for others:** if other people use your changed version over a
  network, for example in a hosted service, offer them its source under
  AGPL-3.0.

## What agents make for you

What an agent writes or makes for you is not covered by this license merely
because you used one of these packages to make it.

Some packages contain templates, starter files and scripts that an agent copies
into its result, such as a document template or a starter project. As an
additional permission under AGPL-3.0 section 7, you may use, change and pass on
those copies, as part of a result an agent made for you, under terms of your
choice. This permission does not cover copies of the agents, teams, orgs and
skills themselves, and it does not change the license of third-party material.

## Commercial license

To use the packages in a closed-source product or service without the AGPL-3.0
obligations, you can get a commercial license from the copyright holder.
Contact: **ryan.zheng.work@gmail.com** <!-- privacy-check: allow -->

## Third-party material

These parts are not ours to license, or carry a license of their own. They keep
it:

| Material | Where | License |
| --- | --- | --- |
| Lucide icons, partly derived from Feather | `assets/icons.js` in the [deck template](agent-teams/research-to-deck-team/agents/deck-designer/skills/web-deck-design/templates/deck) | ISC and MIT ([text](agent-teams/research-to-deck-team/agents/deck-designer/skills/web-deck-design/templates/deck/assets/LUCIDE-LICENSE.txt)) |
| Source Sans 3 and Source Serif 4 fonts, Copyright 2010-2024 Adobe | `app/fonts/` in the [chemistry library app](agents/chemistry-teaching-assistant/skills/chemistry-library-app), and embedded in its `dist/runtime/` | SIL Open Font License 1.1 ([notice](agents/chemistry-teaching-assistant/skills/chemistry-library-app/app/fonts/LIZENZ.txt)) |
| Vue, PptxGenJS, html-to-image, JSZip, js-yaml, marked and the libraries they include | built into `dist/` of the chemistry library app | MIT, and for the included libraries the license named in [`package-lock.json`](agents/chemistry-teaching-assistant/skills/chemistry-library-app/app/package-lock.json) |
| GHS hazard pictograms (UNECE), from Wikimedia Commons | `app/src/folien/ghs.js` in the chemistry library app, and built into its `dist/` | Public domain |
| Example pictures `pulver.png` and `wasser.png` | `beispiel/inhalt/medien/` in the chemistry library app | CC0 ([list](agents/chemistry-teaching-assistant/skills/chemistry-library-app/beispiel/inhalt/medien/quellen.yaml)) |

Packages that a template installs when you use it, and shared skills from other
repositories, come under their own licenses.
