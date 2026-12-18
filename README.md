# Dreame MC1808 Card

[![hacs_badge](https://img.shields.io/badge/HACS-Custom-41BDF5.svg)](https://github.com/hacs/integration)

Custom Lovelace card for Home Assistant to control the **Dreame MC1808** robot vacuum
(integration: «Dreame MC1808 Local»).

## Features / Возможности

- Automatic entity discovery by `device_id`
- 4 tabs: Cleaning / Maintenance / Settings / Manual (Уборка / Уход / Настройки / Ручное)
- Interactive SVG room map with robot position auto-calibration
- Room selection and cleaning zone drawing
- RU / EN localization
- Visual configuration editor inside the Lovelace UI (`ha-form`)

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

Minimal (entities are discovered automatically):

```yaml
type: custom:dreame-mc1808-card
device_id: <device id from the Dreame MC1808 Local integration>
```

Full example:

```yaml
type: custom:dreame-mc1808-card
device_id: xxxxxxxx
title: Робот-пылесос
language: ru        # ru | en (defaults to the HA user language)
show_map: true
```

Card type: `custom:dreame-mc1808-card`

## Updating

HACS will show new versions automatically when a GitHub **release** is created
in this repository. Bump the version in `dreame-mc1808-card.js` and create a
release with the tag equal to the version (e.g. `v3.0.0`).
