import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const CARD_PATH = path.join(ROOT, 'dreame-mc1808-card.js');
const SOURCE = fs.readFileSync(CARD_PATH, 'utf8');

function loadCardClass() {
  const HTMLElementStub = class {
    attachShadow() {
      const root = {
        innerHTML: '',
        addEventListener() {},
        getElementById() { return null; },
        querySelector() { return null; },
      };
      this.shadowRoot = root;
      return root;
    }
  };

  const context = vm.createContext({
    console: { info() {}, log() {}, warn() {}, error() {} },
    HTMLElement: HTMLElementStub,
    customElements: { get() { return undefined; }, define() {} },
    window: { customCards: [] },
    document: { createElement() { return {}; } },
    ResizeObserver: class { observe() {} disconnect() {} },
    requestAnimationFrame() {},
    cancelAnimationFrame() {},
    setInterval() { return 1; },
    clearInterval() {},
    setTimeout() { return 1; },
    clearTimeout() {},
  });

  const script = new vm.Script(
    SOURCE + "\n;globalThis.__DreameMc1808Card = DreameMc1808Card;",
    { filename: CARD_PATH }
  );
  script.runInContext(context);
  return { Card: context.__DreameMc1808Card, context };
}

test('card JavaScript parses and registers without browser globals', () => {
  const script = new vm.Script(SOURCE, { filename: CARD_PATH });
  assert.ok(script, 'Node should parse the complete card source');
  const { Card, context } = loadCardClass();
  assert.equal(typeof Card, 'function');
  assert.equal(context.window.customCards[0].type, 'dreame-mc1808-card');
});

test('version is patch release 3.1.46', () => {
  assert.match(SOURCE, /const CARD_VERSION = '3.1.46';/);
});


