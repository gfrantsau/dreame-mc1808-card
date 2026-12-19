# Dreame MC1808 Card

[![hacs_badge](https://img.shields.io/badge/HACS-Custom-41BDF5.svg)](https://github.com/hacs/integration)

Custom Lovelace card for Home Assistant to control the **Dreame MC1808** robot vacuum
(integration: «Dreame MC1808 Local»).

## Features / Возможности

- Automatic discovery of the Dreame MC1808 vacuum and its related entities
- 4 tabs: Cleaning / Care / Settings / Control (Уборка / Уход / Настройки / Управление)
- Interactive SVG room map with robot position auto-calibration
- Room selection and cleaning zone drawing
- RU / EN localization
- Native Home Assistant visual configuration editor (ha-form)

## Installation (HACS)

1. Open **HACS → Frontend → ⋮ → Custom repositories**
2. Add this repository URL, category: **Frontend**
3. Search for **Dreame MC1808 Card** and press **Install**
4. Reload the browser / clear the Lovelace cache

### Manual installation

Download `dreame-mc1808-card.js` and place it into
`config/www/`, then add to your Lovelace resources:

```yaml
url: /local/dreame-mc1808-card.js
type: module
```

## Configuration

The card can discover the Dreame MC1808 automatically. An explicit vacuum entity may
also be provided.

Minimal:

```yaml
type: custom:dreame-mc1808-card
```

Explicit entity and options:

```yaml
type: custom:dreame-mc1808-card
entity: vacuum.dreame_mc1808
name: Dreame MC1808
language: en
default_tab: clean
show_manual: true
map_height: 240
```

Supported card options are `entity`, `name`, `language`, `default_tab`,
`show_manual`, `map_height`, and the advanced `entities` overrides.

Card type: `custom:dreame-mc1808-card`

## Tests

The repository uses Node.js built-in `node:test` with no third-party test
dependencies. Run locally with:

```bash
npm test
```

The GitHub Actions test workflow also runs `node --check dreame-mc1808-card.js`
and the full test suite on pushes and pull requests.

## Updating

HACS will show new versions automatically when a GitHub **release** is created
in this repository. Bump the patch version in `dreame-mc1808-card.js` and create
a release with the tag equal to the version (e.g. `v3.1.15`).
