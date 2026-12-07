# Black Flag Character Background Generator v0.1.7-beta.1

**Compatibility and security-hardening beta for Foundry VTT 14.371**, based on the successfully tested v0.1.6 readable-preview release.

> **REQUIRES A USER-SUPPLIED GOOGLE GEMINI API KEY.** Set up a Gemini API project and key at https://aistudio.google.com/apikey. Model access, quotas, and any Google API fees are the user's responsibility. The module does not bundle a Gemini API key or free AI access.

## Changes since v0.1.6-beta.1

- Reviewed Foundry 14.371 breaking changes affecting document creation, Setting reassignment, player Macros and socket limits. The generator does not call the affected document/macro APIs.
- Added an early UTF-8 socket-payload limit (60,000 bytes) to player-to-GM requests. Large drafts now report a clear error before transmission; the GM independently validates size, authenticated requester and actor ownership.
- Added automated socket-size regression tests including multibyte character input.
- Updated GitHub Actions CI to Node 24.22.3, supported by Foundry 14.371.
- **Update-channel improvement:** The module's `manifest` URL now points at the maintained `main` branch, while `download` remains pinned to this GitHub release. This lets future versions become discoverable through normal Foundry updates.

No planned behavior changes to the Gemini API, character generator, preview, optional artwork analysis, or approved biography saves.

## Install / update

**Foundry Install Module → Manifest URL:**
```text
https://raw.githubusercontent.com/ghost00-Ricgames/black-flag-character-background-generator/main/module.json
```

**Manual ZIP:** [Download the full-folder installable ZIP](https://github.com/ghost00-Ricgames/black-flag-character-background-generator/releases/download/v0.1.7-beta.1/black-flag-character-background-generator.zip). Extract the enclosed `black-flag-character-background-generator/` folder into your Foundry `Data/modules/` directory after stopping Foundry. Keep a backup of the existing module folder.

**Important for existing users:** Old v0.1.6 installations may still use a version-specific manifest and not discover this beta automatically. Reinstall once from the `main` manifest URL above to use the ongoing update channel. Previous releases remain available for rollback.

## Supported environment

- Foundry VTT **14**, compatibility reviewed against **14.371** security release.
- Black Flag / Tales of the Valiant system **3.0.075+** (latest release checked: **3.0.079**).
- The `compatibility.verified` manifest field remains at **14** until an in-world v14.371 smoke test; automated Foundry API mocks are not a live application test.
- If you self-host Foundry 14.371 using Node.js, Foundry requires Node.js 24.22.3 or 26.13.1; native installs require its updated Electron app. [Official release notes](https://foundryvtt.com/releases/14.371).

**Privacy:** Your GM browser submits the questionnaire and optionally compressed custom portrait art to the configured Gemini API. The key remains client-local; do not share it in bug reports.

For installation, permissions and privacy details see the [README](https://github.com/ghost00-Ricgames/black-flag-character-background-generator/blob/v0.1.7-beta.1/README.md). Report problems with module version, Foundry build, Black Flag version, and redacted console output (never include an API key).
