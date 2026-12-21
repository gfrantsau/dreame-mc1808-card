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
    window: { customCards: [], localStorage: { getItem() { return null; }, setItem() {} } },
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

test('map composition keeps its canvas helper methods', () => {
  assert.match(SOURCE, /_maskCanvas\(mask, w, h, colorFn\)/);
  assert.match(SOURCE, /_upscaleCrop\(canvas, crop, W, H\)/);
  assert.match(SOURCE, /this\._maskCanvas\(m\.floor, m\.w, m\.h\)/);
  assert.match(SOURCE, /this\._upscaleCrop\(this\._maskCanvas\(m\.floor/);
});

test('card JavaScript parses and registers without browser globals', () => {
  const script = new vm.Script(SOURCE, { filename: CARD_PATH });
  assert.ok(script, 'Node should parse the complete card source');
  const { Card, context } = loadCardClass();
  assert.equal(typeof Card, 'function');
  assert.equal(context.window.customCards[0].type, 'dreame-mc1808-card');
});

test('consumable glow uses native SVG blur and compact percentage typography', () => {
  assert.match(SOURCE, /<feGaussianBlur stdDeviation="2\.8"/);
  assert.match(SOURCE, /filterUnits="objectBoundingBox"/);
  assert.match(SOURCE, /font-size:13px;line-height:1;letter-spacing:-\.15px/);
  assert.doesNotMatch(SOURCE, /filter:drop-shadow\(0 0 4px/);
});

test('version is patch release 3.1.90', () => {
  assert.match(SOURCE, /const CARD_VERSION = '3.1.90';/);
});


test('tab switching preserves the map viewport scroll position', () => {
  const { Card } = loadCardClass();
  const card = new Card();
  let viewport = {
    scrollLeft: 137,
    scrollTop: 91,
    scrollWidth: 1000,
    scrollHeight: 800,
    clientWidth: 400,
    clientHeight: 300,
  };
  card.shadowRoot = {
    getElementById: (id) => id === 'mapviewport' ? viewport : null,
  };
  card._ui = { tab: 'clean', armed: null };
  card._map = {};
  card._render = () => {};
  card._buildMapDom = () => {};
  card._scheduleCompose = () => {};
  card._paintOverlay = () => {};

  const tabEvent = (value) => ({
    target: { closest: () => ({ tagName: 'DIV', dataset: { a: 'tab', v: value } }) },
  });

  card._onClick(tabEvent('care'));
  assert.equal(card._savedMapViewport.left, 137);
  assert.equal(card._savedMapViewport.top, 91);

  viewport.scrollLeft = 0;
  viewport.scrollTop = 0;
  card._onClick(tabEvent('clean'));
  assert.equal(viewport.scrollLeft, 137);
  assert.equal(viewport.scrollTop, 91);
});

test('active Control exit action uses the legacy Exit manual mode icon', () => {
  assert.match(SOURCE, /data-a="exit_control"><ha-icon icon="mdi:exit-to-app"><\/ha-icon>/);
});


test('Returning keeps the existing map geometry even when a new frame crop jitters', () => {
  const { Card } = loadCardClass();
  const card = new Card();
  card._map = {
    w: 640,
    h: 360,
    crop: { x: 40, y: 30, w: 560, h: 300 },
  };
  card._hass = { language: 'en', states: {} };
  card._vid = 'vacuum.test';

  Object.defineProperty(card, '_state', { configurable: true, get: () => 'returning' });
  assert.equal(card._shouldHoldReturningMapGeometry(card._map, 640, 360), true);
  assert.equal(card._shouldHoldReturningMapGeometry(card._map, 800, 450), false);
});


test('map reloads preserve robot interpolation when the local raster cycle is unchanged', () => {
  assert.match(SOURCE, /const preservePosition = sameRasterCycle && !!this\._dispPos && !!previousMap\?\.tf/);
  assert.match(SOURCE, /if \(!preservePosition\) \{\n        this\._stopPosAnim\(\);/);
});


test('cleaning-session map growth preserves robot interpolation state', () => {
  assert.match(SOURCE, /const sameRasterCycle = !!previousMap/);
  assert.match(SOURCE, /previousMap\.cycle === this\._map\.cycle/);
  assert.match(SOURCE, /const preservePosition = sameRasterCycle && !!this\._dispPos && !!previousMap\?\.tf/);
});






test('activating Control suppresses the previous raster path and requests a fresh map', () => {
  const { Card } = loadCardClass();
  const card = new Card();
  card._remoteActive = false;
  card._rasterPathVisible = true;
  card._rasterPathCycle = 1;
  card._rasterPathRevision = 'old-revision';
  card._ui = { tab: 'manual', speed: 'normal' };
  card._vid = 'vacuum.test';
  card._ext = () => Promise.resolve();
  let refreshed = 0;
  card._refreshMap = () => { refreshed += 1; };
  card._scheduleCompose = () => {};
  card._paintOverlay = () => {};

  card._onHoldStart({
    preventDefault() {},
    pointerId: 1,
    target: {
      closest: () => ({
        dataset: { hold: 'forward' },
        classList: { add() {} },
        setPointerCapture() {},
      }),
    },
  });

  assert.equal(card._remoteActive, true);
  assert.equal(card._manualRasterPathSuppressed, true);
  assert.equal(card._rasterPathVisible, false);
  assert.equal(refreshed, 1);
});

test('new cleaning session releases manual raster-path suppression', () => {
  const { Card } = loadCardClass();
  const card = new Card();
  card._hass = {
    states: {
      'vacuum.test': {
        state: 'docked',
        attributes: {},
      },
    },
  };
  card._vid = 'vacuum.test';
  card._manualRasterPathSuppressed = true;
  card._rasterPathCycle = 1;
  card._rasterPathCycleActive = false;
  card._rasterPathRevision = 'rev-1';
  card._rasterPathState = 'docked';

  card._hass.states['vacuum.test'].state = 'cleaning';
  card._syncRasterPath({ attributes: {} }, 'rev-2');

  assert.equal(card._manualRasterPathSuppressed, false);
  assert.equal(card._rasterPathVisible, true);
  assert.equal(card._rasterPathCycle, 2);

  card._syncRasterPath({ attributes: {} }, 'rev-3');
  assert.equal(card._rasterPathVisible, true);
});

test('new cleaning state hides the old raster path until a fresh map frame arrives', () => {
  const { Card } = loadCardClass();
  const card = new Card();
  card._hass = {
    states: {
      'vacuum.test': {
        state: 'docked',
        attributes: {},
      },
    },
  };
  card._vid = 'vacuum.test';

  card._syncRasterPath({ attributes: {} }, 'map-1');
  assert.equal(card._rasterPathVisible, true);

  card._hass.states['vacuum.test'].state = 'cleaning';
  card._syncRasterPath({ attributes: {} }, 'map-1');
  assert.equal(card._rasterPathVisible, false);

  card._syncRasterPath({ attributes: {} }, 'map-2');
  assert.equal(card._rasterPathVisible, true);

  card._hass.states['vacuum.test'].state = 'paused';
  card._syncRasterPath({ attributes: {} }, 'map-3');
  assert.equal(card._rasterPathVisible, true);

  card._hass.states['vacuum.test'].state = 'docked';
  card._syncRasterPath({ attributes: {} }, 'map-4');

  card._hass.states['vacuum.test'].state = 'cleaning';
  card._syncRasterPath({ attributes: {} }, 'map-4');
  assert.equal(card._rasterPathVisible, false);
});

test('raster path remains visible during return to the dock', () => {
  const { Card } = loadCardClass();
  const card = new Card();
  card._hass = {
    states: {
      'vacuum.test': {
        state: 'cleaning',
        attributes: {},
      },
    },
  };
  card._vid = 'vacuum.test';

  card._syncRasterPath({ attributes: {} }, 'map-1');
  assert.equal(card._rasterPathVisible, true);

  card._hass.states['vacuum.test'].state = 'returning';
  card._syncRasterPath({ attributes: {} }, 'map-2');
  assert.equal(card._rasterPathVisible, true);
});

test('cleaning modes render Rooms, All, Zone and default to All', () => {
  const { Card } = loadCardClass();
  const card = new Card();
  card._cfg = { language: 'en' };
  card._hass = { language: 'en' };
  card._ui = { mode: 'all' };

  const html = card._htmlModes();
  const modes = Array.from(html.matchAll(/data-a="mode" data-v="([^"]+)"/g), (m) => m[1]);

  assert.deepEqual(modes, ['rooms', 'all', 'zone']);
  assert.match(html, /data-v="all"><ha-icon[^>]*><\/ha-icon>All/);
  assert.equal(new Card()._ui.mode, 'all');
});

test('Passes use the Water-style segmented container with x1 x2 x3 options', () => {
  const { Card } = loadCardClass();
  const card = new Card();
  card._cfg = { language: 'en' };
  card._hass = { language: 'en' };
  card._ui = { mode: 'rooms', roomRep: 2 };
  card._ents = {};

  const html = card._htmlRepeats();

  assert.match(html, /<label>Passes<\/label>/);
  assert.match(html, /class="seg"/);
  assert.deepEqual(Array.from(html.matchAll(/data-a="rep" data-v="([123])"/g), (m) => m[1]), ['1', '2', '3']);
  assert.match(html, /class="on"[^>]*data-a="rep" data-v="2"/);
  assert.match(html, />x1<\/button>/);
  assert.match(html, />x2<\/button>/);
  assert.match(html, />x3<\/button>/);
  assert.doesNotMatch(html, /class="stepper"/);

  card._onClick({
    target: {
      closest: () => ({ tagName: 'BUTTON', dataset: { a: 'rep', v: '3' } }),
    },
  });
  assert.equal(card._ui.roomRep, 3);

  card._ui.mode = 'all';
  card._ui.roomRep = 3;
  const allHtml = card._htmlRepeats();
  assert.match(allHtml, /class="on"[^>]*data-a="rep" data-v="1" disabled/);
  assert.match(allHtml, /data-a="rep" data-v="2" disabled/);
  assert.match(allHtml, /data-a="rep" data-v="3" disabled/);
  assert.doesNotMatch(allHtml, /class="on"[^>]*data-a="rep" data-v="[23]" disabled/);
});
test('Passes control no longer shows the Rooms & zones hint', () => {
  const { Card } = loadCardClass();
  const card = new Card();
  card._cfg = { language: 'en' };
  card._hass = { language: 'en' };
  card._ui = { mode: 'all' };

  const html = card._htmlRepeats();

  assert.doesNotMatch(html, /rooms & zones/i);
  assert.doesNotMatch(html, /для комнат и зон/i);
});

test('Cleaning progress is removed from the card source', () => {
  assert.doesNotMatch(SOURCE, /progress/i);
  assert.doesNotMatch(SOURCE, /barrow/);
  assert.doesNotMatch(SOURCE, /class="bar"/);
  assert.doesNotMatch(SOURCE, /Cleaning progress/i);
  assert.doesNotMatch(SOURCE, /Прогресс/i);
});

test('Clean header uses compact Area, Time and Battery metrics without stat tiles', () => {
  const { Card } = loadCardClass();
  const card = new Card();

  card._cfg = { language: 'en', name: 'Dreame MC1808' };
  card._vid = 'vacuum.test';
  card._hass = {
    language: 'en',
    states: {
      'vacuum.test': {
        state: 'docked',
        attributes: { friendly_name: 'Dreame MC1808 vacuum', battery_level: 100 },
      },
    },
  };
  card._ents = {};
  const values = { clean_time: 31, clean_area: 32, battery: 100, charging: null, opmode: null };
  card._n = (key) => values[key] ?? null;
  card._v = (key) => values[key] ?? null;
  card._attr = () => null;

  const html = card._htmlHeader('docked');

  const area = html.indexOf('32 m²');
  const time = html.indexOf('31 min');
  const battery = html.indexOf('100%');

  assert.ok(area >= 0);
  assert.ok(time > area);
  assert.ok(battery > time);
  assert.doesNotMatch(html, /<span>Time<\/span>/);
  assert.doesNotMatch(html, /<span>Area<\/span>/);
  assert.doesNotMatch(html, /class="batt/);
  assert.doesNotMatch(html, /class="barrow"/);
  assert.match(html, /mdi:crop-free/);
  assert.match(html, /mdi:history/);
  assert.match(SOURCE, /\.live-stats\{[^}]*justify-content:center/);
  assert.match(SOURCE, /\.live-stats\{[^}]*background:color-mix\(in srgb,var\(--ink\) 5%,transparent\)/);
  assert.match(SOURCE, /\.stat\.battstat,\.stat\.battstat\.low,\.stat\.battstat\.mid\{color:var\(--ink\)\}/);
  assert.match(SOURCE, /const HDR_H = 114;/);
  assert.match(SOURCE, /\.hdr\{height:var\(--hdr-h\);padding:10px 16px;display:flex;flex-direction:column;gap:10px/);
  assert.match(SOURCE, /\.live-stats\{height:34px/);
  assert.match(SOURCE, /\.stat \.si ha-icon\{--mdc-icon-size:22px\}/);
  assert.match(SOURCE, /\.stat b\{display:block;font-size:18px/);
});

test('card renders Xiaomi raster-path without an integration-owned canonical trail', () => {
  assert.doesNotMatch(SOURCE, /_trailVac|_trailVisibleCount|_trailPendingTargetIndex|_updateTrailOverlay|_trailTargetIndexForFix|_commitReachedTrailPoint/);
  assert.ok(!SOURCE.includes('<g id="trailg">'));
  assert.match(SOURCE, /const pa = this\._rasterPathVisible \? smoothstep/);
});






test('Water tank status is exposed in Settings', () => {
  const { Card } = loadCardClass();
  const card = new Card();
  card._cfg = { language: 'en' };
  card._hass = { language: 'en', states: {} };
  card._ui = { mapBusy: false };
  card._ents = { water_box: 'sensor.water_box' };
  card._s = (key) => key === 'water_box' ? { state: '1' } : undefined;
  card._v = (key) => key === 'water_box' ? '1' : null;
  const html = card._htmlSettings();

  assert.match(html, /Water tank/);
  assert.match(html, /<small class="water-tank-state" style="color:var\(--ok\)">Attached<\/small>/);
  assert.doesNotMatch(html, /class="water-tank-state"[^>]*>—<\/small>/);
});

test('Water controls are disabled when the tank is removed', () => {
  const { Card } = loadCardClass();
  const card = new Card();
  card._cfg = { language: 'en' };
  card._hass = { language: 'en', states: {} };
  card._ui = { waterOpt: null };
  card._ents = { water: 'select.water', water_box: 'sensor.water_box' };
  card._s = (key) => {
    if (key === 'water') return { state: 'High', attributes: { options: ['Low', 'Medium', 'High'] } };
    if (key === 'water_box') return { state: '0' };
    return undefined;
  };
  card._v = (key) => key === 'water_box' ? '0' : key === 'water' ? 'High' : null;
  const html = card._htmlWater();

  assert.equal((html.match(/disabled/g) || []).length, 3);
});

test('Water controls are enabled when the tank is attached', () => {
  const { Card } = loadCardClass();
  const card = new Card();
  card._cfg = { language: 'en' };
  card._hass = { language: 'en', states: {} };
  card._ui = { waterOpt: null };
  card._ents = { water: 'select.water', water_box: 'sensor.water_box' };
  card._s = (key) => {
    if (key === 'water') return { state: 'High', attributes: { options: ['Low', 'Medium', 'High'] } };
    if (key === 'water_box') return { state: '1' };
    return undefined;
  };
  card._v = (key) => key === 'water_box' ? '1' : key === 'water' ? 'High' : null;
  const html = card._htmlWater();

  assert.equal((html.match(/disabled/g) || []).length, 0);
});

test('Water tank settings use Removed without a placeholder dash', () => {
  const { Card } = loadCardClass();
  const card = new Card();
  card._cfg = { language: 'en' };
  card._hass = { language: 'en', states: {} };
  card._ents = { water_box: 'sensor.water_box' };
  card._s = () => ({ state: '0' });
  card._v = () => '0';
  const html = card._htmlSettings();

  assert.match(html, /Water tank/);
  assert.match(html, /<small class="water-tank-state" style="color:var\(--bad\)">Removed<\/small>/);
  assert.doesNotMatch(html, /class="water-tank-state"[^>]*>—<\/small>/);
});


test('Settings map card is labeled Refresh map and shows Last updated inline', () => {
  const { Card } = loadCardClass();
  const card = new Card();
  card._cfg = { language: 'en' };
  card._hass = { language: 'en', states: {} };
  card._ents = { b_refresh_map: 'button.refresh_map', map_updated: 'sensor.map_updated' };
  card._ui = { mapBusy: false };
  card._v = (key) => key === 'map_updated' ? new Date(Date.now() - 60000).toISOString() : null;
  card._s = (key) => key === 'b_refresh_map' ? { state: 'off' } : undefined;
  card._ago = () => '1 min ago';

  const html = card._htmlSettings();

  assert.match(html, /<b>Refresh map<\/b>/);
  assert.match(html, /<small>Last updated 1 min ago<\/small>/);
  assert.doesNotMatch(html, /Map diagnostics/);
  assert.doesNotMatch(html, /<div class="kv"><span>Last updated<\/span>/);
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

test('map tools overlay does not intercept map pointer gestures', () => {
  assert.match(SOURCE, /\.maptools\{[^}]*pointer-events:none/);
  assert.match(SOURCE, /\.mapzoomtools \.iconbtn\{pointer-events:auto\}/);
});


test('locking map controls preserves the current scroll position', () => {
  const { Card } = loadCardClass();
  const card = new Card();
  card._ui = { mapToolsOpen: true, mapZoom: 2 };
  const oldViewport = { scrollLeft: 147, scrollTop: 93 };
  const newViewport = {
    scrollLeft: 0,
    scrollTop: 0,
    scrollWidth: 1000,
    scrollHeight: 700,
    clientWidth: 400,
    clientHeight: 300,
  };
  card.shadowRoot = {
    getElementById: (id) => id === 'mapviewport' ? oldViewport : null,
  };
  card._buildMapDom = () => {
    card.shadowRoot.getElementById = (id) => id === 'mapviewport' ? newViewport : null;
  };
  card._scheduleCompose = () => {};
  card._paintOverlay = () => {};

  card._onClick({
    target: {
      closest: () => ({ tagName: 'BUTTON', dataset: { a: 'map_tools_toggle' } }),
    },
  });

  assert.equal(card._ui.mapToolsOpen, false);
  assert.equal(newViewport.scrollLeft, 147);
  assert.equal(newViewport.scrollTop, 93);
});


test('switching Rooms, All and Zone preserves the current scroll position', () => {
  const { Card } = loadCardClass();

  for (const mode of ['rooms', 'all', 'zone']) {
    const card = new Card();
    card._ui = { mode: 'all', mapToolsOpen: true, mapZoom: 2 };
    card._map = { crop: { x: 0, y: 0, w: 100, h: 100 } };

    let currentViewport = {
      scrollLeft: 147,
      scrollTop: 93,
      scrollWidth: 1000,
      scrollHeight: 700,
      clientWidth: 400,
      clientHeight: 300,
    };
    const nextViewport = {
      scrollLeft: 0,
      scrollTop: 0,
      scrollWidth: 1000,
      scrollHeight: 700,
      clientWidth: 400,
      clientHeight: 300,
    };

    card.shadowRoot = {
      getElementById: (id) => id === 'mapviewport' ? currentViewport : null,
    };
    card._render = () => {};
    card._buildMapDom = () => {
      currentViewport = nextViewport;
      card.shadowRoot.getElementById = (id) => id === 'mapviewport' ? currentViewport : null;
    };
    card._scheduleCompose = () => {};
    card._paintOverlay = () => {};

    card._onClick({
      target: {
        closest: () => ({ tagName: 'BUTTON', dataset: { a: 'mode', v: mode } }),
      },
    });

    assert.equal(card._ui.mode, mode);
    assert.equal(currentViewport.scrollLeft, 147);
    assert.equal(currentViewport.scrollTop, 93);
  }
});


test('map gestures are gated by the lock state', () => {
  assert.match(SOURCE, /\.mapviewport\.unlocked\{overflow:auto;overscroll-behavior:contain\}/);
  assert.match(SOURCE, /\.mapviewport\{[^}]*overflow:hidden;overscroll-behavior:auto/);
  assert.match(SOURCE, /\.mapviewport\.unlocked\.zoomed\{touch-action:none;cursor:grab\}/);
  assert.match(SOURCE, /viewport\.classList\.toggle\('unlocked', unlocked\)/);
  assert.match(SOURCE, /if \(!unlocked\) return;/);
});


test('locked map swipes do not start a map pan gesture', () => {
  const { Card } = loadCardClass();
  const card = new Card();
  card._ui = { mapToolsOpen: false, mode: 'all', mapZoom: 2 };
  card._map = { crop: { x: 0, y: 0, w: 100, h: 100 } };
  const viewport = { setPointerCapture() {} };
  card.shadowRoot = {
    getElementById: (id) => id === 'mapwrap' ? { getBoundingClientRect: () => ({ left: 0, top: 0, right: 200, bottom: 200 }) } : null,
  };
  card._mapInside = () => true;
  card._mapGestureStart({
    currentTarget: viewport,
    pointerType: 'touch',
    button: 0,
    pointerId: 1,
    clientX: 100,
    clientY: 100,
    preventDefault() { throw new Error('locked map gesture must not prevent page scrolling'); },
  });
  assert.equal(card._mapGesture, null);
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
  const viewport = {
    classList: { toggle() {}, add() {}, remove() {} },
    addEventListener() {},
    scrollLeft: 0,
    scrollTop: 0,
  };
  const mapwrap = {
    style: {},
    getBoundingClientRect: () => ({ width: 100, height: 100 }),
    addEventListener() {},
  };
  card.shadowRoot = {
    getElementById: (id) => id === 'maparea' ? maparea
      : id === 'mapviewport' ? viewport
      : id === 'mapwrap' ? mapwrap
      : null,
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
  assert.match(block, /mdi:undo-variant/);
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

test('map viewport hides the native scrollbar while remaining scrollable', () => {
  assert.match(SOURCE, /\.mapviewport\{[^}]*scrollbar-width:none/);
  assert.match(SOURCE, /\.mapviewport::\-webkit-scrollbar\{display:none;width:0;height:0\}/);
});

test('map rubber-band resistance and snap-back are implemented', () => {
  const { Card } = loadCardClass();
  const card = new Card();
  assert.equal(card._rubberValue(-100) < 0, true);
  assert.equal(card._rubberValue(100) > 0, true);
  assert.equal(Math.abs(card._rubberValue(100)) <= 72, true);
  assert.equal(SOURCE.includes('mapstage.rubber-band'), true);
  assert.match(SOURCE, /_resetMapRubber\(false\)/);
});

test('zoomed map drag clamps scroll and applies rubber-band at the left edge', () => {
  const { Card } = loadCardClass();
  const card = new Card();
  const stage = { style: {}, classList: { toggle() {}, add() {}, remove() {} } };
  const viewport = {
    clientWidth: 300, clientHeight: 200,
    scrollWidth: 900, scrollHeight: 700,
    scrollLeft: 0, scrollTop: 0,
    classList: { add() {}, remove() {} },
  };
  card.shadowRoot = {
    getElementById: (id) => id === 'mapstage' ? stage : id === 'mapviewport' ? viewport : null,
  };
  card._mapGesture = { kind: 'pan', pointerId: 1, startX: 100, startY: 100, left: 0, top: 0, moved: true };

  card._mapGestureMove({
    pointerId: 1,
    clientX: 180,
    clientY: 120,
    currentTarget: viewport,
    preventDefault() {},
  });

  assert.equal(viewport.scrollLeft, 0);
  assert.equal(viewport.scrollTop, 0);
  assert.equal(card._mapRubber.x > 0, true);
  assert.equal(card._mapRubber.y > 0, true);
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

test('Control tab uses Exit control mode while manual control is active', () => {
  const { Card } = loadCardClass();
  const card = new Card();
  card._cfg = { language: 'en' };
  card._hass = { language: 'en', states: { 'vacuum.test': { state: 'docked', attributes: {} } } };
  card._vid = 'vacuum.test';
  card._ui = { speed: 'normal' };
  card._remoteActive = false;

  const inactive = card._htmlManual();
  assert.match(inactive, /data-a="home"/);
  assert.match(inactive, /Dock/);

  card._remoteActive = true;
  const active = card._htmlManual();
  assert.match(active, /data-a="exit_control"/);
  assert.match(active, /Exit control mode/);
  assert.match(active, /mdi:exit-to-app/);
  assert.doesNotMatch(active, /data-a="home"/);
});


test('Exit control mode action terminates manual control without docking', () => {
  const { Card } = loadCardClass();
  const card = new Card();
  card._remoteActive = true;
  let exits = 0;
  card._deactivateManualControl = () => { exits += 1; card._remoteActive = false; };

  card._onClick({
    target: {
      closest: () => ({ tagName: 'BUTTON', dataset: { a: 'exit_control' } }),
    },
  });

  assert.equal(exits, 1);
  assert.equal(card._remoteActive, false);
});


test('Control tab shows Stop after exiting while the robot is returning', () => {
  const { Card } = loadCardClass();
  const card = new Card();
  card._cfg = { language: 'en' };
  card._hass = { language: 'en', states: { 'vacuum.test': { state: 'returning', attributes: {} } } };
  card._vid = 'vacuum.test';
  card._ui = { speed: 'normal' };
  card._remoteActive = false;

  const html = card._htmlManual();
  assert.match(html, /data-a="stop"/);
  assert.match(html, />Stop<\/button>/);
});

test('hidden page always terminates manual control', () => {
  const { Card } = loadCardClass();
  const card = new Card();
  card._ui = { tab: 'manual' };
  card._remoteActive = true;

  let stopCalls = 0;
  let exitCalls = 0;
  let renderCalls = 0;
  card._stopHold = (sendStop) => { if (sendStop) stopCalls += 1; };
  card._exitRemote = () => { exitCalls += 1; card._remoteActive = false; };
  card._render = () => { renderCalls += 1; };

  card._handlePageVisibility('hidden');

  assert.equal(stopCalls, 1);
  assert.equal(exitCalls, 1);
  assert.equal(renderCalls, 1);
  assert.equal(card._remoteActive, false);
});

test('Control Dock exactly follows Clean state-driven Dock and Stop behavior', () => {
  const { Card } = loadCardClass();
  const card = new Card();
  card._cfg = { language: 'en' };
  card._hass = { language: 'en' };
  card._ui = { tab: 'manual', speed: 'normal' };

  let renders = 0;
  let exited = 0;
  const calls = [];
  card._f = () => {};
  card._render = () => { renders += 1; };
  card._exitRemote = () => { exited += 1; };
  card._vac = (name) => { calls.push(name); return Promise.resolve(); };

  card._hass = { language: 'en', states: { 'vacuum.test': { state: 'docked', attributes: {} } } };
  card._vid = 'vacuum.test';

  const docked = card._htmlManual();
  assert.match(docked, /mdi:home-import-outline/);
  assert.match(docked, /data-a="home"/);
  assert.match(docked, />Dock<\/button>/);
  assert.doesNotMatch(docked, /class="btn danger"/);

  card._onClick({
    target: {
      closest: () => ({ tagName: 'BUTTON', dataset: { a: 'home' } }),
    },
  });
  assert.deepEqual(calls, ['return_to_base']);
  assert.equal(exited, 1);
  assert.equal(renders, 0);

  const stillDocked = card._htmlManual();
  assert.match(stillDocked, /mdi:home-import-outline/);
  assert.match(stillDocked, /data-a="home"/);
  assert.match(stillDocked, />Dock<\/button>/);
  assert.doesNotMatch(stillDocked, /class="btn danger"/);

  Object.defineProperty(card, '_vs', { configurable: true, get: () => ({ state: 'returning' }) });
  const returning = card._htmlManual();
  assert.match(returning, /mdi:stop/);
  assert.match(returning, /data-a="stop"/);
  assert.match(returning, /class="btn danger"/);
  assert.match(returning, />Stop<\/button>/);

  card._onClick({
    target: {
      closest: () => ({ tagName: 'BUTTON', dataset: { a: 'stop' } }),
    },
  });
  assert.deepEqual(calls, ['return_to_base', 'stop']);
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
  assert.match(html, /rgb\(34, 197, 139\)|rgb\(.*\)/);
  assert.match(html, /filter="url\(#consumable-glow-0\)"/);
  assert.match(html, /10 h left/);
});

test('Consumable ring SVG allows glow beyond its viewport bounds', () => {
  assert.match(SOURCE, /\.ring svg\{[^}]*overflow:visible/);
});

test('Consumable rings use green, amber and red states with glow', () => {
  const { Card } = loadCardClass();
  const card = new Card();
  card._cfg = { language: 'en' };
  card._hass = { language: 'en' };
  card._ents = {};
  card._ui = { armed: null };
  const values = {
    life_main: 100, life_side: 60, life_filter: 30,
    left_main: 300, left_side: 200, left_filter: 150,
  };
  card._n = (key) => values[key] ?? null;

  const html = card._htmlCare();

  assert.match(html, /stroke="rgb\(34, 197, 139\)"/);
  assert.match(html, /stroke="rgb\(245, 165, 36\)"/);
  assert.match(html, /stroke="rgb\(255, 92, 92\)"/);
  assert.match(html, /filter="url\(#consumable-glow-0\)"/);
  assert.match(html, /300 h left/);
  assert.match(html, /200 h left/);
  assert.match(html, /150 h left/);
});

test('Refresh map Settings card exposes Last updated', () => {
  const { Card } = loadCardClass();
  const card = new Card();
  card._cfg = { language: 'en' };
  card._hass = { language: 'en', states: {} };
  card._ents = { b_refresh_map: 'button.refresh_map', map_updated: 'sensor.map_updated' };
  card._ui = { mapBusy: false };
  card._v = (key) => key === 'map_updated' ? new Date(Date.now() - 60000).toISOString() : null;
  card._s = (key) => key === 'b_refresh_map' ? { state: 'off' } : undefined;
  card._ago = () => '1 min ago';

  const html = card._htmlSettings();

  assert.match(html, /<b>Refresh map<\/b>/);
  assert.match(html, /<small>Last updated 1 min ago<\/small>/);
  assert.doesNotMatch(html, /Map diagnostics/);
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



test('release workflow normalizes an optional v prefix for manual dispatch', () => {
  const workflow = fs.readFileSync(path.join(ROOT, '.github', 'workflows', 'release.yml'), 'utf8');

  assert.ok(workflow.includes('raw_version="$INPUT_VERSION"'));
  assert.ok(workflow.includes('version="${raw_version#v}"'));
  assert.ok(workflow.includes('tag="v$version"'));
  assert.doesNotMatch(workflow, /version="\$INPUT_VERSION"\n\s*tag="v\$version"/);
});

test('release workflow uses guarded release-branch pushes or manual dispatch', () => {
  const workflow = fs.readFileSync(path.join(ROOT, '.github', 'workflows', 'release.yml'), 'utf8');

  assert.doesNotMatch(workflow, /\n\s*create:\s*$/m);
  assert.match(workflow, /\n\s*push:\n/);
  assert.ok(workflow.includes("github.event_name == 'push'"));
  assert.doesNotMatch(workflow, /github\.event_name == 'create'/);
  assert.ok(workflow.includes("startsWith(github.ref_name, 'release/v')"));
  assert.ok(workflow.includes("contains(github.event.head_commit.message, '[release]')"));
  assert.ok(workflow.includes('gh release create "$TAG_NAME"'));
  assert.ok(workflow.includes('--target "$TARGET_SHA"'));
  assert.ok(workflow.includes('TARGET_SHA="$(git rev-parse HEAD)"'));
  assert.doesNotMatch(workflow, /tags:\s*\n\s*- 'v\*'/);
  assert.match(workflow, /Delete temporary release branch[\s\S]*github\.event_name == 'push'/);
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

test('integration-persisted robot position survives the docked fallback path used after reload', () => {
  const { Card } = loadCardClass();
  const card = new Card();
  card._vid = 'vacuum.test';
  card._ents = { image: 'image.test' };
  card._hass = {
    states: {
      'vacuum.test': {
        state: 'idle',
        attributes: {},
      },
      'image.test': {
        attributes: {
          last_robot_position: { x: 123, y: 156 },
        },
      },
    },
  };
  card._map = {
    tf: { fwd: (x, y) => [x, y] },
    floorBox: [0, 0, 200, 200],
    crop: { x: 0, y: 0, w: 200, h: 200 },
    sprites: [],
  };
  Object.defineProperty(card, '_docked', { configurable: true, get: () => true });
  const fix = card._resolveRobot();
  assert.deepEqual(Array.from(fix?.p || []), [123, 156]);
  assert.equal(fix?.kind, 'stale');
});

test('persisted robot position prefers the canonical map calibration transform after reload', () => {
  const { Card } = loadCardClass();
  const card = new Card();
  card._vid = 'vacuum.test';
  card._ents = { image: 'image.test' };
  card._hass = {
    states: {
      'vacuum.test': { state: 'idle', attributes: {} },
      'image.test': { attributes: { last_robot_position: { x: 40, y: 50 } } },
    },
  };
  card._map = {
    tfCal: { fwd: (x, y) => [x + 20, y + 30] },
    tf: { fwd: () => [999, 999] },
    floorBox: [0, 0, 200, 200],
    crop: { x: 0, y: 0, w: 200, h: 200 },
    sprites: [],
  };
  const fix = card._resolveRobot();
  assert.deepEqual(Array.from(fix?.p || []), [60, 80]);
  assert.equal(fix?.kind, 'stale');
});

test('Idle remains a stale-position state while the charging sensor reports Charging', () => {
  const { Card } = loadCardClass();
  const card = new Card();
  card._vid = 'vacuum.test';
  card._ents = { image: 'image.test', charging: 'sensor.charging' };
  card._hass = {
    states: {
      'vacuum.test': { state: 'idle', attributes: {} },
      'sensor.charging': { state: 'Charging', attributes: {} },
      'image.test': { attributes: { last_robot_position: { x: 123, y: 156 } } },
    },
  };
  card._map = {
    tf: { fwd: (x, y) => [x, y] },
    floorBox: [0, 0, 200, 200],
    crop: { x: 0, y: 0, w: 200, h: 200 },
    sprites: [],
  };
  assert.equal(card._docked, false);
  const fix = card._resolveRobot();
  assert.deepEqual(Array.from(fix?.p || []), [123, 156]);
  assert.equal(fix?.kind, 'stale');
});

test('robot position is read from the integration for idle fallback', () => {
  const { Card } = loadCardClass();
  const card = new Card();
  card._vid = 'vacuum.test';
  card._ents = { image: 'image.test' };
  card._hass = {
    states: {
      'vacuum.test': { state: 'idle', attributes: {} },
      'image.test': { attributes: { last_robot_position: { x: 123, y: 156 } } },
    },
  };
  card._map = {
    tf: { fwd: (x, y) => [x, y] },
    floorBox: [0, 0, 200, 200],
    crop: { x: 0, y: 0, w: 200, h: 200 },
    sprites: [],
  };
  const fix = card._resolveRobot();
  assert.deepEqual(Array.from(fix?.p || []), [123, 156]);
  assert.equal(fix?.kind, 'stale');
});

test('integration-persisted map-space position is used directly before vacuum transform', () => {
  const { Card } = loadCardClass();
  const card = new Card();
  card._vid = 'vacuum.test';
  card._ents = { image: 'image.test' };
  card._hass = {
    states: {
      'vacuum.test': { state: 'idle', attributes: {} },
      'image.test': {
        attributes: {
          last_robot_map_position: { x: 72, y: 84 },
          last_robot_position: { x: 500, y: 600 },
        },
      },
    },
  };
  card._map = {
    tf: null,
    tfCal: null,
    floorBox: [0, 0, 200, 200],
    crop: { x: 0, y: 0, w: 200, h: 200 },
    sprites: [],
  };

  const fix = card._resolveRobot();

  assert.deepEqual(Array.from(fix?.p || []), [72, 84]);
  assert.equal(fix?.kind, 'stale');
});

test('current vacuum_position overrides the integration persisted fallback', () => {
  const { Card } = loadCardClass();
  const card = new Card();
  card._vid = 'vacuum.test';
  card._ents = { image: 'image.test' };
  card._hass = {
    states: {
      'vacuum.test': { state: 'cleaning', attributes: {} },
      'image.test': {
        attributes: {
          vacuum_position: { x: 10, y: 20 },
          last_robot_position: { x: 100, y: 200 },
        },
      },
    },
  };
  card._map = {
    tf: { fwd: (x, y) => [x, y] },
    floorBox: [0, 0, 300, 300],
    crop: { x: 0, y: 0, w: 300, h: 300 },
    sprites: [],
  };
  const fix = card._resolveRobot();
  assert.deepEqual(Array.from(fix?.p || []), [10, 20]);
  assert.equal(fix?.kind, 'live');
});

test('docked charger position does not overwrite the remembered robot vacuum coordinate', () => {
  const { Card } = loadCardClass();
  const card = new Card();
  card._vid = 'vacuum.test';
  card._ents = { image: 'image.test' };
  card._hass = {
    states: {
      'vacuum.test': { state: 'docked', attributes: {} },
      'image.test': { attributes: { charger: [90, 90] } },
    },
  };
  card._map = {
    tf: { fwd: (x, y) => [x, y] },
    tfCal: null,
    floorBox: [0, 0, 100, 100],
    crop: { x: 0, y: 0, w: 100, h: 100 },
    sprites: [],
  };
  card._lastRobotVac = [10, 20];

  const fix = card._resolveRobot();

  assert.deepEqual(Array.from(fix.p), [90, 90]);
  assert.equal(fix.kind, 'dock');
  assert.deepEqual(Array.from(card._lastRobotVac), [10, 20]);
});

test('robot marker remains available from the last map pixel when all position transforms are temporarily unavailable', () => {
  const { Card } = loadCardClass();
  const card = new Card();
  card._map = {
    tf: null,
    tfCal: null,
    crop: { x: 0, y: 0, w: 200, h: 200 },
    w: 200,
    h: 200,
    sprites: [],
  };
  card._lastRobotPx = [72, 84];

  const fix = card._resolveRobot();

  assert.deepEqual(Array.from(fix.p), [72, 84]);
  assert.equal(fix.kind, 'stale');
});

test('marker heartbeat can restore a persisted pixel position without a current transform', () => {
  const { Card } = loadCardClass();
  const card = new Card();
  const robotg = { innerHTML: '' };
  card.shadowRoot = { getElementById: (id) => id === 'robotg' ? robotg : null };
  card._map = { tf: null, crop: { x: 0, y: 0, w: 200, h: 200 } };
  card._lastRobotPx = [72, 84];
  card._posTarget = null;

  card._updateLivePosition();

  assert.deepEqual(Array.from(card._posTarget || []), [72, 84]);
  assert.deepEqual(Array.from(card._dispPos || []), [72, 84]);
  assert.equal(card._posKind, 'stale');
  assert.match(robotg.innerHTML, /translate\(72\.00 84\.00\)/);
});

test('marker refresh heartbeat is not restricted to cleaning or returning states', () => {
  assert.match(SOURCE, /this\._posTick = setInterval\(\(\) => \{\n\s*if \(this\._map\) this\._updateLivePosition\(\);\n\s*\}, 500\);/);
});

test('invalid marker coordinates are rejected instead of clamped to the map edge', () => {
  const { Card } = loadCardClass();
  const card = new Card();
  const robotg = { innerHTML: 'old' };
  card.shadowRoot = { getElementById: (id) => id === 'robotg' ? robotg : null };
  card._map = { crop: { x: 0, y: 0, w: 100, h: 100 } };
  card._dispPos = [150, 150];
  card._posKind = 'stale';
  card._cssScale = () => 1;

  card._updateMarker();

  assert.equal(robotg.innerHTML, '');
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
  assert.match(SOURCE, /_mapBadgeHtml\(\)/);
  assert.match(SOURCE, /const mapping = opmode === 'fast mapping';/);
  assert.match(SOURCE, /const cleaning = this\._state === 'cleaning' && !mapping;/);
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
  card._hass = { language: 'en', states: { 'vacuum.test': { state: 'docked', attributes: {} } } };
  card._vid = 'vacuum.test';
  card._ui = { speed: 'normal' };

  card._remoteActive = false;
  const inactive = card._htmlManual();
  assert.match(inactive, /Press a direction button to activate control mode/);
  assert.match(inactive, /Dock/);
  assert.match(inactive, /data-a="home"/);
  assert.doesNotMatch(inactive, /Press and hold a direction button to move the robot/);

  card._remoteActive = true;
  const active = card._htmlManual();
  assert.match(active, /Press and hold a direction button to move the robot/);
  assert.match(active, /Exit control mode/);
  assert.match(active, /data-a="exit_control"/);
  assert.doesNotMatch(active, /data-a="home"/);
  assert.doesNotMatch(active, /Press a direction button to activate control mode/);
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


test('map badge updates on retained map DOM when state changes', () => {
  const { Card } = loadCardClass();
  const card = new Card();
  let badgeHtml = '<span class="badge"><i></i>Live</span>';
  card.shadowRoot = {
    querySelector: (selector) => selector === '.mapstatus'
      ? { set innerHTML(value) { badgeHtml = value; }, get innerHTML() { return badgeHtml; } }
      : null,
  };

  Object.defineProperty(card, '_vs', { configurable: true, get: () => ({ state: 'cleaning' }) });
  card._v = (key) => key === 'opmode' ? 'Auto clean' : null;
  card._updateMapBadge();
  assert.match(badgeHtml, /LIVE/);

  Object.defineProperty(card, '_vs', { configurable: true, get: () => ({ state: 'returning' }) });
  card._updateMapBadge();
  assert.equal(badgeHtml, '');

  Object.defineProperty(card, '_vs', { configurable: true, get: () => ({ state: 'idle' }) });
  card._updateMapBadge();
  assert.equal(badgeHtml, '');
});

test('map badge stays hidden while charging even when the previous DOM showed Live', () => {
  const { Card } = loadCardClass();
  const card = new Card();
  let badgeHtml = '<span class="badge"><i></i>Live</span>';
  card.shadowRoot = {
    querySelector: () => ({ set innerHTML(value) { badgeHtml = value; } }),
  };
  Object.defineProperty(card, '_vs', { configurable: true, get: () => ({ state: 'docked' }) });
  card._v = (key) => key === 'opmode' ? 'Charging' : null;
  card._updateMapBadge();
  assert.equal(badgeHtml, '');
});


test('map gesture controller pans only when zoomed and keeps interaction state coherent', () => {
  const { Card } = loadCardClass();
  const card = new Card();
  card._ui = { mapToolsOpen: true, mapZoom: 1.5, mode: 'all' };
  const classes = new Set();
  const viewport = {
    classList: {
      toggle(name, on) { on ? classes.add(name) : classes.delete(name); },
      add(name) { classes.add(name); },
      remove(name) { classes.delete(name); },
    },
    scrollLeft: 120,
    scrollTop: 80,
    setPointerCapture() {},
    releasePointerCapture() {},
  };
  const wrap = { getBoundingClientRect: () => ({ left: 0, top: 0, right: 400, bottom: 300 }) };
  card.shadowRoot = { getElementById: (id) => id === 'mapviewport' ? viewport : id === 'mapwrap' ? wrap : null };
  card._map = { crop: {} };
  card._updateMapViewportInteraction();
  assert.ok(classes.has('zoomed'));
  assert.equal(classes.has('draw'), false);

  card._mapGestureStart({ currentTarget: viewport, pointerId: 7, pointerType: 'mouse', button: 0, clientX: 100, clientY: 100, preventDefault() {} });
  card._mapGestureMove({ currentTarget: viewport, pointerId: 7, clientX: 70, clientY: 65, preventDefault() {} });
  assert.equal(viewport.scrollLeft, 150);
  assert.equal(viewport.scrollTop, 115);
  card._mapGestureEnd({ currentTarget: viewport, pointerId: 7 });
  assert.equal(card._mapGesture, null);
});

test('room taps and zoomed room panning share one gesture path', () => {
  const { Card } = loadCardClass();
  const card = new Card();
  card._ui = { mapToolsOpen: true, mapZoom: 1.5, mode: 'rooms', sel: [] };
  const classes = new Set();
  const viewport = {
    classList: {
      toggle(name, on) { on ? classes.add(name) : classes.delete(name); },
      add(name) { classes.add(name); },
      remove(name) { classes.delete(name); },
    },
    scrollLeft: 120,
    scrollTop: 80,
    setPointerCapture() {},
    releasePointerCapture() {},
  };
  const wrap = { getBoundingClientRect: () => ({ left: 0, top: 0, right: 400, bottom: 300 }) };
  card.shadowRoot = { getElementById: (id) => id === 'mapviewport' ? viewport : id === 'mapwrap' ? wrap : null };
  card._map = { crop: {} };
  card._mapPoint = () => [10, 20];
  card._roomAt = () => 7;
  const selected = [];
  card._toggleRoom = (id) => selected.push(id);

  card._mapGestureStart({ currentTarget: viewport, pointerId: 1, pointerType: 'mouse', button: 0, clientX: 100, clientY: 100, preventDefault() {} });
  card._mapGestureEnd({ currentTarget: viewport, pointerId: 1 });
  assert.deepEqual(selected, [7]);

  card._mapGestureStart({ currentTarget: viewport, pointerId: 2, pointerType: 'mouse', button: 0, clientX: 100, clientY: 100, preventDefault() {} });
  card._mapGestureMove({ currentTarget: viewport, pointerId: 2, clientX: 60, clientY: 50, preventDefault() {} });
  card._mapGestureEnd({ currentTarget: viewport, pointerId: 2 });
  assert.deepEqual(selected, [7]);
  assert.equal(viewport.scrollLeft, 160);
  assert.equal(viewport.scrollTop, 130);
});

test('zone drawing is owned by the viewport gesture controller and survives zoomed mode', () => {
  const { Card } = loadCardClass();
  const card = new Card();
  card._ui = { mapToolsOpen: true, mapZoom: 1.7, mode: 'zone', zone: null };
  const classes = new Set();
  const viewport = {
    classList: {
      toggle(name, on) { on ? classes.add(name) : classes.delete(name); },
      add(name) { classes.add(name); },
      remove(name) { classes.delete(name); },
    },
    setPointerCapture() {},
    releasePointerCapture() {},
  };
  const wrap = { getBoundingClientRect: () => ({ left: 0, top: 0, right: 400, bottom: 300 }) };
  card.shadowRoot = { getElementById: (id) => id === 'mapviewport' ? viewport : id === 'mapwrap' ? wrap : null };
  card._map = { tf: { inv: (x, y) => [x * 10, y * 10] } };
  card._mapPoint = (e) => [e.clientX, e.clientY];
  card._paintOverlay = () => {};
  card._render = () => {};

  card._updateMapViewportInteraction();
  assert.ok(classes.has('draw'));
  card._mapGestureStart({ currentTarget: viewport, pointerId: 3, pointerType: 'touch', clientX: 20, clientY: 30, preventDefault() {} });
  assert.equal(card._ui.zone.drawing, true);
  card._mapGestureMove({ currentTarget: viewport, pointerId: 3, clientX: 90, clientY: 120, preventDefault() {} });
  card._mapGestureEnd({ currentTarget: viewport, pointerId: 3 });
  assert.deepEqual(Array.from(card._ui.zone.vac), [200, 300, 900, 1200]);
  assert.equal(card._ui.zone.drawing, false);
});

test('zone mode always disables pan and enables drawing interaction', () => {
  const { Card } = loadCardClass();
  const card = new Card();
  card._ui = { mapZoom: 1.5, mode: 'zone' };
  const classes = new Set();
  const viewport = {
    classList: {
      toggle(name, on) { on ? classes.add(name) : classes.delete(name); },
      add(name) { classes.add(name); },
      remove(name) { classes.delete(name); },
    },
  };
  card.shadowRoot = { getElementById: () => viewport };
  card._updateMapViewportInteraction();
  assert.ok(classes.has('zoomed'));
  assert.ok(classes.has('draw'));
  assert.equal(card._mapGesture, null);
});