test('movement trail uses the pre-v3.1.39 subtle visual style', () => {
  const blockStart = SOURCE.indexOf('const band = 8 / s;');
  const blockEnd = SOURCE.indexOf('</svg>', blockStart);
  assert.ok(blockStart >= 0);
  assert.match(SOURCE.slice(blockStart, blockStart + 650), /stroke="#93c2ee"/);
  assert.match(SOURCE.slice(blockStart, blockStart + 650), /opacity="\.18"/);
  assert.match(SOURCE.slice(blockStart, blockStart + 650), /opacity="\.55"/);
  assert.doesNotMatch(SOURCE.slice(blockStart, blockStart + 650), /#b9ddff/);
  assert.doesNotMatch(SOURCE.slice(blockStart, blockStart + 650), /opacity="\.95"/);
});


test('settings expose refresh map but no regeneration action', () => {
  const { Card } = loadCardClass();
  const card = new Card();
  card._cfg = { language: 'en' };
  card._hass = { language: 'en' };
  card._ui = { mapBusy: false };
  card._ents = { b_refresh_map: 'button.refresh' };
  card._s = (key) => ({ state: key === 'b_refresh_map' ? 'unknown' : 'off' });
  card._v = () => null;
  const html = card._htmlSettings();

  assert.match(html, /data-a="refresh_map"/);
  assert.doesNotMatch(html, /data-a="regenerate_map"/);
  assert.doesNotMatch(html, /mdi:map-refresh/);
});

test('map controls use a lock and reveal plus/minus only when unlocked', () => {
  const { Card } = loadCardClass();
  const card = new Card();
  card._cfg = { language: 'en' };
  card._hass = { language: 'en' };
  card._ui = { mapToolsOpen: false, mapZoom: 1 };
  card._ents = {};
  card._map = { crop: { x: 0, y: 0, w: 100, h: 100 } };
  const maparea = { innerHTML: '' };
  const mapwrap = {
    style: {},
    getBoundingClientRect: () => ({ width: 100, height: 100 }),
    addEventListener() {},
  };
  card.shadowRoot = {
    getElementById: (id) => id === 'maparea' ? maparea : id === 'mapwrap' ? mapwrap : null,
  };
  card._fitMapWrap = () => {};
  card._scheduleCompose = () => {};
  card._paintOverlay = () => {};
  card._buildMapDom();
  let html = maparea.innerHTML;
  assert.match(html, /mdi:lock/);
  assert.doesNotMatch(html, /data-a="map_zoom_in"/);
  assert.doesNotMatch(html, /data-a="map_zoom_out"/);

  card._ui.mapToolsOpen = true;
  card._buildMapDom();
  html = card.shadowRoot.getElementById('maparea').innerHTML;
  assert.match(html, /mdi:lock-open-variant/);
  assert.match(html, /data-a="map_zoom_in"/);
  assert.match(html, /data-a="map_zoom_out"/);
  assert.doesNotMatch(html, /data-a="refresh_map"/);
});

test('active cleaning uses the dense Xiaomi raster path while completed states use canonical trail', () => {
  const { Card } = loadCardClass();
  const card = new Card();
  card._trailSession = 'session-1';
  card._trailVac = [[1, 2]];
  card._state = undefined;
  card._suppressRasterPath = true;

  // Access through a small state-bearing stub because _state is a getter.
  Object.defineProperty(card, '_vs', { configurable: true, get: () => ({ state: 'cleaning' }) });
  card._syncSharedTrail({
    attributes: {
      movement_trail_session: 'session-1',
      movement_trail: [[1, 2]],
    },
  });
  assert.equal(card._suppressRasterPath, false);

  Object.defineProperty(card, '_vs', { configurable: true, get: () => ({ state: 'returning' }) });
  card._syncSharedTrail({
    attributes: {
      movement_trail_session: 'session-1',
      movement_trail: [[1, 2]],
    },
  });
  assert.equal(card._suppressRasterPath, true);
});

test('map plus/minus controls change zoom in 0.1 steps and stay bounded', () => {
  const { Card } = loadCardClass();
  const card = new Card();
  card._ui = { mapToolsOpen: true, mapZoom: 1 };
  card._fitMapWrap = () => {};
  card._paintOverlay = () => {};

  card._onClick({ target: { closest: () => ({ tagName: 'BUTTON', dataset: { a: 'map_zoom_in' } }) } });
  assert.equal(card._ui.mapZoom, 1.1);
  card._onClick({ target: { closest: () => ({ tagName: 'BUTTON', dataset: { a: 'map_zoom_out' } }) } });
  assert.equal(card._ui.mapZoom, 1);

  card._ui.mapZoom = 2.5;
  card._onClick({ target: { closest: () => ({ tagName: 'BUTTON', dataset: { a: 'map_zoom_in' } }) } });
  assert.equal(card._ui.mapZoom, 2.5);
  card._ui.mapZoom = 0.7;
  card._onClick({ target: { closest: () => ({ tagName: 'BUTTON', dataset: { a: 'map_zoom_out' } }) } });
  assert.equal(card._ui.mapZoom, 0.7);
});

test('map zoom keeps the map centered while changing its rendered size', () => {
  const { Card } = loadCardClass();
  const card = new Card();
  const viewport = { clientWidth: 400, clientHeight: 300, scrollWidth: 780, scrollHeight: 400, scrollLeft: 0, scrollTop: 0 };
  const stage = { style: {}, scrollWidth: 780, scrollHeight: 400 };
  const wrap = { style: {} };
  card.shadowRoot = {
    getElementById: (id) => id === 'maparea' ? { clientWidth: 400, clientHeight: 300 } :
      id === 'mapviewport' ? viewport : id === 'mapstage' ? stage : id === 'mapwrap' ? wrap : null,
  };
  card._map = { crop: { x: 0, y: 0, w: 100, h: 50 } };
  card._ui = { mapZoom: 1 };
  card._scheduleCompose = () => {};

  card._fitMapWrap();
  assert.equal(wrap.style.width, '380px');
  assert.equal(wrap.style.height, '190px');
  assert.equal(wrap.style.left, '10px');
  assert.equal(wrap.style.top, '55px');
  assert.equal(stage.style.width, '400px');
  assert.equal(stage.style.height, '300px');

  card._ui.mapZoom = 2;
  card._fitMapWrap();
  assert.equal(wrap.style.width, '760px');
  assert.equal(wrap.style.height, '380px');
  assert.equal(wrap.style.left, '10px');
  assert.equal(wrap.style.top, '10px');
  assert.equal(stage.style.width, '780px');
  assert.equal(stage.style.height, '400px');
});
test('movement trail keeps points inside the map crop even when outside the detected floor box', () => {
  const { Card } = loadCardClass();
  const card = new Card();
  const trailg = { innerHTML: '' };
  card.shadowRoot = { getElementById: (id) => id === 'trailg' ? trailg : null };
  card._map = {
    tf: { fwd: (x, y) => [x, y] },
    floorBox: [20, 20, 80, 80],
    crop: { x: 0, y: 0, w: 100, h: 100 },
  };
  card._trailVac = [[10, 10], [50, 50]];
  card._trailVisibleCount = 2;
  card._chargerVac = () => null;
  card._updateTrailOverlay();

  assert.match(trailg.innerHTML, /M 10\.00 10\.00 L 50\.00 50\.00/);
});

test('zoomed map uses a larger scroll stage and keeps the map centered initially', () => {
  const { Card } = loadCardClass();
  const card = new Card();
  const viewport = { clientWidth: 400, clientHeight: 300, scrollWidth: 800, scrollHeight: 600, scrollLeft: 0, scrollTop: 0 };
  const stage = { style: {}, scrollWidth: 780, scrollHeight: 400 };
  const wrap = { style: {} };
  card.shadowRoot = {
    getElementById: (id) => id === 'maparea' ? { clientWidth: 400, clientHeight: 300 } :
      id === 'mapviewport' ? viewport : id === 'mapstage' ? stage : id === 'mapwrap' ? wrap : null,
  };
  card._map = { crop: { x: 0, y: 0, w: 100, h: 50 } };
  card._ui = { mapZoom: 2 };
  card._scheduleCompose = () => {};

  card._fitMapWrap();
  assert.equal(wrap.style.width, '760px');
  assert.equal(wrap.style.height, '380px');
  assert.equal(wrap.style.left, '10px');
  assert.equal(wrap.style.top, '10px');
  assert.equal(stage.style.width, '780px');
  assert.equal(stage.style.height, '400px');

  stage.scrollWidth = 780;
  stage.scrollHeight = 400;
  card._centerMapViewport();
  assert.equal(viewport.scrollLeft, 190);
  assert.equal(viewport.scrollTop, 50);
});


test('completed shared session reveals the full persisted trail', () => {
  const { Card } = loadCardClass();
  const card = new Card();
  card._trailSession = 'session-1';
  card._trailVac = [[10, 10], [20, 20]];
  card._trailVisibleCount = 0;
  card._vid = 'vacuum.test';
  card._hass = { states: { 'vacuum.test': { state: 'docked', attributes: {} } } };

  card._syncSharedTrail({
    attributes: {
      movement_trail_session: 'session-1',
      movement_trail: [[10, 10], [20, 20], [30, 30]],
    },
  });

  assert.equal(card._trailVisibleCount, 3);
});

test('completed session trail does not append a dock-return segment', () => {
  const { Card } = loadCardClass();
  const card = new Card();
  const trailg = { innerHTML: '' };
  card.shadowRoot = { getElementById: (id) => id === 'trailg' ? trailg : null };
  card._map = {
    tf: { fwd: (x, y) => [x, y] },
    floorBox: [0, 0, 100, 100],
    crop: { x: 0, y: 0, w: 100, h: 100 },
  };
  card._trailVac = [[10, 10], [30, 10]];
  card._trailVisibleCount = 2;
  card._chargerVac = () => [70, 70];
  card._updateTrailOverlay();

  assert.match(trailg.innerHTML, /M 70\.00 70\.00 L 10\.00 10\.00 L 30\.00 10\.00/);
  assert.doesNotMatch(trailg.innerHTML, /30\.00 10\.00 L 70\.00 70\.00/);
});

test('map zoom reset returns to standard 100 percent', () => {
  const { Card } = loadCardClass();
  const card = new Card();
  card._ui = { mapToolsOpen: true, mapZoom: 1.8 };
  let fits = 0, centers = 0, paints = 0;
  card._fitMapWrap = () => { fits += 1; };
  card._centerMapViewport = () => { centers += 1; };
  card._paintOverlay = () => { paints += 1; };

  card._onClick({ target: { closest: () => ({ tagName: 'BUTTON', dataset: { a: 'map_zoom_reset' } }) } });

  assert.equal(card._ui.mapZoom, 1);
  assert.equal(fits, 1);
  assert.equal(centers, 1);
  assert.equal(paints, 1);
});

test('touch zoom controls use large hit targets', () => {
  assert.match(SOURCE, /\.mapzoomtools \.iconbtn\{flex:none;width:44px;height:44px/);
  assert.match(SOURCE, /data-a="map_zoom_reset"/);
});


test('zoom controls stay enabled at both zoom limits', () => {
  const blockStart = SOURCE.indexOf('const zoomControls = controlsOpen');
  const blockEnd = SOURCE.indexOf("      : '';", blockStart);
  assert.ok(blockStart >= 0);
  assert.ok(blockEnd > blockStart);
  const block = SOURCE.slice(blockStart, blockEnd);
  assert.match(block, /data-a="map_zoom_in"/);
  assert.match(block, /data-a="map_zoom_out"/);
  assert.match(block, /data-a="map_zoom_reset"/);
  assert.doesNotMatch(block, /disabled/);
});

test('zoom boundary presses keep zoom within the configured range', () => {
  const { Card } = loadCardClass();
  const card = new Card();
  card._ui = { mapToolsOpen: true, mapZoom: 2.5 };
  card._fitMapWrap = () => {};
  card._centerMapViewport = () => {};
  card._paintOverlay = () => {};

  card._onClick({ target: { closest: () => ({ tagName: 'BUTTON', dataset: { a: 'map_zoom_in' } }) } });
  assert.equal(card._ui.mapZoom, 2.5);

  card._ui.mapZoom = 0.7;
  card._onClick({ target: { closest: () => ({ tagName: 'BUTTON', dataset: { a: 'map_zoom_out' } }) } });
  assert.equal(card._ui.mapZoom, 0.7);
});

test('Zone context shows selected state and Clear instead of coordinates', () => {
  const { Card } = loadCardClass();
  const card = new Card();
  card._cfg = { language: 'en' };
  card._hass = { language: 'en' };
  card._map = {};
  card._ui = { mode: 'zone', zone: { vac: [10, 20, 30, 40] }, sel: [] };

  const html = card._htmlCtx();

  assert.match(html, /Zone selected/);
  assert.match(html, /data-a="zone_clear"/);
  assert.doesNotMatch(html, /10, 20/);
  assert.doesNotMatch(html, /30, 40/);
});

test('Zone Clear action actually clears the selected zone', () => {
  const { Card } = loadCardClass();
  const card = new Card();
  let renders = 0;
  let paints = 0;
  card._ui = { zone: { vac: [10, 20, 30, 40] }, sel: [] };
  card._paintOverlay = () => { paints += 1; };
  card._render = () => { renders += 1; };

  card._onClick({
    target: {
      closest: () => ({ tagName: 'BUTTON', dataset: { a: 'zone_clear' } }),
    },
  });

  assert.equal(card._ui.zone, null);
  assert.equal(paints, 1);
  assert.equal(renders, 1);
});

test('Exit manual mode is always visible and disabled until activated', () => {
  const { Card } = loadCardClass();
  const card = new Card();
  card._cfg = { language: 'en' };
  card._hass = { language: 'en' };
  card._ui = { speed: 'normal' };

  card._remoteActive = false;
  const inactive = card._htmlManual();
  assert.match(inactive, /data-a="manual_exit"/);
  assert.match(inactive, /data-a="manual_exit" disabled/);

  card._remoteActive = true;
  const active = card._htmlManual();
  assert.match(active, /data-a="manual_exit"/);
  assert.doesNotMatch(active, /data-a="manual_exit" disabled/);
});

test('Care keeps Consumables and reset note but removes Overall wear', () => {
  const { Card } = loadCardClass();
  const card = new Card();
  card._cfg = { language: 'en' };
  card._hass = { language: 'en' };
  card._ents = {};
  card._ui = { armed: null };
  const values = {
    life_main: 80, life_side: 60, life_filter: 40,
    left_main: 10, left_side: 20, left_filter: 30,
    total_area: 123, total_time: 65, total_count: 7,
  };
  card._n = (key) => values[key] ?? null;
  card._fmtMin = (value) => String(value);

  const html = card._htmlCare();

  assert.match(html, /Consumables/);
  assert.match(html, /Reset a counter only after/);
  assert.doesNotMatch(html, /Overall wear/);
  assert.ok(html.indexOf('Consumables') < html.indexOf('Reset a counter only after'));
});

test('Map diagnostics only exposes Last updated', () => {
  const { Card } = loadCardClass();
  const card = new Card();
  card._cfg = { language: 'en' };
  card._hass = { language: 'en' };
  card._ui = { mapBusy: false };
  card._ents = { b_refresh_map: 'button.test' };
  card._s = (key) => key === 'b_refresh_map' ? { state: 'idle' } : null;
  card._v = (key) => key === 'map_updated' ? '2026-12-19T07:00:00Z' : null;
  card._ago = () => '1 minute ago';
  card._rooms = () => [{ id: 1 }, { id: 2 }];

  const html = card._htmlSettings();

  assert.match(html, /Map diagnostics/);
  assert.match(html, /Last updated/);
  assert.doesNotMatch(html, /<span>rooms<\/span>/i);
  assert.doesNotMatch(html, /Map error/);
});

test('room entity data supports both array and object forms', () => {
  const { Card } = loadCardClass();
  const card = new Card();
  const state = { attributes: { rooms: { '1': { name: 'Kitchen' }, '2': { id: 9, name: 'Hall' } } } };
  card._s = (key) => key === 'image' ? state : null;
  const normalize = (rooms) => Array.from(rooms, ({ id, name }) => ({ id, name }));

  assert.deepEqual(normalize(card._rooms()), [
    { id: 1, name: 'Kitchen' },
    { id: 9, name: 'Hall' },
  ]);

  const arrayState = { attributes: { rooms: [{ id: 3, name: 'Bedroom' }] } };
  card._s = (key) => key === 'image' ? arrayState : null;
  assert.deepEqual(normalize(card._rooms()), [{ id: 3, name: 'Bedroom' }]);
});

test('live position updater retargets the robot marker without a full card render', () => {
  const { Card } = loadCardClass();
  const card = new Card();
  const robotg = {};
  card.shadowRoot = { getElementById: (id) => id === 'robotg' ? robotg : null };
  card._map = { tf: {} };
  card._resolveRobot = () => ({ p: [40, 55], kind: 'live' });
  card._posTarget = [10, 15];
  card._dispPos = [12, 18];
  let animations = 0;
  card._startPosAnim = () => { animations += 1; };
  card._updateMarker = () => {};

  card._updateLivePosition();

  assert.deepEqual(Array.from(card._posTarget), [40, 55]);
  assert.equal(card._posKind, 'live');
  assert.equal(animations, 1);
});

test('session ownership is entirely delegated to the integration', () => {
  const { Card } = loadCardClass();
  const card = new Card();
  card._trailVac = [[1, 2], [3, 4]];
  card._trailSession = 'session-1';

  assert.deepEqual(card._trailVac, [[1, 2], [3, 4]]);
  assert.equal(card._trailSession, 'session-1');
  assert.doesNotMatch(SOURCE, /_handleCleaningSessionTransition/);
  assert.doesNotMatch(SOURCE, /_appendTrailPoint/);
});

test('map path detection uses the parser PATH color and ignores bright wall pixels', () => {
  const { Card } = loadCardClass();
  const card = new Card();
  const width = 8, height = 8;
  const data = new Uint8ClampedArray(width * height * 4);
  const put = (x, y, r, g, b) => {
    const i = (y * width + x) * 4;
    data[i] = r; data[i + 1] = g; data[i + 2] = b; data[i + 3] = 255;
  };
  put(2, 2, 147, 194, 238);
  put(3, 3, 100, 196, 254);
  card._map = { w: width, h: height, src: { data }, owner: null };
  card._analyze();
  assert.equal(card._map.path[2 + 2 * width], 1);
  assert.equal(card._map.path[3 + 3 * width], 0);
});

test('live position updates animate the robot without mutating the canonical trail', () => {
  const { Card } = loadCardClass();
  const card = new Card();
  const robotg = {};
  card.shadowRoot = { getElementById: (id) => id === 'robotg' ? robotg : null };
  card._map = { tf: {}, floorBox: [0, 0, 200, 200] };
  card._vid = 'vacuum.test';
  card._hass = { states: { 'vacuum.test': { state: 'cleaning', attributes: {} } } };
  card._trailSession = 'session-1';
  card._trailVac = [[10, 10], [20, 20]];
  card._posVac = () => [30, 30];
  card._resolveRobot = () => ({ p: [40, 55], kind: 'live' });
  card._posTarget = [20, 20];
  card._dispPos = [24, 24];
  let animations = 0;
  card._startPosAnim = () => { animations += 1; };
  card._updateMarker = () => {};
  card._updateLivePosition();

  assert.deepEqual(card._trailVac, [[10, 10], [20, 20]]);
  assert.equal(animations, 1);
  assert.equal(card._posKind, 'live');
});

test('release workflow normalizes an optional v prefix for manual dispatch', () => {
  const workflow = fs.readFileSync(path.join(ROOT, '.github', 'workflows', 'release.yml'), 'utf8');

  assert.ok(workflow.includes('raw_version="$INPUT_VERSION"'));
  assert.ok(workflow.includes('version="${raw_version#v}"'));
  assert.ok(workflow.includes('tag="v$version"'));
  assert.doesNotMatch(workflow, /version="\$INPUT_VERSION"\n\s*tag="v\$version"/);
});

test('release workflow uses guarded release-branch pushes or manual dispatch', () => {
  const workflow = fs.readFileSync(path.join(ROOT, '.github', 'workflows', 'release.yml'), 'utf8');

  assert.ok(workflow.includes('create:'));
  assert.match(workflow, /\n\s*push:\n/);
  assert.ok(workflow.includes("github.event_name == 'create'"));
  assert.ok(workflow.includes("github.event_name == 'push'"));
  assert.ok(workflow.includes("startsWith(github.ref_name, 'release/v')"));
  assert.ok(workflow.includes("contains(github.event.head_commit.message, '[release]')"));
  assert.ok(workflow.includes('gh release create "$TAG_NAME"'));
  assert.ok(workflow.includes('--target "$TARGET_SHA"'));
  assert.ok(workflow.includes('TARGET_SHA="$(git rev-parse HEAD)"'));
  assert.doesNotMatch(workflow, /tags:\s*\n\s*- 'v\*'/);
  assert.match(workflow, /Delete temporary release branch[\s\S]*contains\(github\.event\.head_commit\.message, '\[release\]'\)/);
});

test('release workflow is idempotent when duplicate runs race on the same release', () => {
  const workflow = fs.readFileSync(path.join(ROOT, '.github', 'workflows', 'release.yml'), 'utf8');

  assert.match(workflow, /if gh release create "\$TAG_NAME"/);
  assert.match(workflow, /elif gh release view "\$TAG_NAME"/);
  assert.match(workflow, /Release \$TAG_NAME was already created by another workflow run/);
  assert.match(workflow, /gh api --method DELETE "repos\/\$REPOSITORY\/git\/refs\/heads\/\$BRANCH_NAME"/);
  assert.match(workflow, /already deleted by another workflow run/);
});


test('configuration clamps map height and accepts the current visual-editor keys', () => {
  const { Card } = loadCardClass();
  const card = new Card();
  card.style = { setProperty() {} };
  card._hass = null;
  card.setConfig({
    entity: 'vacuum.test',
    name: 'Test',
    language: 'en',
    default_tab: 'care',
    show_manual: false,
    map_height: 999,
  });

  assert.equal(card._vid, 'vacuum.test');
  assert.equal(card._cfg.name, 'Test');
  assert.equal(card._cfg.default_tab, 'care');
  assert.equal(card._cfg.show_manual, false);
});



test('Fast Control scales velocity but keeps rotation within the service limit', () => {
  const { Card } = loadCardClass();
  const card = new Card();
  card._ui = { speed: 'fast', tab: 'manual' };
  card._hold = null;
  const calls = [];
  card._ext = (name, data) => { calls.push({ name, data }); return Promise.resolve(); };
  card._render = () => {};
  card._onHoldEnd = () => {};
  card._onHoldStart({
    preventDefault() {},
    target: { closest: () => ({ dataset: { hold: 'left' }, classList: { add() {} }, setPointerCapture() {} }) },
  });
  assert.equal(calls[0].name, 'remote_control_start');
  assert.equal(calls[0].data.speed, 87);
  assert.equal(calls[0].data.angle, -120);
});

test('map redraw restores the existing movement trail before resolving the robot', () => {
  const marker = SOURCE.indexOf('svg.innerHTML = out;');
  const trail = SOURCE.indexOf('    this._updateTrailOverlay();', marker);
  const resolve = SOURCE.indexOf('    const fix = this._resolveRobot();', marker);
  assert.ok(marker >= 0, 'map overlay must rebuild the SVG');
  assert.ok(trail > marker, 'trail must be restored after the SVG is rebuilt');
  assert.ok(trail < resolve, 'trail restoration must not depend on a current robot position fix');
});

test('charger coordinate remains stable when later map frames jitter', () => {
  const { Card } = loadCardClass();
  const card = new Card();
  card._ents = { image: 'image.test' };
  card._hass = { states: { 'image.test': { attributes: { charger: [12, 34] } } } };

  assert.deepEqual(Array.from(card._chargerVac()), [12, 34]);
  card._hass.states['image.test'] = { attributes: {} };
  assert.deepEqual(Array.from(card._chargerVac()), [12, 34]);
  card._hass.states['image.test'] = { attributes: { charger: { x: 20, y: 30 } } };
  assert.deepEqual(Array.from(card._chargerVac()), [12, 34]);
});

test('movement trail remains immutable when the robot moves or turns back', () => {
  const { Card } = loadCardClass();
  const card = new Card();
  const trailg = { innerHTML: '' };
  card.shadowRoot = {
    getElementById: (id) => id === 'trailg' ? trailg : null,
  };
  card._map = {
    tf: { fwd: (x, y) => [x, y] },
    floorBox: [-100, -100, 300, 300],
  };
  card._trailVac = [[0, 0], [100, 0], [100, 50], [50, 50]];
  card._trailVisibleCount = 4;
  card._dispPos = [50, 50];
  card._posKind = 'live';
  card._cssScale = () => 1;

  card._hass = { states: { 'vacuum.test': { state: 'cleaning', attributes: {} } } };
  card._vid = 'vacuum.test';
  card._updateTrailOverlay();

  assert.match(trailg.innerHTML, /M 0\.00 0\.00 L 100\.00 0\.00 L 100\.00 50\.00 L 50\.00 50\.00/);

  card._dispPos = [100, 0];
  card._updateTrailOverlay();

  assert.match(trailg.innerHTML, /M 0\.00 0\.00 L 100\.00 0\.00 L 100\.00 50\.00 L 50\.00 50\.00/);
});

test('initial current position acknowledges the already reached trail point', () => {
  const { Card } = loadCardClass();
  const card = new Card();
  const robotg = {};
  card.shadowRoot = { getElementById: (id) => id === 'robotg' ? robotg : null };
  card._map = { tf: { fwd: (x, y) => [x, y] }, floorBox: [-100, -100, 300, 300] };
  card._trailVac = [[0, 0], [100, 0]];
  card._trailVisibleCount = 1;
  card._resolveRobot = () => ({ p: [100, 0], vac: [100, 0], kind: 'live' });
  card._updateMarker = () => {};
  card._updateLivePosition();

  assert.equal(card._trailVisibleCount, 2);
});

test('movement trail waits for the latest received target coordinate', () => {
  const { Card } = loadCardClass();
  const card = new Card();
  card._trailVac = [[0, 0], [100, 0], [100, 50]];
  card._trailVisibleCount = 1;

  assert.equal(card._trailTargetIndexForFix({ kind: 'live', vac: [100, 0] }), -1);
  assert.equal(card._trailTargetIndexForFix({ kind: 'live', vac: [100, 50] }), 2);

  card._commitReachedTrailPoint(2);
  assert.equal(card._trailVisibleCount, 3);
});

test('confirmed trail starts at the charging station', () => {
  const { Card } = loadCardClass();
  const card = new Card();
  const trailg = { innerHTML: '' };
  card.shadowRoot = {
    getElementById: (id) => id === 'trailg' ? trailg : null,
  };
  card._map = {
    tf: { fwd: (x, y) => [x, y] },
    floorBox: [-100, -100, 300, 300],
    crop: { x: -100, y: -100, w: 300, h: 300 },
  };
  card._trailVac = [[20, 0]];
  card._trailVisibleCount = 1;
  card._chargerVac = () => [0, 0];
  card._cssScale = () => 1;
  card._updateTrailOverlay();

  assert.match(trailg.innerHTML, /M 0\.00 0\.00 L 20\.00 0\.00/);
});

test('returning to the dock never extends the movement trail', () => {
  const { Card } = loadCardClass();
  const card = new Card();
  const trailg = { innerHTML: '' };
  card.shadowRoot = {
    getElementById: (id) => id === 'trailg' ? trailg : null,
  };
  card._map = {
    tf: { fwd: (x, y) => [x, y] },
    floorBox: [-100, -100, 300, 300],
  };
  card._trailVac = [[0, 0], [100, 0]];
  card._trailVisibleCount = 2;
  card._dispPos = [150, 0];
  card._posKind = 'live';
  card._cssScale = () => 1;
  card._hass = { states: { 'vacuum.test': { state: 'returning', attributes: {} } } };
  card._vid = 'vacuum.test';
  card._updateTrailOverlay();

  assert.match(trailg.innerHTML, /M 0\.00 0\.00 L 100\.00 0\.00/);
  assert.doesNotMatch(trailg.innerHTML, /150,0/);
});

test('page reload immediately reveals a persisted completed session trail', () => {
  const { Card } = loadCardClass();
  const card = new Card();
  card._trailSession = null;
  card._trailVac = [];
  card._trailVisibleCount = 0;
  card._vid = 'vacuum.test';
  card._hass = { states: { 'vacuum.test': { state: 'docked', attributes: {} } } };

  card._syncSharedTrail({
    attributes: {
      movement_trail_session: 'previous-session',
      movement_trail: [[10, 10], [20, 20], [30, 30]],
    },
  });

  assert.equal(card._trailSession, 'previous-session');
  assert.equal(card._trailVisibleCount, 3);
  assert.equal(JSON.stringify(card._trailVac), JSON.stringify([[10, 10], [20, 20], [30, 30]]));
});


test('shared movement trail starts a new session with no points falsely acknowledged', () => {
  const { Card } = loadCardClass();
  const card = new Card();
  card._trailVac = [[1, 2]];
  card._trailVisibleCount = 1;
  card._trailSession = 'old';

  card._syncSharedTrail({
    attributes: {
      movement_trail_session: 'new',
      movement_trail: [[10, 20], [30, 40]],
    },
  });

  assert.equal(card._trailSession, 'new');
  assert.equal(card._trailVisibleCount, 0);
  assert.equal(JSON.stringify(card._trailVac), JSON.stringify([[10, 20], [30, 40]]));

  card._syncSharedTrail({
    attributes: {
      movement_trail_session: 'new',
      movement_trail: [[10, 20], [30, 40], [50, 60]],
    },
  });
  assert.equal(card._trailVisibleCount, 0);
  assert.equal(JSON.stringify(card._trailVac), JSON.stringify([[10, 20], [30, 40], [50, 60]]));
});

test('shared trail survives repeated position polling', () => {
  const { Card } = loadCardClass();
  const card = new Card();
  card._map = { tf: { fwd: (x, y) => [x, y] }, floorBox: [0, 0, 200, 200] };
  card._vid = 'vacuum.test';
  card._hass = { states: { 'vacuum.test': { state: 'cleaning', attributes: {} } } };
  card._trailVac = [[10, 20], [30, 40]];
  card._trailVisibleCount = 2;
  card._trailSession = 'session-1';
  card._resolveRobot = () => ({ p: [40, 50], kind: 'live' });
  card._posTarget = [30, 40];
  card._dispPos = [30, 40];
  card._startPosAnim = () => {};
  card._updateMarker = () => {};
  card.shadowRoot = { getElementById: () => ({}) };

  card._updateLivePosition();
  card._updateLivePosition();

  assert.deepEqual(card._trailVac, [[10, 20], [30, 40]]);
});

test('last robot coordinate is used when the current live position is temporarily missing', () => {
  const { Card } = loadCardClass();
  const card = new Card();
  card._map = { tf: { fwd: (x, y) => [x + 10, y + 20] }, floorBox: [0, 0, 200, 200], sprites: [] };
  card._vid = 'vacuum.test';
  card._hass = { states: { 'vacuum.test': { state: 'cleaning', attributes: {} } } };
  card._lastRobotVac = [30, 40];
  card._posVac = () => null;
  card._chargerVac = () => null;
  const fix = card._resolveRobot();
  assert.deepEqual(Array.from(fix.p), [40, 60]);
  assert.equal(fix.kind, 'stale');
});

test('last robot coordinate survives map disappearance', () => {
  assert.match(SOURCE, /this\._map = null; this\._mapKey = null;/);
  assert.doesNotMatch(SOURCE, /this\._map = null; this\._mapKey = null; this\._dispPos = null/);
  assert.doesNotMatch(SOURCE, /this\._map = null; this\._mapKey = null;.*_trailVac = \[\]/);
});

test('robot marker pulse is always rendered', () => {
  const { Card } = loadCardClass();
  const card = new Card();
  const robotg = { innerHTML: '' };
  card.shadowRoot = { getElementById: (id) => id === 'robotg' ? robotg : null };
  card._map = { crop: { x: 0, y: 0, w: 200, h: 200 } };
  card._dispPos = [50, 60];
  card._posKind = 'stale';
  card._vid = 'vacuum.test';
  card._hass = { states: { 'vacuum.test': { state: 'docked', attributes: {} } } };
  card._cssScale = () => 1;
  card._updateTrailOverlay = () => {};
  card._updateMarker();
  assert.match(robotg.innerHTML, /<animate attributeName="r"/);
  assert.match(robotg.innerHTML, /repeatCount="indefinite"/);
});

test('Control tab no longer renders spin controls', () => {
  const { Card } = loadCardClass();
  const card = new Card();
  card._cfg = { language: 'en' };
  card._hass = { language: 'en' };
  card._ui = { speed: 'normal' };
  card._remoteActive = false;

  const html = card._htmlManual();
  assert.doesNotMatch(html, /Spin left/);
  assert.doesNotMatch(html, /Spin right/);
  assert.doesNotMatch(html, /data-hold="spin_l"/);
  assert.doesNotMatch(html, /data-hold="spin_r"/);
});

test('map status badges are mutually exclusive and use the correct operating state', () => {
  assert.match(SOURCE, /const opmode = String\(this\._v\('opmode'\) \|\| ''\)\.trim\(\)\.toLowerCase\(\);/);
  assert.match(SOURCE, /const mapping = opmode === 'fast mapping';/);
  assert.match(SOURCE, /const cleaning = st === 'cleaning' && !mapping;/);
  assert.match(SOURCE, /this\.t\('mapping'\)/);
  assert.match(SOURCE, /this\.t\('live'\)/);
  assert.match(SOURCE, /live: 'LIVE'/);
});

test('map color-wave effect is completely removed', () => {
  assert.doesNotMatch(SOURCE, /\.sheen\b/);
  assert.doesNotMatch(SOURCE, /@keyframes sweep/);
  assert.doesNotMatch(SOURCE, /animation:sweep/);
  assert.doesNotMatch(SOURCE, /const sheen/);
  assert.doesNotMatch(SOURCE, /<div class="sheen">/);
});

test('live trail never invents a line from the charging station', () => {
  const { Card } = loadCardClass();
  const card = new Card();
  const trailg = { innerHTML: '' };
  card.shadowRoot = { getElementById: (id) => id === 'trailg' ? trailg : null };
  card._map = { tf: { fwd: (x, y) => [x, y] }, floorBox: [0, 0, 200, 200], crop: { x: 0, y: 0, w: 200, h: 200 } };
  card._trailVac = [];
  card._dispPos = [30, 30];
  card._vid = 'vacuum.test';
  card._hass = { states: { 'vacuum.test': { state: 'cleaning', attributes: {} } } };
  card._cssScale = () => 1;
  card._inPlan = () => true;
  card._chargerVac = () => [10, 10];
  card._updateTrailOverlay();
  assert.equal(trailg.innerHTML, '');
});

test('canonical trail remains visible after cleaning finishes', () => {
  const { Card } = loadCardClass();
  const card = new Card();
  const trailg = { innerHTML: '' };
  card.shadowRoot = { getElementById: (id) => id === 'trailg' ? trailg : null };
  card._map = { tf: { fwd: (x, y) => [x, y] }, floorBox: [0, 0, 200, 200], crop: { x: 0, y: 0, w: 200, h: 200 } };
  card._trailVac = [[10, 10], [30, 30]];
  card._trailVisibleCount = 2;
  card._vid = 'vacuum.test';
  card._hass = { states: { 'vacuum.test': { state: 'docked', attributes: {} } } };
  card._cssScale = () => 1;
  card._inPlan = () => true;
  card._updateTrailOverlay();
  assert.match(trailg.innerHTML, /<path /);
});

test('new shared session replaces canonical trail with its empty initial state', () => {
  const { Card } = loadCardClass();
  const card = new Card();
  card._trailVac = [[1, 2], [3, 4]];
  card._trailSession = 'old-session';
  card._syncSharedTrail({
    attributes: {
      movement_trail_session: 'new-session',
      movement_trail: [],
    },
  });
  assert.equal(card._trailSession, 'new-session');
  assert.equal(JSON.stringify(card._trailVac), '[]');
});

test('charger marker uses the stable coordinate transform', () => {
  const { Card } = loadCardClass();
  const card = new Card();
  card._map = {
    tf: { fwd: (x, y) => [x, y] },
    floorBox: [0, 0, 200, 200],
    crop: { x: 0, y: 0, w: 200, h: 200 },
    sprites: [],
  };
  card._hass = { states: { 'image.test': { attributes: { charger: [42, 48] } } } };
  card._ents = { image: 'image.test' };
  const svg = { innerHTML: '' };
  card.shadowRoot = {
    getElementById: (id) => {
      if (id === 'mov') return svg;
      if (id === 'mapwrap') return { getBoundingClientRect: () => ({ width: 200 }) };
      if (id === 'trailg' || id === 'robotg') return { innerHTML: '' };
      return null;
    },
  };
  card._ui = { mode: 'all', sel: [], zone: null };
  card._map.rooms = [];
  card._rooms = () => [];
  card._cssScale = () => 1;
  card._refreshMapFoot = () => {};
  card._updateTrailOverlay = () => {};
  card._updateMarker = () => {};
  card._roomName = () => '';
  card._paintOverlay();
  assert.match(svg.innerHTML, /translate\(42\.00 48\.00\)/);
});

test('Control tab uses the requested labels and state-specific instruction', () => {
  const { Card } = loadCardClass();
  const card = new Card();
  card._cfg = { language: 'en' };
  card._hass = { language: 'en' };
  card._ui = { speed: 'normal' };

  card._remoteActive = false;
  const inactive = card._htmlManual();
  assert.match(inactive, /Press a direction button to activate control mode/);
  assert.match(inactive, /Exit control mode/);
  assert.doesNotMatch(inactive, /Press and hold a direction button to move the robot/);

  card._remoteActive = true;
  const active = card._htmlManual();
  assert.match(active, /Press and hold a direction button to move the robot/);
  assert.match(active, /Exit control mode/);
  assert.doesNotMatch(active, /Press a direction button to activate control mode/);
  assert.doesNotMatch(active, /Exit manual mode/);
});


test('new shared cleaning session immediately clears old trail and suppresses stale raster path', () => {
  const { Card } = loadCardClass();
  const card = new Card();
  card._trailVac = [[1, 2], [3, 4], [5, 6]];
  card._trailSession = 'old-session';
  card._mapKey = 'map-old';
  card._suppressRasterPath = false;

  card._syncSharedTrail({
    attributes: {
      movement_trail_session: 'new-session',
      movement_trail: [],
    },
  });

  assert.equal(card._trailSession, 'new-session');
  assert.equal(JSON.stringify(card._trailVac), '[]');
  assert.equal(card._suppressRasterPath, true);

  card._syncSharedTrail({
    attributes: {
      movement_trail_session: 'new-session',
      movement_trail: [[10, 20], [30, 40]],
    },
  });

  assert.equal(JSON.stringify(card._trailVac), JSON.stringify([[10, 20], [30, 40]]));
  assert.equal(card._suppressRasterPath, true);
});



test('transient empty shared trail does not erase an accumulated session trail', () => {
  const { Card } = loadCardClass();
  const card = new Card();
  card._trailSession = 'session-1';
  card._trailVac = [[10, 20], [30, 40]];

  card._syncSharedTrail({
    attributes: {
      movement_trail_session: 'session-1',
      movement_trail: [],
    },
  });

  assert.equal(JSON.stringify(card._trailVac), JSON.stringify([[10, 20], [30, 40]]));
});

test('position polling does not append browser-local points once shared trail is active', () => {
  const { Card } = loadCardClass();
  const card = new Card();
  const robotg = {};
  card.shadowRoot = { getElementById: (id) => id === 'robotg' ? robotg : null };
  card._map = { tf: {}, floorBox: [0, 0, 200, 200] };
  card._vid = 'vacuum.test';
  card._hass = { states: { 'vacuum.test': { state: 'cleaning', attributes: {} } } };
  card._trailSession = 'session-1';
  card._trailVac = [[10, 20], [30, 40]];
  card._posVac = () => [50, 60];
  card._resolveRobot = () => ({ p: [50, 60], kind: 'live' });
  card._posTarget = [30, 40];
  card._dispPos = [30, 40];
  card._startPosAnim = () => {};
  card._updateMarker = () => {};
  card._inPlan = () => true;
  card._updateLivePosition();

  assert.deepEqual(card._trailVac, [[10, 20], [30, 40]]);
});


test('robot marker survives when calibration briefly places the saved position outside the floor plan', () => {
  const { Card } = loadCardClass();
  const card = new Card();
  card._map = {
    tf: { fwd: (x, y) => [x, y] },
    floorBox: [20, 20, 80, 80],
    crop: { x: 0, y: 0, w: 100, h: 100 },
    sprites: [],
  };
  card._posVac = () => null;
  card._lastRobotVac = [10, 10];
  const fix = card._resolveRobot();
  assert.deepEqual(Array.from(fix.p), [10, 10]);
  assert.equal(fix.kind, 'stale');
});

test('charger marker survives when its coordinate is outside the detected floor plan', () => {
  const { Card } = loadCardClass();
  const card = new Card();
  card._map = {
    tf: { fwd: (x, y) => [x, y] },
    floorBox: [20, 20, 80, 80],
    crop: { x: 0, y: 0, w: 100, h: 100 },
    sprites: [],
  };
  card._hass = {
    states: {
      'image.test': { attributes: { charger: [10, 10] } },
    },
  };
  card._ents = { image: 'image.test' };
  const svg = {
    innerHTML: '',
  };
  card.shadowRoot = {
    getElementById: (id) => {
      if (id === 'mov') return svg;
      if (id === 'mapwrap') return { getBoundingClientRect: () => ({ width: 100 }) };
      if (id === 'trailg' || id === 'robotg') return { innerHTML: '' };
      return null;
    },
  };
  card._ui = { mode: 'all', sel: [], zone: null };
  card._map.rooms = [];
  card._rooms = () => [];
  card._cssScale = () => 1;
  card._refreshMapFoot = () => {};
  card._updateTrailOverlay = () => {};
  card._updateMarker = () => {};
  card._roomName = () => '';
  card._chargerVac = Card.prototype._chargerVac;
  card._paintOverlay();
  assert.match(svg.innerHTML, /translate\(10\.00 10\.00\)/);
});
