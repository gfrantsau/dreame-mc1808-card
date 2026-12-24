# Dreame MC1808 Card

[![HACS](https://img.shields.io/badge/HACS-Custom-41BDF5.svg)](https://github.com/hacs/integration)
[![Latest release](https://img.shields.io/github/v/release/gfrantsau/dreame-mc1808-card?sort=semver)](https://github.com/gfrantsau/dreame-mc1808-card/releases)

Custom Lovelace card for Home Assistant to control the **Dreame MC1808** robot vacuum with the **Dreame MC1808 Local** integration.

## Features

- Automatic discovery of the Dreame MC1808 vacuum and related entities
- Four tabs: Clean, Care, Settings and Control
- Interactive room map with room selection and zone drawing
- Live robot position with persistent fallback handling
- RU / EN localization
- Native Home Assistant visual configuration editor
- Water tank state handling and water-level control
- Touch-friendly map zoom, pan and gesture handling

## Installation

### HACS

1. Open **HACS → Frontend → ⋮ → Custom repositories**
2. Add this repository URL and select **Frontend**
3. Search for **Dreame MC1808 Card** and install it
4. Reload the browser or clear the Lovelace cache

### Manual

Download `dreame-mc1808-card.js`, place it in `config/www/`, then add it as a module resource:

```yaml
url: /local/dreame-mc1808-card.js
type: module
```

## Configuration

The card can automatically discover the Dreame MC1808 vacuum. An explicit vacuum entity can also be supplied.

Minimal:

```yaml
type: custom:dreame-mc1808-card
```

With options:

```yaml
type: custom:dreame-mc1808-card
entity: vacuum.dreame_mc1808
name: Dreame MC1808
language: en
default_tab: clean
show_manual: true
map_height: 240
```

Supported options are:

- `entity`
- `name`
- `language`
- `default_tab`
- `show_manual`
- `map_height`
- advanced `entities` overrides

Card type: `custom:dreame-mc1808-card`

## Development

The project uses Node.js built-in `node:test` and has no third-party runtime dependencies.

Run the full test suite locally:

```bash
npm test
```

The CI workflow also runs `node --check dreame-mc1808-card.js`.

## Releases

Releases are published from `main`.

A release commit must contain `[release]` in its commit message. GitHub Actions then:

1. validates that `package.json` and `CARD_VERSION` contain the same version
2. runs the complete test suite
3. verifies the matching `CHANGELOG.md` section
4. creates the corresponding GitHub release tag

Temporary `release/v*` branches are not used.

## Changelog

See [CHANGELOG.md](CHANGELOG.md) for the complete release history.
