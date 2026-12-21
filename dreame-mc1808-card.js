/*!
Dreame MC1808 Card v3.1.74 — Lovelace card for "Dreame MC1808 Card"
https://github.com/gfrantsau/dreame-mc1808-card

v3.1.86
• Switching between Rooms, All and Zone preserves the current map scroll position.
• Map scrolling/panning is available only while the map lock is open; while locked, swipes pass through to page scrolling.

v3.1.81
• Refined the Water tank Settings block to match the compact Settings card layout.
• The block now shows only Water tank and the current Attached / Removed state, with no placeholder dashes or duplicated status.

v3.1.80
• Added a Water tank status block to Settings with Attached / Removed state.
• Water level controls on the Clean tab are disabled when the water tank is removed.

v3.1.79
• Removed the card's dependency on the integration-owned canonical movement trail.
• Raster-path lifecycle is now tracked locally from vacuum state transitions, so the card no longer needs movement_trail_session.

v3.1.78
• Entering Control mode now requests a fresh map and suppresses the previous cleaning trail immediately.
• The previous trail stays hidden during manual control and becomes available again automatically when a new cleaning session starts.

v3.1.77
• Keeps the robot marker interpolation continuous when the cleaning map expands or its crop changes between frames.
• Position animation is now preserved across frames belonging to the same movement session instead of being reset by normal map growth.

v3.1.76
• Restored continuous robot-marker interpolation across normal map-frame updates by preserving the active position animation when map geometry is stable.

v3.1.75
• Restored the previous Exit manual mode icon (`mdi:exit-to-app`) for the active Control mode exit action.
• Stabilized map geometry while the vacuum is Returning: transient map-frame crop changes no longer move the map viewport during the return-to-dock sequence.

v3.1.70
• Reworked robot-position resolution around three explicit layers: current vacuum coordinates, integration-persisted coordinates, and the last valid map-pixel position.
• Map reloads no longer animate between incompatible transforms or discard the marker when the new frame temporarily lacks a usable position transform.
• Dock coordinates no longer overwrite the remembered robot coordinate.
• The robot marker is revalidated and repaired continuously while the map is present.
• Removed corner clamping for the marker; invalid coordinates are rejected instead of being silently moved to the map edge.
• Full automated test suite passes on Node.js 24.
• Restored the canvas helper methods removed during the robot-position refactor; map composition now has explicit regression coverage.
• Uses the integration-owned persistent map-space robot coordinate as the primary Idle/reload fallback, avoiding a client-side transform refit.
• Release v3.1.72 [release]

v3.1.73
• Replaced SVG CSS drop-shadow consumable glow with a native SVG Gaussian blur for reliable iPhone/Safari rendering.
• Reduced consumable percentage text to 13px and tightened line metrics so 100% stays comfortably inside the ring.
• Release v3.1.73 [release]
v3.1.69
• Restores integration-persisted robot coordinates through the map's canonical calibration transform before trying the adaptive fitted transform, preventing reloads from losing the stale marker when self-calibration differs.

v3.1.68
• Treats Idle as a stale-position state even when the charging sensor still reports Charging, so the persisted last robot position remains visible after a page reload.

v3.1.67
• Reuses the integration-persisted robot position when an idle/charging state enters the docked fallback path, so the marker survives a card/page reload.

v3.1.90
• Keeps Passes fixed at x1 in All mode; Rooms/Zone pass counts are no longer carried into All.
• Release v3.1.90 [release]

v3.1.89
• Keeps the configured Passes value highlighted in All mode even though the control is disabled.
• Release v3.1.89 [release]

v3.1.88
• Replaces the Passes stepper with the same segmented container style used by Water, with x1, x2 and x3 options.

v3.1.87
• Preserves the map viewport scroll position when switching between Clean, Care, Settings and Control.

v3.1.58
• Dock now uses the same broom icon as the Clean tab.

v3.1.66
• Moved the persistent last robot position from browser localStorage into the Dreame MC1808 integration.
• The card now uses the integration's last_robot_position as the cross-device fallback when vacuum_position is temporarily unavailable.

v3.1.65
• Preserved the last valid robot position across card reloads so the pulsing robot marker remains visible in Idle when the map entity temporarily has no vacuum_position.

v3.1.64
• Prevented consumable ring glow from being clipped at the SVG viewport edges.

v3.1.63
• Consumable rings now use a smooth green-to-amber-to-red color scale based on remaining life, with UX warning boundaries at 60% and 30%.
• Added a subtle glow to active consumable rings.
• Remaining-time hints now use the order "200 h left".

v3.1.61
• Control Dock now uses the exact same state-driven Dock/Stop renderer and actions as the Clean tab; it does not switch to Stop merely because a dock command was previously sent.

v3.1.58
• Changed the Manual tab Dock button icon to match the Dock button icon used on the Clean tab.

v3.1.57
• Manual control is terminated when the page is hidden or unloaded, so reopening Home Assistant cannot resume an active remote-control session.
• Replaced the manual-control Exit action with a Dock action that returns the vacuum to the dock and is enabled only while manual control is active.

v3.1.56
• Replaced the map 100% zoom-reset control text with the requested circular undo-style icon.

v3.1.50
• Reworked map pointer handling into one gesture controller: zoomed panning, room taps and zone drawing no longer compete for the same pointer events.
• Zone drawing works again at any zoom level and no longer loses the pointer to the map viewport.

v3.1.49
• Restored reliable map panning while zoomed by adding explicit touch/mouse drag handling to the map viewport.
• Zoomed map panning is isolated from room selection and zone drawing.
v3.1.48
• Live/Mapping map badges now refresh immediately when the vacuum state changes, so Live disappears on Returning or Charging.
v3.1.47
• Switched map movement rendering to Xiaomi raster-path only; the canonical integration trail is no longer rendered by the card.
• A new cleaning session hides the previous raster-path immediately and reveals the path again when the first fresh map frame arrives.
v3.1.46
• Removed the Regenerate map action from the card; map regeneration remains available from the integration button.
• Restored the Xiaomi raster cleaning path as a live density layer during active cleaning while keeping the canonical saved trail authoritative after cleaning.
v3.1.45
• Moved the Mapping status badge to the upper-left corner of the map.
• Restored the Live status badge in the same location for active cleaning/returning states.
v3.1.44
• Added a dedicated map regeneration action that starts the MC1808 Fast Mapping mode when a map was deleted from Xiaomi Home.
v3.1.43
• Hardened release automation against duplicate release triggers and already-deleted temporary branches.
v3.1.42
• Restored the pre-v3.1.39 movement-trail visual style; trail color, opacity and line weight are back to the earlier subtler appearance.
v3.1.41
• Persisted movement trails from a previous completed cleaning session are revealed immediately after a page/card reload instead of appearing only after a later state update or map interaction.
v3.1.40
• Zoom plus, minus and 100% reset buttons remain enabled whenever zoom controls are open; boundary presses simply keep the current zoom.
v3.1.39
• Completed cleaning sessions now reveal the full persisted movement trail instead of leaving unacknowledged points hidden after the robot returns to the dock.
• Trail styling is stronger and consistent across Whole home, Rooms and Zone modes.
• Zoom controls are larger for touch use and include a dedicated reset-to-100% button.
v3.1.38
• Saved movement trail points are rendered throughout the active map crop instead of being discarded solely because they fall outside the detected floor box.
• Zoomed maps now use a real scrollable viewport with the map centered on the viewport after each zoom step.
v3.1.37
• Replaced the map refresh control with a lock toggle. When unlocked, vertical +/− controls appear under the lock and resize the map around its center.
v3.1.36
• Movement trail acknowledgement is now strictly sequential: a newly received route point is revealed only after the robot reaches that exact point. The rendered route starts at the latched charging station and never guesses an older point during backtracking.
v3.1.35
• Movement trail points are revealed only after the robot reaches the corresponding received coordinate. Previously confirmed history remains fixed, including during turns and backtracking.
v3.1.34
• Movement trail is now an immutable chronological history from the integration's canonical movement points. It is never clipped against the current robot position and no longer uses curve smoothing that can cut corners at turns.
v3.0.1
• Robot position fixed: the vacuum→pixel transform is re-fitted from the room
  colour regions actually found in the raster (self-calibration), scored against
  the calibration transform, and validated. Positions that fall outside the plan
  are never clamped into a corner — they are rejected and the last valid fix is
  kept. While docked, the robot is drawn on the dock. A detected robot sprite in
  the raster is used as a fallback fix.
• The map is auto-cropped to the explored floor, so a partial map fills the frame
  instead of hugging one edge.
• Header tiles now show the current / previous run (time, area). The lifetime
  "Cleanings" tile is gone; lifetime totals live on the Care tab.
• Manual hint copy corrected.
v3.0.3
• Settings tab: DND time pickers rebuilt — native appearance removed, flex-wrap
  layout with min-width:0 so the fields never overlap or overflow the card on
  narrow/mobile screens.
v3.0.7
• Clean, Care, Settings and Manual tabs now use explicit equal-width layout cells.
• Tab labels and icons remain centered within the same-width cells on all card widths.
v3.0.8
• Care consumables now use distinct fixed colors for main brush, side brush and filter.
v3.0.9
• Clean map footer now shows only the map update age, using the format "Map updated just now" / "Map updated 1 minute ago".
• Room count and position/status text are removed from the line directly below the map.
v3.1.0
• Clean, Care, Settings and Manual tab underlines now use the same width, with each label centered over its underline.
• Overall wear now uses the same fixed consumable colors as the Main brush, Side brush and Filter gauges.
v3.1.1
• Removed the Overall wear block from Care and moved the consumable reset note directly below Consumables.
• Map diagnostics now shows only Last updated; Rooms and Map error rows were removed.
• Exit manual mode is only available while manual control is active.
v3.1.2
• Exit manual mode is always visible and disabled until manual control is active.
• Zone selection now shows "Zone selected" with a Clear action instead of raw coordinates.
v3.1.3
• Added Node.js smoke tests for card syntax and core Clean/Care/Settings/Manual rendering paths.
• Corrected the card documentation URL and synchronized configuration examples with the current visual editor.
v3.1.4
• Hardened the automated test suite against Node.js VM cross-realm objects.
• Fixed release automation so release branches create and publish their tag correctly.
v3.1.5
• Finalized the green automated test suite and patch-release metadata after CI verification.
v3.1.6
• Fixed release automation so tag creation cannot trigger a duplicate second Release workflow run.
v3.1.7
• Restored the release-branch creation flow as the single automatic release trigger so main and published releases use the same release path.
v3.1.8
• Fixed live robot movement on the map by updating the position independently from the full card render and smoothly retargeting the SVG marker.
v3.1.9
• Finalized the live-position fix with green regression tests, synchronized package metadata, and a release gate that runs the test suite before publishing.
v3.1.10
• Reworked live map rendering around the official Dreame/Xiaomi path color and 3-second map updates.
• Removed wall-as-path artifacts caused by the old bright-pixel heuristic.
• Live robot movement now interpolates continuously and extends a smooth cleaned-path trail between map refreshes.
• Map frames are refreshed without rebuilding the DOM when the map geometry is unchanged, eliminating visual flicker.
v3.1.11
• Fixed the live-map animation patch syntax and extended position interpolation to 2.4 seconds so 3-second map frames blend continuously.
v3.1.12
• Finalized the live path analyzer and regression coverage after CI verification.
v3.1.13
• Clears the previous cleaning path immediately when a new cleaning session starts.
• Keeps the path when resuming from Pause and reveals the new path after the first fresh map frame arrives.
v3.1.14
• Renamed the Manual tab to Control.
• Updated the control-mode instructions and exit action text.
v3.1.15
• Fixed manual Release workflow input handling so both `3.1.15` and `v3.1.15` are accepted.
• Updated repository documentation to use the Control tab naming.
v3.1.16
• Fixed Spin left/right remote-control commands to stay within the MC1808 service rotation range of -120…120 degrees.
v3.1.17
• Removed Spin left and Spin right controls from the Control tab.
• Removed the LIVE badge from the map while keeping the Mapping badge for initial map discovery.
v3.1.18
• Removed the obsolete Spin rotation regression test after removing the Spin controls.
v3.1.19
• Fixed Fast Control so it scales only movement speed; rotation remains within the MC1808 -120…120 degree limit.
• Made the robot-map pulse indicator permanent instead of showing it only during live cleaning.
v3.1.20
• Fixed the pulse regression test to use a Home Assistant state stub instead of assigning the read-only `_state` property.
v3.1.21
• Restores the existing movement trail after every map-frame redraw, including refreshes where the current robot position is temporarily unavailable.
v3.1.22
• Keeps the last valid robot coordinate as a persistent fallback across map refreshes and temporary position loss.
• Preserves the robot marker and movement trail while the map entity is temporarily unavailable.
• Reprojects the last known robot coordinate onto newly refreshed map geometry instead of dropping the marker.
v3.1.23
• Keeps the last valid charging-station coordinate as a persistent fallback across map refreshes and temporary loss of the charger attribute.
v3.1.25
• Starts every newly detected shared cleaning session with an empty trail and suppresses stale raster paths.
v3.1.24
• Syncs the movement trail from the shared integration `image` entity so all devices render the same cleaning route.
• Preserves local interpolation between shared trail updates without allowing one browser to diverge from the persisted route.
v3.1.33
• Release automation now runs only from the release-branch creation event, eliminating duplicate push-triggered release runs after the temporary branch is created.

v3.1.32
• Latches the charging-station coordinate for the lifetime of the card instance so map-frame coordinate jitter cannot visually move the dock marker.

v3.1.30
• Rebuilt trail rendering around the integration-owned session and canonical movement points.
• The card no longer invents a trail origin at the charging station or appends browser-local movement points.
• The canonical trail remains visible after cleaning finishes and is replaced only when the integration starts a new session.
• Stable map geometry now keeps the previously selected coordinate transform, preventing fixed markers and trail history from jumping between frames.

v3.1.28
• Removed the map color-wave/sweep effect completely, including its CSS animation and runtime DOM element.

v3.1.27
• Makes the integration movement session the sole authority for trail resets; transient vacuum-state changes can no longer erase a valid trail mid-clean.
• Ignores transient empty shared-trail updates inside an existing session so an accumulated route cannot disappear during or after cleaning.
• Keeps stale raster PATH hidden once shared trail mode has started.
No build step, no dependencies.
*/
const CARD_VERSION = '3.1.90';

const HDR_H = 114;
const TABS_H = 42;
const CLEAN_FIXED = 384;
const DEFAULT_MAP_H = 240;
const MAP_ZOOM_MIN = 0.7;
const MAP_ZOOM_MAX = 2.5;
const MAP_ZOOM_STEP = 0.1;

const MAP_OUTSIDE = [19, 87, 148];
const SURF_A = [15, 21, 35];
const SURF_B = [27, 37, 60];
const GRID_COL = [74, 100, 146];
const WALL_COL = [168, 196, 232];
const MAP_PATH_COLOR = [147, 194, 238];
const MAP_PATH_TOL = 24;

const ROOM_COLORS = [
  null,
  [240, 178, 122], [133, 193, 233], [217, 136, 128], [52, 152, 219], [205, 97, 85],
  [243, 156, 18], [88, 214, 141], [245, 176, 65], [252, 212, 81], [72, 201, 176],
  [84, 153, 199], [133, 193, 233], [245, 176, 65], [82, 190, 128], [72, 201, 176],
  [165, 105, 189], [240, 178, 122], [133, 193, 233], [217, 136, 128], [52, 152, 219],
  [205, 97, 85], [243, 156, 18], [88, 214, 141], [245, 176, 65], [252, 212, 81],
  [72, 201, 176], [84, 153, 199], [133, 193, 233], [245, 176, 65], [82, 190, 128],
  [72, 201, 176], [165, 105, 189], [240, 178, 122],
];
const roomColor = (id) => {
  let n = Number(id);
  if (!Number.isFinite(n) || n < 1) return null;
  if (n > 32) n = ((n - 1) % 32) + 1;
  return ROOM_COLORS[n];
};

const ENT = {
  battery: ['sensor', 'Battery'],
  charging: ['sensor', 'Charging state'],
  opmode: ['sensor', 'Operating mode'],
  clean_time: ['sensor', 'Cleaning time'],
  clean_area: ['sensor', 'Cleaning area'],
  total_time: ['sensor', 'Total cleaning time'],
  total_count: ['sensor', 'Total cleaning count'],
  total_area: ['sensor', 'Total cleaning area'],
  life_main: ['sensor', 'Main brush life'],
  life_side: ['sensor', 'Side brush life'],
  life_filter: ['sensor', 'Filter life'],
  left_main: ['sensor', 'Main brush remaining time'],
  left_side: ['sensor', 'Side brush remaining time'],
  left_filter: ['sensor', 'Filter remaining time'],
  fault: ['sensor', 'Fault code'],
  warn: ['sensor', 'Warning code'],
  map_updated: ['sensor', 'Map last update'],
  map_error: ['sensor', 'Map error'],
  image: ['image', 'Map'],
  water: ['select', 'Water level'],
  water_box: ['sensor', 'Water box'],
  volume: ['number', 'Volume'],
  room_repeats: ['number', 'Room repeats'],
  zone_repeats: ['number', 'Zone repeats'],
  dnd: ['switch', 'Do not disturb'],
  save_map: ['switch', 'Save map mode'],
  dnd_start: ['time', 'DND start time'],
  dnd_stop: ['time', 'DND stop time'],
  b_refresh_map: ['button', 'Refresh map'],
  b_sound: ['button', 'Play test sound'],
  b_reset_main: ['button', 'Reset main brush'],
  b_reset_side: ['button', 'Reset side brush'],
  b_reset_filter: ['button', 'Reset filter'],
};

const STATE_COLOR = {
  cleaning: '#22c58b', returning: '#f5a524', paused: '#f5a524', docked: '#4c8dff',
  idle: '#8a94a6', error: '#ff5c5c', unavailable: '#8a94a6', unknown: '#8a94a6',
};
const STATE_RGB = {
  cleaning: [34, 197, 139], returning: [245, 165, 36], paused: [245, 165, 36],
  docked: [76, 141, 255], idle: [138, 148, 166], error: [255, 92, 92],
  unavailable: [138, 148, 166], unknown: [138, 148, 166],
};

const MANUAL_BASE = {
  forward: { velocity: 200, rotation: 0 },
  back: { velocity: -200, rotation: 0 },
  left: { velocity: 60, rotation: -120 },
  right: { velocity: 60, rotation: 120 },
};
const SPEEDS = [['slow', 0.55], ['normal', 1], ['fast', 1.45]];

const I18N = {
  ru: {
    tab_clean: 'Уборка', tab_care: 'Уход', tab_settings: 'Настройки', tab_manual: 'Управление',
    mode_all: 'Весь дом', mode_rooms: 'Комнаты', mode_zone: 'Зона',
    st_cleaning: 'Уборка', st_docked: 'На базе', st_idle: 'Ожидает', st_paused: 'Пауза',
    st_returning: 'Едет на базу', st_error: 'Ошибка', st_unavailable: 'Недоступен', st_unknown: 'Нет данных',
    charging: 'Заряжается', charged: 'Заряжен', going_charge: 'Едет заряжаться',
    suction: 'Мощность', water: 'Вода', repeats: 'Проходов', water_tank: 'Бак воды', water_attached: 'Установлен', water_removed: 'Снят',
    fan: { Silent: 'Тихий', Standard: 'Стандарт', Strong: 'Сильный', Turbo: 'Турбо' },
    wl: { Low: 'Мало', Medium: 'Средне', High: 'Много' },
    start_all: 'Начать уборку', start_rooms: 'Убрать комнаты', start_zone: 'Убрать зону',
    resume: 'Продолжить', pause: 'Пауза', stop: 'Стоп', home: 'На базу', locate: 'Найти',
    hint_rooms: 'Нажимайте комнаты — порядок выбора = порядок уборки',
    hint_zone: 'Проведите по карте, чтобы выделить зону',
    hint_all: 'Контур помещения, траектория и положение робота',
    pick_rooms: 'Выберите комнаты', draw_zone: 'Нарисуйте зону',
    all: 'Все', clear: 'Сбросить', room: 'Комната',
    no_map: 'Карта ещё не получена', no_map_sub: 'Обычно около минуты после запуска',
    map_updated: 'Карта', map_updated_line: 'Карта обновлена', refresh_map: 'Обновить карту', ago: 'назад', just_now: 'только что',
    live: 'LIVE', mapping: 'Картирование', min: 'мин', hr: 'ч', m2: 'м²',
    time: 'Время', area: 'Площадь',
    now_run: 'Текущая уборка', last_run: 'Последняя уборка', on_dock: 'На базе',
    pos_live: 'позиция по карте', pos_dock: 'на базе', pos_stale: 'позиция уточняется',
    consumables: 'Расходники', main_brush: 'Основная щётка', side_brush: 'Боковая щётка', filter: 'Фильтр',
    left: 'осталось', reset: 'Сбросить', reset_confirm: 'Точно?',
    totals: 'За всё время', total_area: 'Площадь', total_time: 'Время', total_count: 'Уборок',
    care_note: 'Сбрасывайте ресурс только после реальной замены или очистки — иначе счётчик соврёт.',
    dnd: 'Не беспокоить', dnd_hint: 'Робот не начнёт уборку по расписанию', dnd_from: 'С', dnd_to: 'До',
    volume: 'Громкость', volume_hint: 'Голосовые оповещения робота', test_sound: 'Проверить звук',
    save_map: 'Сохранение карты', save_map_hint: 'Карта сохраняется после уборки',
    last_updated: 'Последнее обновление', map: 'Карта', rooms_found: 'комнат', map_error: 'Ошибка карты', map_diag: 'Диагностика карты',
    manual_hint_idle: 'Нажмите кнопку направления, чтобы активировать режим управления',
    manual_hint_active: 'Нажмите и удерживайте кнопку направления, чтобы двигать робота',
    exit_control: 'Выйти из режима управления',
    manual_active: 'Режим управления активен',
    speed: 'Скорость', spd_slow: 'Медленно', spd_normal: 'Обычно', spd_fast: 'Быстро',
    fault: 'Неисправность', warning: 'Предупреждение',
    started: 'Команда отправлена', need_rooms: 'Выберите хотя бы одну комнату', need_zone: 'Сначала нарисуйте зону',
    need_map: 'Для выбора комнат и зон нужна карта',
    not_found: 'Не найден пылесос Dreame MC1808. Укажите entity в настройках карты.',
    zone: 'Зона', zone_selected: 'Зона выбрана', selected: 'Выбрано', dock: 'База',
    modes: {
      'Idle': 'Ожидание', 'Paused': 'Пауза', 'Auto clean': 'Авто-уборка', 'Back home': 'Возврат на базу',
      'Partial clean': 'Частичная уборка', 'Follow wall': 'Вдоль стен', 'Charging': 'Зарядка',
      'Firmware update': 'Обновление прошивки', 'Remote control': 'Ручное управление', 'Sleep': 'Сон',
      'Standby': 'Ожидание', 'Room clean': 'Уборка комнат', 'Zone clean': 'Уборка зоны',
      'Spot clean': 'Точечная уборка', 'Fast mapping': 'Быстрое картирование', 'Error report': 'Ошибка',
    },
    faults: {
      'Drop': 'Падение', 'Cliff': 'Датчик обрыва', 'Bumper': 'Бампер', 'Gesture': 'Датчик наклона',
      'Bumper repeat': 'Бампер (повтор)', 'Drop repeat': 'Падение (повтор)', 'Optical flow': 'Оптический датчик',
      'Dust box missing': 'Нет пылесборника', 'No dust box': 'Нет пылесборника',
      'Tank box missing': 'Нет бака для воды', 'No tank box': 'Нет бака для воды',
      'Water box empty': 'Нет воды в баке', 'Box full': 'Пылесборник полон', 'Main brush': 'Основная щётка',
      'Side brush': 'Боковая щётка', 'Fan': 'Вентилятор', 'Left wheel motor': 'Левое колесо',
      'Right wheel motor': 'Правое колесо', 'Turn suffocate': 'Застрял при повороте',
      'Forward suffocate': 'Застрял при движении', 'Charger': 'Зарядная станция', 'Low battery': 'Низкий заряд',
      'Charging fault': 'Ошибка зарядки', 'Battery percentage': 'Ошибка уровня заряда', 'Heartbeat': 'Нет связи с модулем',
      'Camera occlusion': 'Камера закрыта', 'Camera fault': 'Ошибка камеры', 'Battery event': 'Событие батареи',
      'Forward-looking': 'Передний датчик', 'Gyroscope': 'Гироскоп',
    },
  },
  en: {
    tab_clean: 'Clean', tab_care: 'Care', tab_settings: 'Settings', tab_manual: 'Control',
    mode_all: 'All', mode_rooms: 'Rooms', mode_zone: 'Zone',
    st_cleaning: 'Cleaning', st_docked: 'Docked', st_idle: 'Idle', st_paused: 'Paused',
    st_returning: 'Returning', st_error: 'Error', st_unavailable: 'Unavailable', st_unknown: 'No data',
    charging: 'Charging', charged: 'Charged', going_charge: 'Going to charge',
    suction: 'Suction', water: 'Water', repeats: 'Passes', water_tank: 'Water tank', water_attached: 'Attached', water_removed: 'Removed',
    fan: { Silent: 'Quiet', Standard: 'Standard', Strong: 'Strong', Turbo: 'Turbo' },
    wl: { Low: 'Low', Medium: 'Medium', High: 'High' },
    start_all: 'Start cleaning', start_rooms: 'Clean rooms', start_zone: 'Clean zone',
    resume: 'Resume', pause: 'Pause', stop: 'Stop', home: 'Dock', locate: 'Locate',
    hint_rooms: 'Tap rooms — selection order is the cleaning order',
    hint_zone: 'Drag on the map to draw a zone',
    hint_all: 'Floor outline, sweep path and robot position',
    pick_rooms: 'Select rooms', draw_zone: 'Draw a zone',
    all: 'All', clear: 'Clear', room: 'Room',
    no_map: 'Map not received yet', no_map_sub: 'Usually about a minute after startup',
    map_updated: 'Map', map_updated_line: 'Map updated', refresh_map: 'Refresh map', ago: 'ago', just_now: 'just now',
    live: 'LIVE', mapping: 'Mapping', min: 'min', hr: 'h', m2: 'm²',
    time: 'Time', area: 'Area',
    now_run: 'Current run', last_run: 'Last run', on_dock: 'On dock',
    pos_live: 'map fix', pos_dock: 'on dock', pos_stale: 'refining position',
    consumables: 'Consumables', main_brush: 'Main brush', side_brush: 'Side brush', filter: 'Filter',
    left: 'left', reset: 'Reset', reset_confirm: 'Sure?',
    totals: 'All time', total_area: 'Area', total_time: 'Time', total_count: 'Cleanings',
    care_note: 'Reset a counter only after a real replacement or cleaning, otherwise the estimate drifts.',
    dnd: 'Do not disturb', dnd_hint: 'Scheduled runs are suppressed', dnd_from: 'From', dnd_to: 'To',
    volume: 'Volume', volume_hint: 'Robot voice announcements', test_sound: 'Test sound',
    save_map: 'Save map mode', save_map_hint: 'Keep the map after a run',
    last_updated: 'Last updated', map: 'Map', rooms_found: 'rooms', map_error: 'Map error', map_diag: 'Map diagnostics',
    manual_hint_idle: 'Press a direction button to activate control mode',
    manual_hint_active: 'Press and hold a direction button to move the robot',
    exit_control: 'Exit control mode',
    manual_active: 'Control mode active',
    speed: 'Speed', spd_slow: 'Slow', spd_normal: 'Normal', spd_fast: 'Fast',
    fault: 'Fault', warning: 'Warning',
    started: 'Command sent', need_rooms: 'Select at least one room', need_zone: 'Draw a zone first',
    need_map: 'Room and zone selection needs the map',
    not_found: 'No Dreame MC1808 vacuum found. Set the entity in the card config.',
    zone: 'Zone', zone_selected: 'Zone selected', selected: 'Selected', dock: 'Dock',
    modes: {}, faults: {},
  },
};

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const slug = (s) => String(s).toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, '');
const isBad = (v) => v === undefined || v === null || v === 'unknown' || v === 'unavailable' || v === '';
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const asXY = (p) => Array.isArray(p) ? [Number(p[0]), Number(p[1])] : [Number(p?.x), Number(p?.y)];
const mix3 = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
const smoothstep = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const near = (r, g, b, c, tol) => Math.abs(r - c[0]) <= tol && Math.abs(g - c[1]) <= tol && Math.abs(b - c[2]) <= tol;
const pack = (r, g, b) => (r << 16) | (g << 8) | b;
const consumableColor = (pct) => {
  if (!Number.isFinite(pct)) return 'var(--ink2)';
  const v = clamp(pct, 0, 100);
  const green = [34, 197, 139];
  const amber = [245, 165, 36];
  const red = [255, 92, 92];
  const rgb = v >= 60
    ? mix3(amber, green, smoothstep(60, 100, v))
    : mix3(red, amber, smoothstep(30, 60, v));
  return `rgb(${Math.round(rgb[0])}, ${Math.round(rgb[1])}, ${Math.round(rgb[2])})`;
};

function makeTransform(cp) {
  if (!Array.isArray(cp) || cp.length < 3) return null;
  try {
    const P = cp.slice(0, 3).map((c) => ({ v: asXY(c.vacuum), m: asXY(c.map) }));
    if (P.some((p) => p.v.some((n) => !Number.isFinite(n)) || p.m.some((n) => !Number.isFinite(n)))) return null;
    const [v0, v1, v2] = P.map((p) => p.v);
    const [m0, m1, m2] = P.map((p) => p.m);
    const dv1 = [v1[0] - v0[0], v1[1] - v0[1]];
    const dv2 = [v2[0] - v0[0], v2[1] - v0[1]];
    const dm1 = [m1[0] - m0[0], m1[1] - m0[1]];
    const dm2 = [m2[0] - m0[0], m2[1] - m0[1]];
    const det = dv1[0] * dv2[1] - dv2[0] * dv1[1];
    if (!Number.isFinite(det) || Math.abs(det) < 1e-9) return null;
    const a = (dm1[0] * dv2[1] - dm2[0] * dv1[1]) / det;
    const b = (-dm1[0] * dv2[0] + dm2[0] * dv1[0]) / det;
    const c = (dm1[1] * dv2[1] - dm2[1] * dv1[1]) / det;
    const d = (-dm1[1] * dv2[0] + dm2[1] * dv1[0]) / det;
    const tx = m0[0] - (a * v0[0] + b * v0[1]);
    const ty = m0[1] - (c * v0[0] + d * v0[1]);
    const idet = a * d - b * c;
    if (!Number.isFinite(idet) || Math.abs(idet) < 1e-12) return null;
    return {
      fwd: (x, y) => [a * x + b * y + tx, c * x + d * y + ty],
      inv: (px, py) => [(d * (px - tx) - b * (py - ty)) / idet, (-c * (px - tx) + a * (py - ty)) / idet],
    };
  } catch (e) { return null; }
}

const STYLES = `
:host{
  display:block;
  --acc:#4c8dff; --pri:#4c8dff;
  --ok:#22c58b; --warn:#f5a524; --bad:#ff5c5c;
  --ink:var(--primary-text-color,#e8edf7);
  --ink2:var(--secondary-text-color,#9aa6bd);
  --surf:var(--card-background-color,#141a26);
  --line:var(--divider-color,rgba(255,255,255,.10));
  --hdr-h:${HDR_H}px; --tabs-h:${TABS_H}px; --map-h:${DEFAULT_MAP_H}px;
  --body-h:calc(var(--map-h) + ${CLEAN_FIXED}px);
  --r-foot:14px; --r-seg:40px;
  --cons-main:#4c8dff; --cons-side:#22c58b; --cons-filter:#b56cff; --r-ctx:50px; --r-opt:36px; --r-act:48px; --r-sub:40px;
  --gap:8px; --pad:10px;
}
*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}
[hidden]{display:none!important}
ha-card{overflow:hidden;position:relative;border-radius:var(--ha-card-border-radius,18px);
  background:radial-gradient(120% 90% at 100% 0%, color-mix(in srgb,var(--acc) 10%,transparent), transparent 60%), var(--surf);}
button{font:inherit;color:inherit;cursor:pointer;border:0;background:none;padding:0}
ha-icon{--mdc-icon-size:20px;display:inline-flex}
.root{color:var(--ink)}
.root.off{opacity:.62}
.scroll{scrollbar-width:thin;scrollbar-color:color-mix(in srgb,var(--acc) 55%,transparent) transparent}
.scroll::-webkit-scrollbar{width:8px;height:8px}
.scroll::-webkit-scrollbar-track{background:color-mix(in srgb,var(--ink) 6%,transparent);border-radius:8px}
.scroll::-webkit-scrollbar-thumb{border-radius:8px;background:color-mix(in srgb,var(--acc) 52%,transparent);border:2px solid transparent;background-clip:padding-box}
.scroll::-webkit-scrollbar-thumb:hover{background:color-mix(in srgb,var(--acc) 78%,transparent);background-clip:padding-box}

.hdr{height:var(--hdr-h);padding:10px 16px;display:flex;flex-direction:column;gap:10px;
  background:radial-gradient(120% 140% at 0% 0%, color-mix(in srgb,var(--acc) 26%,transparent), transparent 62%);}
.hrow{height:50px;display:flex;align-items:center;gap:12px;flex:none}
.avatar{position:relative;flex:none;width:50px;height:50px;border-radius:16px;display:grid;place-items:center;
  background:color-mix(in srgb,var(--acc) 18%,transparent);color:var(--acc);
  box-shadow:0 0 0 1px color-mix(in srgb,var(--acc) 34%,transparent) inset}
.avatar ha-icon{--mdc-icon-size:27px}
.avatar.live::after{content:'';position:absolute;inset:-5px;border-radius:22px;border:2px solid var(--acc);opacity:0;animation:ring 2.2s ease-out infinite}
@keyframes ring{0%{transform:scale(.88);opacity:.6}100%{transform:scale(1.14);opacity:0}}
.title{min-width:0;flex:1}
.name{font-size:12.5px;color:var(--ink2);letter-spacing:.2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.status{font-size:19.5px;font-weight:650;line-height:1.2;margin-top:1px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.sub{font-size:11.5px;color:var(--ink2);margin-top:2px;display:flex;align-items:center;gap:6px;white-space:nowrap;overflow:hidden}
.sub ha-icon{--mdc-icon-size:14px;flex:none}
.sub.bad{color:var(--bad)} .sub.warn{color:var(--warn)}
 .live-stats{height:34px;flex:none;display:flex;align-items:center;justify-content:center;gap:clamp(12px,4vw,22px);padding:4px 10px;border-radius:13px;background:color-mix(in srgb,var(--ink) 5%,transparent);box-shadow:0 0 0 1px color-mix(in srgb,var(--ink) 6%,transparent) inset;overflow:hidden}
.stat{flex:0 1 auto;min-width:0;display:flex;align-items:center;justify-content:center;gap:6px;color:var(--ink)}
.stat .si{flex:none;width:auto;height:auto;display:grid;place-items:center;color:var(--acc)}
.stat .si ha-icon{--mdc-icon-size:22px}
.stat .sv{min-width:0}
.stat b{display:block;font-size:18px;font-weight:650;white-space:nowrap;line-height:1}
.stat.battstat,.stat.battstat.low,.stat.battstat.mid{color:var(--ink)}

.tabs{height:var(--tabs-h);display:flex;gap:4px;padding:0 12px;border-bottom:1px solid var(--line)}
.tab{position:relative;flex:1 1 0;min-width:0;font-size:13.5px;font-weight:550;color:var(--ink2);display:inline-flex;gap:6px;justify-content:center;align-items:center;padding:0 4px;white-space:nowrap}
.tab ha-icon{--mdc-icon-size:18px;flex:none}
.tab .tlbl{display:inline-block;max-width:100%;overflow:hidden;text-overflow:ellipsis}
.tab.on{color:var(--acc)}
.tab.on::after{content:'';position:absolute;left:50%;transform:translateX(-50%);bottom:-1px;width:min(96px,calc(100% - 8px));height:3px;border-radius:3px 3px 0 0;background:var(--acc)}
@media (max-width:400px){.tabs{padding:0 8px;gap:2px}.tab{font-size:12px;gap:4px}.tab ha-icon{--mdc-icon-size:16px}}

#body{height:var(--body-h);position:relative}
.pane{height:100%;padding:var(--pad) 12px}
#p-clean{display:flex;flex-direction:column;gap:var(--gap)}
#p-other{overflow-y:auto;overflow-x:hidden}
.fade{animation:fade .28s ease both}
@keyframes fade{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}

.maparea{flex:1 1 auto;min-height:0;position:relative;border-radius:16px;overflow:hidden;
  background:linear-gradient(160deg,#0b1020,#121a2c 60%,#0d1424);
  box-shadow:0 0 0 1px color-mix(in srgb,var(--acc) 16%,transparent) inset, 0 10px 30px -18px #000}
.maparea::before{content:'';position:absolute;inset:0;pointer-events:none;
  background:radial-gradient(circle at 1px 1px, rgba(255,255,255,.05) 1px, transparent 1.4px) 0 0/18px 18px}
.mapviewport{position:absolute;inset:0;overflow:hidden;overscroll-behavior:auto;scrollbar-width:none;user-select:none;-webkit-user-select:none}
.mapviewport.unlocked{overflow:auto;overscroll-behavior:contain}
.mapviewport::-webkit-scrollbar{display:none;width:0;height:0}
.mapstage.rubber-band{transition:transform 180ms cubic-bezier(.22,.72,.28,1)}
.mapviewport.unlocked.zoomed{touch-action:none;cursor:grab}
.mapviewport.unlocked.zoomed.dragging{cursor:grabbing}
.mapviewport.unlocked.draw{touch-action:none;cursor:crosshair}
.mapstage{position:relative;min-width:100%;min-height:100%}
.mapwrap{position:absolute}
.mapwrap canvas,.mapwrap svg{position:absolute;inset:0;width:100%;height:100%;display:block}
.mapwrap canvas{filter:drop-shadow(0 0 16px color-mix(in srgb,var(--acc) 24%,transparent))}
.mapwrap svg{pointer-events:none;overflow:visible}
.mapwrap.pick{cursor:pointer}
.nomap{position:absolute;inset:0;display:grid;place-content:center;justify-items:center;text-align:center;color:var(--ink2);padding:16px}
.nomap ha-icon{--mdc-icon-size:42px;opacity:.5}
.nomap b{display:block;margin-top:8px;color:var(--ink);font-weight:600}
.nomap small{display:block;margin-top:4px;font-size:12px}
.maptools{position:absolute;top:10px;left:10px;right:10px;display:flex;align-items:flex-start;justify-content:space-between;gap:6px;z-index:3;pointer-events:none}
 .mapzoomtools .iconbtn{pointer-events:auto}
 .mapstatus{display:flex;align-items:flex-start;gap:6px}
 .mapzoomtools{display:flex;flex-direction:column;gap:8px}
 .mapzoomtools .iconbtn{flex:none;width:44px;height:44px;border-radius:13px}
 .mapzoomtools .iconbtn ha-icon{--mdc-icon-size:24px}
 .mapzoomtools .zoomreset{font-size:11px;font-weight:750;letter-spacing:-.2px}
 .mapzoomtools .zoomreset ha-icon{--mdc-icon-size:24px}
.badge{display:flex;align-items:center;gap:6px;padding:0 10px;height:32px;border-radius:11px;font-size:10.5px;font-weight:800;letter-spacing:.7px;
  color:var(--ok);background:rgba(10,15,26,.72);backdrop-filter:blur(8px);box-shadow:0 0 0 1px color-mix(in srgb,var(--ok) 34%,transparent) inset}
.badge.map{color:var(--warn);box-shadow:0 0 0 1px color-mix(in srgb,var(--warn) 34%,transparent) inset}
.badge i{width:7px;height:7px;border-radius:50%;background:currentColor;animation:blink 1.2s ease-in-out infinite}
@keyframes blink{0%,100%{opacity:1}50%{opacity:.25}}
.iconbtn{width:32px;height:32px;border-radius:11px;display:grid;place-items:center;color:#dce6f7;
  background:rgba(10,15,26,.72);backdrop-filter:blur(8px);box-shadow:0 0 0 1px rgba(255,255,255,.10) inset}
.iconbtn:disabled{opacity:.4;cursor:default}
.iconbtn.spin ha-icon{animation:spin 1s linear infinite}
@keyframes spin{to{transform:rotate(360deg)}}
.maphint{position:absolute;left:10px;right:10px;bottom:10px;z-index:2;pointer-events:none;display:flex;justify-content:center}
.maphint span{font-size:11.5px;padding:5px 11px;border-radius:20px;color:#c6d3ea;background:rgba(10,15,26,.74);backdrop-filter:blur(8px)}
.r-foot{height:var(--r-foot);flex:none;display:flex;justify-content:space-between;align-items:center;font-size:11px;color:var(--ink2);padding:0 2px;gap:8px}
.r-foot span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.r-seg{height:var(--r-seg);flex:none}
.r-ctx{height:var(--r-ctx);flex:none;display:flex;align-items:center;min-width:0}
.r-opt{height:var(--r-opt);flex:none;display:flex;align-items:center;gap:10px}
.r-act{height:var(--r-act);flex:none}
.r-sub{height:var(--r-sub);flex:none;display:grid;grid-auto-flow:column;grid-auto-columns:1fr;gap:8px}
.r-opt>label{flex:none;width:70px;font-size:11px;color:var(--ink2);text-transform:uppercase;letter-spacing:.55px}
.r-opt .seg{flex:1}
.seg{display:flex;padding:3px;gap:2px;border-radius:12px;background:color-mix(in srgb,var(--ink) 7%,transparent);height:100%}
.seg button{flex:1;min-width:0;padding:0 4px;border-radius:9px;font-size:12.5px;font-weight:550;color:var(--ink2);
  display:flex;align-items:center;justify-content:center;gap:5px;white-space:nowrap;transition:background .15s,color .15s}
.seg button ha-icon{--mdc-icon-size:16px}
.seg button.on{background:color-mix(in srgb,var(--acc) 22%,var(--surf));color:var(--ink);
  box-shadow:0 0 0 1px color-mix(in srgb,var(--acc) 45%,transparent) inset}
.seg button:disabled{opacity:.45;cursor:default}
.chips{display:flex;gap:7px;overflow-x:auto;overflow-y:hidden;width:100%;height:100%;align-items:center;padding-bottom:2px}
.chip{flex:none;display:flex;align-items:center;gap:7px;padding:6px 12px 6px 8px;border-radius:20px;font-size:12.5px;font-weight:550;
  background:color-mix(in srgb,var(--ink) 7%,transparent);box-shadow:0 0 0 1px transparent inset;transition:all .15s}
.chip .dot{width:14px;height:14px;border-radius:50%;display:grid;place-items:center;font-size:9.5px;font-weight:800;color:#0b1020}
.chip.on{background:color-mix(in srgb,var(--acc) 18%,transparent);box-shadow:0 0 0 1.5px var(--acc) inset}
.chip.ghost{color:var(--ink2);padding:6px 11px}
.ctxnote{font-size:12px;color:var(--ink2);display:flex;align-items:center;gap:8px;min-width:0}
.ctxnote code{font-size:11.5px;color:var(--ink);background:color-mix(in srgb,var(--ink) 8%,transparent);padding:3px 8px;border-radius:8px}
.stepper{flex:1;display:flex;align-items:center;justify-content:flex-end;gap:6px;height:100%}
.stepper button{width:32px;height:32px;border-radius:10px;background:color-mix(in srgb,var(--ink) 8%,transparent);display:grid;place-items:center}
.stepper button:disabled{opacity:.4;cursor:default}
.stepper b{min-width:30px;text-align:center;font-size:15px}
.btn{height:100%;width:100%;padding:0 14px;border-radius:13px;display:flex;align-items:center;justify-content:center;gap:8px;
  font-size:14px;font-weight:650;background:color-mix(in srgb,var(--ink) 8%,transparent);transition:transform .08s,filter .15s}
.btn:active{transform:scale(.98)}
.btn.pri{background:linear-gradient(135deg,color-mix(in srgb,var(--pri) 82%,#fff),var(--pri));color:#fff;box-shadow:0 8px 20px -10px var(--pri)}
.btn.danger{color:var(--bad);box-shadow:0 0 0 1px color-mix(in srgb,var(--bad) 30%,transparent) inset}
.btn:disabled{opacity:.42;cursor:default;box-shadow:none}
.btn:not(:disabled):hover{filter:brightness(1.08)}

.grid{display:grid;gap:10px}
.g3{grid-template-columns:repeat(3,1fr)}
.g2{grid-template-columns:repeat(auto-fit,minmax(230px,1fr))}
.sect{font-size:11px;text-transform:uppercase;letter-spacing:.7px;color:var(--ink2);margin:2px 2px 8px;display:flex;align-items:center;gap:8px}
.sect::after{content:'';flex:1;height:1px;background:var(--line)}
.block+.block{margin-top:16px}
.card{border-radius:16px;padding:14px;background:color-mix(in srgb,var(--ink) 5%,transparent);
  box-shadow:0 0 0 1px color-mix(in srgb,var(--ink) 6%,transparent) inset}
.gauge{display:flex;flex-direction:column;align-items:center;gap:7px;text-align:center}
.ring{position:relative;width:70px;height:70px}
.ring svg{width:100%;height:100%;transform:rotate(-90deg);overflow:visible}
.ring .v{position:absolute;inset:0;display:grid;place-items:center;font-weight:700;font-size:13px;line-height:1;letter-spacing:-.15px}
.gauge .gn{font-size:12.5px;font-weight:600;line-height:1.2}
.gauge .gl{font-size:11px;color:var(--ink2);margin-top:-3px;min-height:14px}
.rbtn{margin-top:2px;font-size:11.5px;font-weight:650;padding:6px 12px;border-radius:10px;background:color-mix(in srgb,var(--ink) 9%,transparent)}
.rbtn.arm{background:var(--bad);color:#fff}
.tile{padding:13px;border-radius:14px;background:color-mix(in srgb,var(--ink) 5%,transparent);
  box-shadow:0 0 0 1px color-mix(in srgb,var(--ink) 6%,transparent) inset}
.tile b{display:block;font-size:19px;font-weight:700}
.tile span{font-size:11.5px;color:var(--ink2)}
.wearbar{height:10px;border-radius:6px;overflow:hidden;display:flex;background:color-mix(in srgb,var(--ink) 9%,transparent)}
.wearbar i{display:block;height:100%}
.legend{display:flex;gap:14px;flex-wrap:wrap;margin-top:10px;font-size:11.5px;color:var(--ink2)}
.legend span{display:flex;align-items:center;gap:6px}
.legend i{width:9px;height:9px;border-radius:3px;display:block}
.note{font-size:12px;color:var(--ink2);line-height:1.5}
.li{display:flex;align-items:center;gap:12px;min-height:46px}
.li .ico{flex:none;width:36px;height:36px;border-radius:11px;display:grid;place-items:center;background:color-mix(in srgb,var(--acc) 15%,transparent);color:var(--acc)}
.li .txt{flex:1;min-width:0}
.li .txt b{display:block;font-weight:600;font-size:14px}
.li .txt small{display:block;font-size:11.5px;color:var(--ink2);margin-top:2px}
.icon-actions{flex:none;display:flex;align-items:center;gap:6px}
.tg{position:relative;flex:none;width:46px;height:27px;border-radius:14px;background:color-mix(in srgb,var(--ink) 22%,transparent);transition:background .2s}
.tg::after{content:'';position:absolute;top:3px;left:3px;width:21px;height:21px;border-radius:50%;background:#fff;box-shadow:0 1px 3px rgba(0,0,0,.35);transition:transform .2s}
.tg.on{background:var(--acc)} .tg.on::after{transform:translateX(19px)}
.times{display:flex;flex-wrap:wrap;align-items:flex-end;gap:10px;margin-top:12px}
.times label{flex:1 1 110px;min-width:0;font-size:10.5px;color:var(--ink2);text-transform:uppercase;letter-spacing:.55px;display:flex;flex-direction:column;gap:5px}
.times input[type=time]{-webkit-appearance:none;appearance:none;font:inherit;padding:9px 8px;border-radius:11px;border:1px solid var(--line);background:color-mix(in srgb,var(--ink) 5%,transparent);color:var(--ink);font-size:clamp(13px,4vw,15px);width:100%;max-width:100%;min-width:0;box-sizing:border-box;overflow:hidden;text-overflow:ellipsis}
.times input[type=time]::-webkit-calendar-picker-indicator{display:none}
.times input[type=time]::-webkit-datetime-edit{white-space:nowrap;overflow:hidden}
.times input[type=time]::-webkit-datetime-edit-fields-wrapper{padding:0}
.slidebox{display:flex;align-items:center;gap:10px;margin-top:12px}
.slidebox input[type=range]{flex:1;accent-color:var(--acc)}
.slidebox b{width:46px;text-align:right;font-size:14px}
.kv{display:flex;justify-content:space-between;gap:10px;font-size:12.5px;padding:7px 0}
.kv+.kv{border-top:1px solid var(--line)}
.kv span{color:var(--ink2)} .kv b{font-weight:600}
.pad{width:min(260px,100%);margin:0 auto;display:grid;grid-template-columns:repeat(3,1fr);grid-template-rows:repeat(3,68px);gap:8px}
.pad button{border-radius:18px;display:grid;place-items:center;background:color-mix(in srgb,var(--ink) 8%,transparent);
  touch-action:none;user-select:none;-webkit-user-select:none;box-shadow:0 0 0 1px color-mix(in srgb,var(--ink) 6%,transparent) inset}
.pad button ha-icon{--mdc-icon-size:30px}
.pad button.down,.pad button:active{background:var(--acc);color:#fff}
.pad .c{background:transparent;box-shadow:none;pointer-events:none;display:grid;place-items:center;color:var(--ink2)}
.toast{position:absolute;left:50%;bottom:14px;transform:translate(-50%,20px);opacity:0;pointer-events:none;z-index:20;max-width:88%;
  padding:9px 16px;border-radius:22px;font-size:13px;font-weight:600;background:var(--ink);color:var(--surf);box-shadow:0 8px 24px rgba(0,0,0,.35);transition:all .25s}
.toast.show{opacity:1;transform:translate(-50%,0)}
.toast.err{background:var(--bad);color:#fff}
.empty{padding:28px 18px;text-align:center;color:var(--ink2)}
@media (max-width:420px){
  .r-opt>label{width:56px;font-size:10px}
  .seg button{font-size:11.5px}
  .ring{width:60px;height:60px}
  .live-stats{gap:clamp(7px,2.5vw,14px);padding-left:7px;padding-right:7px}
  .stat{gap:5px}
  .stat .si ha-icon{--mdc-icon-size:20px}
  .stat b{font-size:17px}
}
`;

class DreameMc1808Card extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this._cfg = null; this._hass = null; this._vid = null;
    this._ents = {}; this._resolvedAt = 0;
    this._ui = { tab: 'clean', mode: 'all', sel: [], zone: null, roomRep: null, zoneRep: null, armed: null, mapBusy: false, speed: 'normal', mapToolsOpen: false, mapZoom: 1 };
    this._map = null; this._mapKey = null; this._cache = {}; this._built = false;
    this._toastTimer = null; this._tick = null; this._hold = null; this._remoteActive = false;
    this._visibilityHandler = () => this._handlePageVisibility();
    this._pageHideHandler = () => this._deactivateManualControl();
    this._lastRefs = null;
    this._dispPos = null; this._posTarget = null; this._posAnim = null; this._posKind = 'none'; this._lastRobotPx = null; this._mapRubber = { x: 0, y: 0 }; this._mapRubberTimer = null;
    this._rasterPathCycle = 0; this._rasterPathCycleActive = false; this._rasterPathState = null; this._rasterPathVisible = true; this._rasterPathHideRevision = null; this._rasterPathRevision = null; this._manualRasterPathSuppressed = false; this._mapGesture = null;
    this._lastRobotVac = null;
    this._lastChargerVac = null;
    this._ro = null; this._composeRaf = null; this._posTick = null;
  }

  static getConfigElement() { return document.createElement('dreame-mc1808-card-editor'); }
  static getStubConfig(hass) {
    const ids = Object.keys(hass?.states || {}).filter((e) => e.startsWith('vacuum.'));
    const mc = ids.find((e) => hass.states[e].attributes?.model === 'dreame.vacuum.mc1808') || ids[0];
    return { type: 'custom:dreame-mc1808-card', entity: mc || '' };
  }

  setConfig(config) {
    if (!config) throw new Error('Invalid configuration');
    this._cfg = { language: 'auto', default_tab: 'clean', show_manual: true, map_height: DEFAULT_MAP_H, ...config };
    this._ui.tab = ['clean', 'care', 'settings', 'manual'].includes(this._cfg.default_tab) ? this._cfg.default_tab : 'clean';
    this._vid = config.entity || null;
    this._ui.mapToolsOpen = false;
    this._ui.mapZoom = 1;
    this._resolvedAt = 0; this._cache = {}; this._lastRefs = null; this._built = false;
    this._rasterPathCycle = 0; this._rasterPathCycleActive = false; this._rasterPathState = null; this._rasterPathVisible = true; this._rasterPathHideRevision = null; this._manualRasterPathSuppressed = false; this._lastRobotVac = null; this._lastChargerVac = null; this._lastRobotPx = null; this._dispPos = null; this._posTarget = null;
    this._stopHold(false);
    this._exitRemote();
    this._remoteActive = false;
    this.style.setProperty('--map-h', `${clamp(Number(this._cfg.map_height) || DEFAULT_MAP_H, 160, 520)}px`);
    if (this._hass) this._render();
  }

  set hass(hass) {
    this._hass = hass;
    if (!this._cfg) return;
    this._ensureVacuum();
    this._ensureResolved();
    const ids = [this._vid, ...Object.values(this._ents).filter((v) => typeof v === 'string' && v.includes('.'))];
    const refs = ids.map((i) => hass.states[i]);
    refs.push(hass.language, hass.services);
    const prev = this._lastRefs;
    this._lastRefs = refs;
    if (prev && prev.length === refs.length && refs.every((r, i) => r === prev[i])) return;

    this._render();
    this._updateLivePosition();
  }

  getCardSize() {
    const mh = clamp(Number(this._cfg?.map_height) || DEFAULT_MAP_H, 160, 520);
    return Math.ceil((HDR_H + TABS_H + mh + CLEAN_FIXED) / 50);
  }
  getGridOptions() { return { columns: 12, min_columns: 6, rows: 'auto' }; }

  connectedCallback() {
    this._deactivateManualControl();
    if (typeof document !== 'undefined' && typeof document.addEventListener === 'function') {
      document.addEventListener('visibilitychange', this._visibilityHandler);
    }
    if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
      window.addEventListener('pagehide', this._pageHideHandler);
    }
    this._tick = setInterval(() => this._render(), 15000);
    this._posTick = setInterval(() => {
      if (this._map) this._updateLivePosition();
    }, 500);
    if (typeof ResizeObserver !== 'undefined') {
      this._tabsRO = new ResizeObserver(() => this._syncTabUnderline());
      const t = this.shadowRoot?.getElementById('tabs');
      if (t) this._tabsRO.observe(t);
    }
  }
  disconnectedCallback() {
    clearInterval(this._tick);
    clearInterval(this._posTick);
    this._posTick = null;
    this._tabsRO?.disconnect(); this._tabsRO = null;
    if (typeof document !== 'undefined' && typeof document.removeEventListener === 'function') {
      document.removeEventListener('visibilitychange', this._visibilityHandler);
    }
    if (typeof window !== 'undefined' && typeof window.removeEventListener === 'function') {
      window.removeEventListener('pagehide', this._pageHideHandler);
    }
    this._stopHold(false);
    this._exitRemote();
    this._stopPosAnim();
    this._teardownMap();
  }
  _teardownMap() {
    if (this._ro) { this._ro.disconnect(); this._ro = null; }
    if (this._composeRaf) { cancelAnimationFrame(this._composeRaf); this._composeRaf = null; }
  }

  get _lang() {
    const l = this._cfg?.language;
    if (l && l !== 'auto') return l.startsWith('ru') ? 'ru' : 'en';
    return (this._hass?.language || 'en').toLowerCase().startsWith('ru') ? 'ru' : 'en';
  }
  t(k) { return I18N[this._lang][k] ?? I18N.en[k] ?? k; }
  tt(g, k) { return (I18N[this._lang][g] || {})[k] ?? k; }

  _ensureVacuum() {
    if (this._vid && this._hass.states[this._vid]) return;
    if (this._cfg.entity) {
      this._vid = this._cfg.entity;
      return;
    }
    const ids = Object.keys(this._hass.states).filter((e) => e.startsWith('vacuum.'));
    this._vid = ids.find((e) => this._hass.states[e].attributes?.model === 'dreame.vacuum.mc1808')
      || ids.find((e) => /mc1808/i.test(e)) || null;
  }

  _rememberRobotVac(pos) {
    const x = Number(pos?.[0]), y = Number(pos?.[1]);
    if (!Number.isFinite(x) || !Number.isFinite(y)) return;
    this._lastRobotVac = [x, y];
  }

  _ensureResolved() {
    if (!this._vid) return;
    const missing = Object.keys(ENT).some((k) => !this._ents[k]);
    if (this._ents.__vid !== this._vid || (missing && Date.now() - this._resolvedAt > 30000)) this._resolve();
  }
  _resolve() {
    const h = this._hass, st = h.states, vs = st[this._vid];
    this._resolvedAt = Date.now();
    const out = { __vid: this._vid };
    if (!vs) { this._ents = out; return; }
    const base = String(vs.attributes.friendly_name || '').replace(/\s+vacuum$/i, '').toLowerCase();
    const objBase = this._vid.split('.')[1].replace(/_vacuum$/, '');
    const dev = h.entities?.[this._vid]?.device_id;
    const sibs = dev ? Object.keys(h.entities).filter((e) => h.entities[e].device_id === dev) : [];
    const ov = this._cfg.entities || {};
    for (const [key, [dom, name]] of Object.entries(ENT)) {
      if (ov[key]) { out[key] = ov[key]; continue; }
      let id = `${dom}.${objBase}_${slug(name)}`;
      if (!st[id]) {
        const want = `${base} ${name}`.toLowerCase();
        id = Object.keys(st).find((e) => e.startsWith(dom + '.') && String(st[e].attributes.friendly_name || '').toLowerCase() === want);
      }
      if (!id && sibs.length) {
        const nm = name.toLowerCase();
        const c = sibs.filter((e) => e.startsWith(dom + '.') && st[e] && String(st[e].attributes.friendly_name || '').toLowerCase().endsWith(' ' + nm));
        c.sort((a, b) => String(st[a].attributes.friendly_name).length - String(st[b].attributes.friendly_name).length);
        id = c[0];
      }
      out[key] = id || null;
    }
    this._ents = out;
  }

  _s(k) { const id = this._ents[k]; return id ? this._hass.states[id] : undefined; }
  _v(k) { const s = this._s(k); return s && !isBad(s.state) ? s.state : null; }
  _n(k) { const v = this._v(k); if (v === null) return null; const n = parseFloat(v); return Number.isFinite(n) ? n : null; }
  _attr(k, a) { return this._s(k)?.attributes?.[a]; }
  get _vs() { return this._vid ? this._hass.states[this._vid] : undefined; }
  get _state() { const s = this._vs?.state; return s in STATE_COLOR ? s : 'unknown'; }
  get _docked() {
    return this._state === 'docked';
  }

  async _call(domain, service, data, target) {
    try { return await this._hass.callService(domain, service, data, target); }
    catch (e) { this._toast(e?.message || String(e), true); throw e; }
  }
  _vac(s, d = {}) { return this._call('vacuum', s, d, { entity_id: this._vid }); }
  _ext(name, data = {}) {
    const sv = this._hass.services || {};
    if (sv.dreame_mc1808?.[name]) return this._call('dreame_mc1808', name, data, { entity_id: this._vid });
    if (sv.vacuum?.[name]) return this._call('vacuum', name, data, { entity_id: this._vid });
    return this._call('vacuum', 'send_command', { command: name, params: data }, { entity_id: this._vid });
  }
  _f(p) { if (p && p.catch) p.catch(() => {}); }
  _press(k) { const id = this._ents[k]; return id ? this._call('button', 'press', {}, { entity_id: id }) : null; }
  _toggle(k) { const id = this._ents[k]; return id ? this._call('switch', 'toggle', {}, { entity_id: id }) : null; }

  _toast(msg, err = false) {
    const el = this.shadowRoot.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.className = 'toast show' + (err ? ' err' : '');
    clearTimeout(this._toastTimer);
    this._toastTimer = setTimeout(() => { el.className = 'toast'; }, err ? 4500 : 2200);
  }

  _fanList() { return this._vs?.attributes?.fan_speed_list || ['Silent', 'Standard', 'Strong', 'Turbo']; }
  _fanIdx() {
    const o = this._ui.fanOpt;
    if (o && Date.now() - o.t < 6000) { const j = this._fanList().indexOf(o.v); if (j >= 0) return j; }
    const i = this._fanList().indexOf(this._vs?.attributes?.fan_speed); return i < 0 ? 1 : i;
  }
  _waterTankAttached() {
    const raw = this._v('water_box');
    if (raw === null) return null;
    const value = String(raw).trim().toLowerCase();
    if (value === '1' || value === 'on' || value === 'attached' || value === 'true') return true;
    if (value === '0' || value === 'off' || value === 'removed' || value === 'false') return false;
    const n = Number(value);
    return n === 1 ? true : n === 0 ? false : null;
  }

  _waterOpts() { return this._s('water')?.attributes?.options || ['Low', 'Medium', 'High']; }
  _waterIdx() {
    const o = this._ui.waterOpt;
    if (o && Date.now() - o.t < 6000) { const j = this._waterOpts().indexOf(o.v); if (j >= 0) return j; }
    const i = this._waterOpts().indexOf(this._v('water')); return i < 0 ? 2 : i;
  }
  _rooms() {
    const r = this._s('image')?.attributes?.rooms;
    let list = [];
    if (Array.isArray(r)) list = r;
    else if (r && typeof r === 'object') {
      list = Object.entries(r).map(([k, v]) => ({
        id: (v && typeof v === 'object' && v.id !== undefined) ? v.id : (/^\d+$/.test(k) ? Number(k) : k),
        ...(v && typeof v === 'object' ? v : {}),
      }));
    }
    return list.filter((x) => x && x.id !== undefined && x.id !== null);
  }
  _roomName(r) {
    const n = r?.name;
    if (n === undefined || n === null || n === '' || /^\d+$/.test(String(n))) return `${this.t('room')} ${r.id}`;
    return String(n);
  }
  _repeats(kind) {
    const k = kind === 'zone' ? 'zoneRep' : 'roomRep';
    if (this._ui[k] != null) return this._ui[k];
    const n = this._n(kind === 'zone' ? 'zone_repeats' : 'room_repeats');
    return n ? clamp(Math.round(n), 1, 5) : 1;
  }
  _speedFactor() { return (SPEEDS.find(([k]) => k === this._ui.speed) || SPEEDS[1])[1]; }

  _build() {
    const sr = this.shadowRoot;
    sr.innerHTML = `<style>${STYLES}</style>
      <ha-card><div class="root" id="root">
        <div class="hdr" id="hdr"></div>
        <div class="tabs" id="tabs"></div>
        <div id="body">
          <div class="pane" id="p-clean">
            <div class="maparea" id="maparea"></div>
            <div class="r-foot"><span id="mapage"></span></div>
            <div class="r-seg" id="modes"></div>
            <div class="r-ctx" id="ctx"></div>
            <div class="r-opt" id="opt-fan"></div>
            <div class="r-opt" id="opt-water"></div>
            <div class="r-opt" id="opt-rep"></div>
            <div class="r-act" id="act"></div>
            <div class="r-sub" id="sub"></div>
          </div>
          <div class="pane scroll" id="p-other" hidden></div>
        </div>
      </div><div class="toast" id="toast"></div></ha-card>`;
    sr.addEventListener('click', (e) => this._onClick(e));
    sr.addEventListener('change', (e) => this._onChange(e));
    sr.addEventListener('input', (e) => this._onInput(e));
    sr.addEventListener('pointerdown', (e) => this._onHoldStart(e));
    ['pointerup', 'pointercancel', 'pointerleave'].forEach((ev) => sr.addEventListener(ev, (e) => this._onHoldEnd(e), true));
    sr.addEventListener('contextmenu', (e) => { if (e.target.closest?.('[data-hold]')) e.preventDefault(); });
    this._built = true;
    this._cache = {};
    if (this._tabsRO) {
      const t = this.shadowRoot.getElementById('tabs');
      if (t) this._tabsRO.observe(t);
    }
  }
  _set(id, html) {
    if (this._cache[id] === html) return false;
    this._cache[id] = html;
    const el = this.shadowRoot.getElementById(id);
    if (el) el.innerHTML = html;
    return true;
  }

  _render() {
    if (!this._cfg || !this._hass) return;
    if (!this._built) this._build();
    const vs = this._vs;
    const root = this.shadowRoot.getElementById('root');
    if (!vs) {
      this._set('hdr', `<div class="empty">${esc(this.t('not_found'))}</div>`);
      this._set('tabs', ''); this._set('p-other', '');
      ['maparea', 'modes', 'ctx', 'opt-fan', 'opt-water', 'opt-rep', 'act', 'sub'].forEach((i) => this._set(i, ''));
      return;
    }
    const state = this._state;
    this.style.setProperty('--acc', STATE_COLOR[state]);
    this.style.setProperty('--pri', state === 'error' || STATE_COLOR[state] === '#8a94a6' ? '#4c8dff' : STATE_COLOR[state]);
    root.classList.toggle('off', state === 'unavailable');
    this._set('hdr', this._htmlHeader(state));
    const tab = this._ui.tab;
    const tabsChanged = this._set('tabs', this._htmlTabs());
    if (tabsChanged) {
      // underline width depends on rendered label metrics; measure after layout
      requestAnimationFrame(() => this._syncTabUnderline());
    }
    this.shadowRoot.getElementById('p-clean').hidden = tab !== 'clean';
    this.shadowRoot.getElementById('p-other').hidden = tab === 'clean';
    if (tab === 'clean') {
      this._set('modes', this._htmlModes());
      this._set('ctx', this._htmlCtx());
      this._set('opt-fan', this._htmlFan());
      this._set('opt-water', this._htmlWater());
      this._set('opt-rep', this._htmlRepeats());
      this._set('act', this._htmlAction(state));
      this._set('sub', this._htmlSub(state));
      this._syncMap();
    } else {
      const html = tab === 'care' ? this._htmlCare() : tab === 'settings' ? this._htmlSettings() : this._htmlManual();
      this._set('p-other', html);
      this._teardownMap();
    }
  }

  _headline(state) {
    const op = this._v('opmode');
    if (state === 'cleaning' && op && !/^(idle|standby|charging)$/i.test(op)) return this.tt('modes', op);
    return this.t('st_' + state);
  }
  _fmtMin(v) {
    if (v === null) return '—';
    return v >= 60 ? `${Math.floor(v / 60)} ${this.t('hr')} ${String(Math.round(v % 60)).padStart(2, '0')}` : `${Math.round(v)} ${this.t('min')}`;
  }
  _htmlHeader(state) {
    const vs = this._vs;
    const batt = this._n('battery') ?? (Number.isFinite(+vs.attributes.battery_level) ? +vs.attributes.battery_level : null);
    const chg = this._v('charging');
    let bicon = 'mdi:battery-unknown';
    if (batt !== null) {
      const lvl = Math.round(batt / 10) * 10;
      bicon = chg === 'Charging'
        ? (lvl >= 100 ? 'mdi:battery-charging-100' : `mdi:battery-charging-${Math.max(lvl, 10)}`)
        : lvl >= 100 ? 'mdi:battery' : lvl <= 0 ? 'mdi:battery-outline' : `mdi:battery-${lvl}`;
    }
    const bcls = batt === null ? 'ok' : batt <= 20 ? 'low' : batt <= 40 ? 'mid' : 'ok';
    const chgTxt = chg === 'Charging' ? this.t('charging') : chg === 'Charging complete' ? this.t('charged') : chg === 'Going to charge' ? this.t('going_charge') : '';
    const name = this._cfg.name || vs.attributes.friendly_name?.replace(/\s+vacuum$/i, '') || 'Dreame MC1808';

    const faultCode = Number(vs.attributes.fault ?? this._v('fault') ?? this._v('warn') ?? 0) || 0;
    let sub = '', subCls = '';
    if (faultCode !== 0 || state === 'error') {
      const d = this._attr('fault', 'description') || this._attr('warn', 'description');
      sub = `<ha-icon icon="mdi:alert-circle"></ha-icon>${esc(this.t('fault'))}${faultCode ? ' ' + faultCode : ''}${d ? ' · ' + esc(this.tt('faults', d)) : ''}`;
      subCls = 'bad';
    } else {
      sub = esc(chgTxt || this.t('st_' + state));
    }

    const ct = this._n('clean_time'), ca = this._n('clean_area');

    return `<div class="hrow">
      <div class="avatar ${state === 'cleaning' ? 'live' : ''}"><ha-icon icon="${state === 'error' ? 'mdi:robot-vacuum-alert' : this._docked ? 'mdi:robot-vacuum-variant' : 'mdi:robot-vacuum'}"></ha-icon></div>
      <div class="title">
        <div class="name">${esc(name)}</div>
        <div class="status">${esc(this._headline(state))}</div>
        <div class="sub ${subCls}">${sub}</div>
      </div>
    </div>
    <div class="live-stats">
      <div class="stat"><div class="si"><ha-icon icon="mdi:crop-free"></ha-icon></div>
        <div class="sv"><b>${ca === null ? '—' : `${Math.round(ca * 10) / 10} ${this.t('m2')}`}</b></div></div>
      <div class="stat"><div class="si"><ha-icon icon="mdi:history"></ha-icon></div>
        <div class="sv"><b>${esc(this._fmtMin(ct))}</b></div></div>
      <div class="stat battstat ${bcls}"><div class="si"><ha-icon icon="${bicon}"></ha-icon></div>
        <div class="sv"><b>${batt === null ? '—' : Math.round(batt) + '%'}</b></div></div>
    </div>`;
  }

  _htmlTabs() {
    const tabs = [['clean', 'mdi:broom'], ['care', 'mdi:wrench-clock'], ['settings', 'mdi:cog'], ['manual', 'mdi:gamepad-variant']]
      .filter(([k]) => k !== 'manual' || this._cfg.show_manual !== false);
    return tabs.map(([k, ic]) => `<button class="tab ${this._ui.tab === k ? 'on' : ''}" data-a="tab" data-v="${k}"><ha-icon icon="${ic}"></ha-icon><span class="tlbl">${esc(this.t('tab_' + k))}</span></button>`).join('');
  }
  _syncTabUnderline() {
    // All tab cells have equal width; the underline is intentionally identical for every active tab.
  }

  _htmlModes() {
    const modes = [['rooms', 'mdi:floor-plan'], ['all', 'mdi:home-floor-0'], ['zone', 'mdi:vector-rectangle']];
    return `<div class="seg">${modes.map(([k, ic]) => `<button class="${this._ui.mode === k ? 'on' : ''}" data-a="mode" data-v="${k}"><ha-icon icon="${ic}"></ha-icon>${esc(this.t('mode_' + k))}</button>`).join('')}</div>`;
  }
  _htmlCtx() {
    const ui = this._ui;
    if (ui.mode === 'rooms') {
      const rooms = this._rooms();
      if (!rooms.length) return `<div class="ctxnote"><ha-icon icon="mdi:map-outline"></ha-icon>${esc(this.t('need_map'))}</div>`;
      return `<div class="chips scroll">
        <button class="chip ghost" data-a="rooms_all"><ha-icon icon="mdi:check-all"></ha-icon>${this.t('all')}</button>
        ${rooms.map((r) => {
          const idx = ui.sel.indexOf(r.id);
          const c = roomColor(r.id) || [140, 150, 170];
          return `<button class="chip ${idx >= 0 ? 'on' : ''}" data-a="room" data-v="${esc(r.id)}"><span class="dot" style="background:rgb(${c.join(',')})">${idx >= 0 ? idx + 1 : ''}</span>${esc(this._roomName(r))}</button>`;
        }).join('')}
        ${ui.sel.length ? `<button class="chip ghost" data-a="rooms_clear"><ha-icon icon="mdi:close"></ha-icon>${this.t('clear')}</button>` : ''}
      </div>`;
    }
    if (ui.mode === 'zone') {
      if (ui.zone?.vac) {
        return `<div class="chips">
          <div class="chip on"><ha-icon icon="mdi:vector-rectangle"></ha-icon>${this.t('zone_selected')}</div>
          <button class="chip ghost" data-a="zone_clear"><ha-icon icon="mdi:close"></ha-icon>${this.t('clear')}</button>
        </div>`;
      }
      return `<div class="ctxnote"><ha-icon icon="mdi:gesture-tap"></ha-icon>${esc(this._map ? this.t('hint_zone') : this.t('need_map'))}</div>`;
    }
    return `<div class="ctxnote"><ha-icon icon="mdi:radar"></ha-icon>${esc(this.t('hint_all'))}</div>`;
  }
  _htmlFan() {
    const fan = this._fanList(), fi = this._fanIdx();
    return `<label>${this.t('suction')}</label><div class="seg">${fan.map((f, i) => `<button class="${i === fi ? 'on' : ''}" data-a="fan" data-v="${esc(f)}">${esc(this.tt('fan', f))}</button>`).join('')}</div>`;
  }
  _htmlWater() {
    if (!this._ents.water) return `<label>${this.t('water')}</label><div class="seg"><button disabled>—</button></div>`;
    const attached = this._waterTankAttached();
    const disabled = attached !== true ? ' disabled' : '';
    const wo = this._waterOpts(), wi = this._waterIdx();
    return `<label>${this.t('water')}</label><div class="seg">${wo.map((w, i) => `<button class="${i === wi ? 'on' : ''}" data-a="water" data-v="${esc(w)}"${disabled}>${esc(this.tt('wl', w))}</button>`).join('')}</div>`;
  }
  _htmlRepeats() {
    const active = this._ui.mode !== 'all';
    const kind = this._ui.mode === 'zone' ? 'zone' : 'rooms';
    const selected = active ? clamp(this._repeats(kind), 1, 3) : 1;
    return `<label>${this.t('repeats')}</label>
      <div class="seg">${[1, 2, 3].map((n) => `<button class="${selected === n ? 'on' : ''}" data-a="rep" data-v="${n}"${active ? '' : ' disabled'}>x${n}</button>`).join('')}</div>`;
  }
  _htmlAction(state) {
    const ui = this._ui;
    const busy = state === 'cleaning' || state === 'paused' || state === 'returning';
    if (!busy) {
      let label = this.t('start_all'), dis = false;
      if (ui.mode === 'rooms') { label = ui.sel.length ? `${this.t('start_rooms')} · ${ui.sel.length}` : this.t('pick_rooms'); dis = !ui.sel.length; }
      if (ui.mode === 'zone') { label = ui.zone?.vac ? this.t('start_zone') : this.t('draw_zone'); dis = !ui.zone?.vac; }
      return `<button class="btn pri" data-a="start" ${dis ? 'disabled' : ''}><ha-icon icon="mdi:play"></ha-icon>${esc(label)}</button>`;
    }
    if (state === 'cleaning') return `<button class="btn pri" data-a="pause"><ha-icon icon="mdi:pause"></ha-icon>${this.t('pause')}</button>`;
    if (state === 'paused') return `<button class="btn pri" data-a="resume"><ha-icon icon="mdi:play"></ha-icon>${this.t('resume')}</button>`;
    return `<button class="btn" data-a="locate"><ha-icon icon="mdi:map-marker-radius"></ha-icon>${this.t('locate')}</button>`;
  }
  _htmlDockButton(state, label = this.t('home')) {
    const returning = state === 'returning';
    const action = returning ? 'stop' : 'home';
    const icon = returning ? 'mdi:stop' : 'mdi:home-import-outline';
    const cls = returning ? 'danger' : '';
    return `<button class="btn ${cls}" data-a="${action}"><ha-icon icon="${icon}"></ha-icon>${esc(returning ? this.t('stop') : label)}</button>`;
  }
  _htmlSub(state) {
    const busy = state === 'cleaning' || state === 'paused' || state === 'returning';
    const b = (a, ic, label, cls = '') => `<button class="btn ${cls}" data-a="${a}"><ha-icon icon="${ic}"></ha-icon>${esc(label)}</button>`;
    if (!busy) return b('locate', 'mdi:map-marker-radius', this.t('locate')) + this._htmlDockButton(state);
    if (state === 'returning') return b('locate', 'mdi:map-marker-radius', this.t('locate')) + this._htmlDockButton(state);
    return this._htmlDockButton(state) + b('stop', 'mdi:stop', this.t('stop'), 'danger');
  }

  _htmlCare() {
    const items = [
      ['main_brush', 'life_main', 'left_main', 'b_reset_main'],
      ['side_brush', 'life_side', 'left_side', 'b_reset_side'],
      ['filter', 'life_filter', 'left_filter', 'b_reset_filter'],
    ];
    const R = 29, C = 2 * Math.PI * R;
    const vals = items.map(([, lk]) => this._n(lk));
    const gauges = items.map(([label, lk, hk, bk], i) => {
      const pct = vals[i], left = this._n(hk);
      const col = consumableColor(pct);
      const off = pct === null ? C : C * (1 - clamp(pct, 0, 100) / 100);
      const armed = this._ui.armed === bk;
      const glowId = `consumable-glow-${i}`;
      const glow = pct === null ? '' : `
        <circle cx="35" cy="35" r="${R}" fill="none" stroke="${col}" stroke-width="7" stroke-linecap="round"
          stroke-dasharray="${C.toFixed(2)}" stroke-dashoffset="${off.toFixed(2)}"
          opacity=".62" filter="url(#${glowId})"/>
      `;
      return `<div class="card gauge">
        <div class="ring"><svg viewBox="0 0 70 70" overflow="visible">
          <defs>
            <filter id="${glowId}" x="-40%" y="-40%" width="180%" height="180%" filterUnits="objectBoundingBox" color-interpolation-filters="sRGB">
              <feGaussianBlur stdDeviation="2.8" />
            </filter>
          </defs>
          <circle cx="35" cy="35" r="${R}" fill="none" stroke="currentColor" stroke-opacity=".13" stroke-width="7"/>
          ${glow}
          <circle cx="35" cy="35" r="${R}" fill="none" stroke="${col}" stroke-width="7" stroke-linecap="round"
            stroke-dasharray="${C.toFixed(2)}" stroke-dashoffset="${off.toFixed(2)}"/></svg>
          <div class="v">${pct === null ? '—' : Math.round(pct) + '%'}</div></div>
        <div class="gn">${esc(this.t(label))}</div>
        <div class="gl">${left === null ? '' : `${Math.round(left)} ${this.t('hr')} ${this.t('left')}`}</div>
        ${this._ents[bk] ? `<button class="rbtn ${armed ? 'arm' : ''}" data-a="reset" data-v="${bk}">${armed ? this.t('reset_confirm') : this.t('reset')}</button>` : ''}
      </div>`;
    }).join('');

    const ta = this._n('total_area'), tt = this._n('total_time'), tc = this._n('total_count');
    return `<div class="block"><div class="sect">${this.t('consumables')}</div><div class="grid g3">${gauges}</div></div>
      <div class="block"><div class="card note">${esc(this.t('care_note'))}</div></div>
      <div class="block"><div class="sect">${this.t('totals')}</div>
        <div class="grid g3">
          <div class="tile"><b>${ta === null ? '—' : Math.round(ta)}</b><span>${this.t('total_area')}, ${this.t('m2')}</span></div>
          <div class="tile"><b>${esc(this._fmtMin(tt))}</b><span>${this.t('total_time')}</span></div>
          <div class="tile"><b>${tc === null ? '—' : Math.round(tc)}</b><span>${this.t('total_count')}</span></div>
        </div></div>`;
  }

  _htmlSettings() {
    const dnd = this._s('dnd'), dndOn = dnd?.state === 'on';
    const ts = (k) => { const v = this._v(k); return v ? String(v).slice(0, 5) : ''; };
    const vol = this._n('volume');
    const sm = this._s('save_map');
    const upd = this._v('map_updated');
    const canRefresh = !!this._ents.b_refresh_map && this._s('b_refresh_map')?.state !== 'unavailable' && !this._ui.mapBusy;
    const card = (icon, title, hint, right, extra = '') => `<div class="card">
      <div class="li"><div class="ico"><ha-icon icon="${icon}"></ha-icon></div>
        <div class="txt"><b>${esc(title)}</b><small>${esc(hint)}</small></div>${right}</div>${extra}</div>`;
    let quiet = '';
    if (dnd) {
      quiet = card('mdi:bell-sleep', this.t('dnd'), this.t('dnd_hint'),
        `<button class="tg ${dndOn ? 'on' : ''}" data-a="toggle" data-v="dnd" role="switch" aria-checked="${dndOn}"></button>`,
        `<div class="times">
          <label>${this.t('dnd_from')}<input type="time" data-a="time" data-v="dnd_start" value="${ts('dnd_start')}"></label>
          <label>${this.t('dnd_to')}<input type="time" data-a="time" data-v="dnd_stop" value="${ts('dnd_stop')}"></label>
        </div>`);
    }
    let sound = '';
    if (this._ents.volume) {
      sound = card('mdi:volume-high', this.t('volume'), this.t('volume_hint'),
        this._ents.b_sound ? `<button class="iconbtn" style="color:var(--acc);background:color-mix(in srgb,var(--acc) 14%,transparent)" data-a="sound" title="${esc(this.t('test_sound'))}"><ha-icon icon="mdi:play-circle-outline"></ha-icon></button>` : '',
        `<div class="slidebox"><input type="range" min="0" max="100" step="5" value="${vol ?? 0}" data-a="volume"><b id="volv">${vol === null ? '—' : Math.round(vol) + '%'}</b></div>`);
    }
    const waterTank = this._waterTankAttached();
    const waterTankLabel = waterTank === true ? this.t('water_attached') : this.t('water_removed');
    const waterTankIcon = waterTank === true ? 'mdi:water-check-outline' : 'mdi:water-off-outline';
    const waterTankColor = waterTank === true ? 'var(--ok)' : 'var(--bad)';
    const waterTankCard = `<div class="card water-tank-card">
      <div class="li">
        <div class="ico"><ha-icon icon="${waterTankIcon}"></ha-icon></div>
        <div class="txt">
          <b>${esc(this.t('water_tank'))}</b>
          <small class="water-tank-state" style="color:${waterTankColor}">${esc(waterTankLabel)}</small>
        </div>
      </div>
    </div>`;
    let mapCard = '';
    if (sm) {
      mapCard = card('mdi:content-save-cog-outline', this.t('save_map'), this.t('save_map_hint'),
        `<button class="tg ${sm.state === 'on' ? 'on' : ''}" data-a="toggle" data-v="save_map" role="switch" aria-checked="${sm.state === 'on'}"></button>`);
    }
    const lastUpdated = upd ? `${this.t('last_updated')} ${this._ago(upd)}` : this.t('last_updated');
    const diag = `<div class="card">
      <div class="li"><div class="ico"><ha-icon icon="mdi:map-clock-outline"></ha-icon></div>
        <div class="txt"><b>${esc(this.t('refresh_map'))}</b><small>${esc(lastUpdated)}</small></div>
        <div class="icon-actions">
          <button class="iconbtn ${this._ui.mapBusy ? 'spin' : ''}" style="color:var(--acc);background:color-mix(in srgb,var(--acc) 14%,transparent)" data-a="refresh_map" ${canRefresh ? '' : 'disabled'} title="${esc(this.t('refresh_map'))}"><ha-icon icon="mdi:refresh"></ha-icon></button>
        </div></div>
    </div>`;
    return `<div class="grid g2">${waterTankCard}${quiet}${sound}${mapCard}${diag}</div>`;
  }

  _htmlManual() {
    const b = (dir, icon, label) => `<button data-hold="${dir}" aria-label="${esc(label)}"><ha-icon icon="${icon}"></ha-icon></button>`;
    const spd = SPEEDS.map(([k]) => `<button class="${this._ui.speed === k ? 'on' : ''}" data-a="speed" data-v="${k}">${esc(this.t('spd_' + k))}</button>`).join('');
    const note = this._remoteActive
      ? `<div class="card note" style="color:var(--acc);font-weight:650;text-align:center">${this.t('manual_hint_active')}</div>`
      : `<div class="card note" style="text-align:center">${this.t('manual_hint_idle')}</div>`;
    const dockControl = this._remoteActive
      ? `<button class="btn" data-a="exit_control"><ha-icon icon="mdi:exit-to-app"></ha-icon>${esc(this.t('exit_control'))}</button>`
      : this._htmlDockButton(this._state, this.t('dock'));
    return `${note}
      <div class="block"><div class="sect">${this.t('speed')}</div><div style="height:40px"><div class="seg">${spd}</div></div></div>
      <div class="block">
        <div class="pad">
          <span class="c"></span>${b('forward', 'mdi:chevron-up', 'forward')}<span class="c"></span>
          ${b('left', 'mdi:chevron-left', 'left')}<span class="c"><ha-icon icon="mdi:robot-vacuum" style="--mdc-icon-size:26px"></ha-icon></span>${b('right', 'mdi:chevron-right', 'right')}
          <span class="c"></span>${b('back', 'mdi:chevron-down', 'back')}<span class="c"></span>
        </div>
      </div>
      <div class="block"><div style="height:46px">${dockControl}</div></div>`;
  }

  _ago(iso) {
    const ms = Date.now() - new Date(iso).getTime();
    if (!Number.isFinite(ms)) return '';
    const m = Math.round(ms / 60000);
    if (m < 1) return this.t('just_now');
    if (m < 60) return `${m} ${this.t('min')} ${this.t('ago')}`;
    const hh = Math.floor(m / 60);
    if (hh < 48) return `${hh} ${this.t('hr')} ${this.t('ago')}`;
    return `${Math.floor(hh / 24)} ${this._lang === 'ru' ? 'дн.' : 'd'} ${this.t('ago')}`;
  }

  _syncRasterPath(img, revision) {
    const state = this._state;
    const freshMapFrame = this._rasterPathRevision !== null
      && revision !== null
      && revision !== this._rasterPathRevision;

    if (this._rasterPathState === null) {
      this._rasterPathState = state;
      this._rasterPathCycleActive = ['cleaning', 'paused', 'returning'].includes(state);
      if (this._rasterPathCycleActive) this._rasterPathCycle = 1;
      this._rasterPathVisible = !this._manualRasterPathSuppressed;
      this._rasterPathHideRevision = null;
      this._rasterPathRevision = revision;
      return;
    }

    if (state === 'docked' || state === 'charging') {
      this._rasterPathCycleActive = false;
    }

    if (state === 'cleaning' && !this._rasterPathCycleActive) {
      this._rasterPathCycle += 1;
      this._rasterPathCycleActive = true;
      this._manualRasterPathSuppressed = false;
      this._rasterPathVisible = false;
      this._rasterPathHideRevision = revision;
    }

    if (this._manualRasterPathSuppressed) {
      this._rasterPathVisible = false;
      this._rasterPathHideRevision = revision;
    } else if (!this._rasterPathVisible && freshMapFrame) {
      this._rasterPathVisible = true;
      this._rasterPathHideRevision = null;
    }

    this._rasterPathState = state;
    this._rasterPathRevision = revision;
  }

  /* ================= MAP ================= */
  _syncMap() {
    const area = this.shadowRoot.getElementById('maparea');
    if (!area) return;
    const img = this._s('image');
    const revision = img?.attributes?.map_fetched_at || img?.attributes?.entity_picture || img?.last_updated || null;
    this._syncRasterPath(img, revision);
    const hasMap = img && img.state !== 'unavailable' && img.attributes?.entity_picture;
    if (!hasMap) {
      this._teardownMap();
      this._map = null; this._mapKey = null;
      const me = this._v('map_error');
      this._set('maparea', `<div class="nomap"><ha-icon icon="mdi:map-outline"></ha-icon><b>${esc(this.t('no_map'))}</b><small>${esc(this.t('no_map_sub'))}</small>${me && me !== 'OK' ? `<small style="color:var(--bad)">${esc(me)}</small>` : ''}</div>`);
      this._refreshMapFoot();
      return;
    }
    const calibration = img.attributes.calibration_points || [];
    const key = `${img.state}|${revision}|${JSON.stringify(calibration)}`;
    if (key !== this._mapKey) { this._mapKey = key; this._loadMap(img); }
    else if (this._map) {
      this._scheduleCompose();
      this._paintOverlay();
    }
    this._refreshMapFoot();
  }

  _shouldHoldReturningMapGeometry(previousMap, w, h) {
    return this._state === 'returning'
      && !!previousMap?.crop
      && previousMap.w === w
      && previousMap.h === h;
  }

  _loadMap(img) {
    const rawUrl = this._hass.hassUrl ? this._hass.hassUrl(img.attributes.entity_picture) : img.attributes.entity_picture;
    const revision = img.attributes.map_fetched_at || img.last_updated || Date.now();
    const url = /^data:/i.test(rawUrl) ? rawUrl : `${rawUrl}${rawUrl.includes('?') ? '&' : '?'}t=${encodeURIComponent(revision)}`;
    const previousMap = this._map;
    const im = new Image();
    const myKey = this._mapKey;
    im.onload = () => {
      if (myKey !== this._mapKey) return;
      const w = im.naturalWidth, h = im.naturalHeight;
      if (!w || !h) return;
      const cv = document.createElement('canvas');
      cv.width = w; cv.height = h;
      const cx = cv.getContext('2d', { willReadFrequently: true });
      cx.drawImage(im, 0, 0);
      let src = null;
      try { src = cx.getImageData(0, 0, w, h); } catch (e) { src = null; }
      this._map = { w, h, src, im, cycle: this._rasterPathCycle, owner: null, rooms: [], tfCal: makeTransform(img.attributes.calibration_points), tf: null, crop: null, floor: null, path: null, bright: null, sprites: [] };
      this._map.tf = this._map.tfCal;
      this._detectRooms();
      this._analyze();
      const holdReturningGeometry = this._shouldHoldReturningMapGeometry(previousMap, w, h);
      const stableGeometry = !!previousMap?.crop && !!this._map.crop
        && previousMap.w === w && previousMap.h === h
        && Math.abs(previousMap.crop.x - this._map.crop.x) <= 2
        && Math.abs(previousMap.crop.y - this._map.crop.y) <= 2
        && Math.abs(previousMap.crop.w - this._map.crop.w) <= 2
        && Math.abs(previousMap.crop.h - this._map.crop.h) <= 2;
      if (holdReturningGeometry) {
        this._map.crop = { ...previousMap.crop };
        this._map.floorBox = previousMap.floorBox ? [...previousMap.floorBox] : null;
        if (previousMap.tf) this._map.tf = previousMap.tf;
      } else if (stableGeometry && previousMap?.tf) {
        this._map.tf = previousMap.tf;
      } else {
        this._chooseTransform();
      }
      const sameRasterCycle = !!previousMap
        && previousMap.w === w
        && previousMap.h === h
        && previousMap.cycle === this._map.cycle;
      const preservePosition = sameRasterCycle && !!this._dispPos && !!previousMap?.tf;
      if (!preservePosition) {
        this._stopPosAnim();
        this._posTarget = null;
        this._dispPos = null;
      }
      const mapDomExists = !!this.shadowRoot.getElementById('mapwrap');
      if (!stableGeometry || !mapDomExists) this._buildMapDom();
      this._scheduleCompose();
      this._paintOverlay();
    };
    im.onerror = () => {};
    im.src = url;
  }
  /* find each room's colour region in the raster — independent of calibration */
  _detectRooms() {
    const m = this._map;
    const rooms = this._rooms();
    m.rooms = rooms.map((r, idx) => ({ id: r.id, idx, n: 0, cx: null, cy: null, px: null, v: [r.x0, r.y0, r.x1, r.y1] }));
    m.owner = null;
    if (!m.src || !rooms.length) return;
    const { w, h, src } = m, d = src.data, N = w * h;
    const lut = new Map();
    m.rooms.forEach((r) => {
      const c = roomColor(r.id);
      if (!c) return;
      const k = pack(c[0], c[1], c[2]);
      if (!lut.has(k)) lut.set(k, r.idx);
    });
    if (!lut.size) return;
    const owner = new Int16Array(N).fill(-1);
    const acc = m.rooms.map(() => ({ n: 0, sx: 0, sy: 0, x0: 1e9, y0: 1e9, x1: -1e9, y1: -1e9 }));
    for (let i = 0; i < N; i++) {
      const p = i * 4;
      if (d[p + 3] < 24) continue;
      const idx = lut.get(pack(d[p], d[p + 1], d[p + 2]));
      if (idx === undefined) continue;
      owner[i] = idx;
      const a = acc[idx], x = i % w, y = (i / w) | 0;
      a.n++; a.sx += x; a.sy += y;
      if (x < a.x0) a.x0 = x; if (x > a.x1) a.x1 = x;
      if (y < a.y0) a.y0 = y; if (y > a.y1) a.y1 = y;
    }
    m.rooms.forEach((r, i) => {
      const a = acc[i];
      if (!a.n) return;
      r.n = a.n; r.cx = a.sx / a.n; r.cy = a.sy / a.n; r.px = [a.x0, a.y0, a.x1, a.y1];
    });
    m.owner = owner;
  }

  _analyze() {
    const m = this._map;
    if (!m || !m.src) return;
    const { w, h, src } = m, d = src.data, N = w * h;
    const floor = new Uint8Array(N), path = new Uint8Array(N), bright = new Uint8Array(N);
    let fx0 = 1e9, fy0 = 1e9, fx1 = -1e9, fy1 = -1e9;
    for (let i = 0; i < N; i++) {
      const p = i * 4;
      if (d[p + 3] < 24) continue;
      const r = d[p], g = d[p + 1], b = d[p + 2];
      if (near(r, g, b, MAP_OUTSIDE, 10)) continue;
      floor[i] = 1;
      if (near(r, g, b, MAP_PATH_COLOR, MAP_PATH_TOL)) path[i] = 1;
      const x = i % w, y = (i / w) | 0;
      if (x < fx0) fx0 = x; if (x > fx1) fx1 = x;
      if (y < fy0) fy0 = y; if (y > fy1) fy1 = y;
      const owned = m.owner && m.owner[i] >= 0;
      if (!owned && !path[i] && r >= 232 && g >= 232 && b >= 232) bright[i] = 1;
    }
    m.floor = floor; m.path = path; m.bright = bright;
    if (fx1 >= fx0 && fy1 >= fy0) {
      const padX = Math.max(3, Math.round((fx1 - fx0 + 1) * 0.10));
      const padY = Math.max(3, Math.round((fy1 - fy0 + 1) * 0.10));
      const cx0 = clamp(fx0 - padX, 0, w - 1), cy0 = clamp(fy0 - padY, 0, h - 1);
      const cx1 = clamp(fx1 + padX, cx0 + 1, w), cy1 = clamp(fy1 + padY, cy0 + 1, h);
      m.crop = { x: cx0, y: cy0, w: cx1 - cx0, h: cy1 - cy0 };
      m.floorBox = [fx0, fy0, fx1, fy1];
    } else {
      m.crop = { x: 0, y: 0, w, h };
      m.floorBox = null;
    }
    m.sprites = this._components(bright, w, h, 6, 8);
  }

  _components(mask, w, h, minSize, limit) {
    const seen = new Uint8Array(w * h);
    const out = [];
    const stack = [];
    for (let i = 0; i < w * h; i++) {
      if (!mask[i] || seen[i]) continue;
      stack.length = 0; stack.push(i); seen[i] = 1;
      let n = 0, sx = 0, sy = 0;
      while (stack.length) {
        const j = stack.pop();
        const x = j % w, y = (j / w) | 0;
        n++; sx += x; sy += y;
        for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
          const xx = x + dx, yy = y + dy;
          if (xx < 0 || yy < 0 || xx >= w || yy >= h) continue;
          const k = yy * w + xx;
          if (mask[k] && !seen[k]) { seen[k] = 1; stack.push(k); }
        }
      }
      if (n >= minSize) out.push({ n, cx: sx / n, cy: sy / n });
    }
    out.sort((a, b) => b.n - a.n);
    return out.slice(0, limit);
  }

  /* re-fit vacuum→pixel from the room regions actually present in the raster */
  _fitTransform() {
    const m = this._map;
    const base = m.tfCal;
    if (!base) return null;
    const o = base.fwd(0, 0), ex = base.fwd(1, 0), ey = base.fwd(0, 1);
    const a = ex[0] - o[0], c = ex[1] - o[1], b = ey[0] - o[0], d = ey[1] - o[1];
    if (![a, b, c, d].every(Number.isFinite)) return null;
    const ax = Math.abs(a) >= Math.abs(c) ? 0 : 1;
    const sxs = ax === 0 ? a : c;
    const sys = ax === 0 ? d : b;
    if (Math.abs(sxs) < 1e-9 || Math.abs(sys) < 1e-9) return null;
    const usable = m.rooms.filter((r) => r.n >= 24 && r.px && r.v.every((v) => typeof v === 'number')
      && (r.v[2] - r.v[0]) > 0 && (r.v[3] - r.v[1]) > 0);
    if (!usable.length) return null;
    let sw = 0, SX = 0, TX = 0, SY = 0, TY = 0;
    usable.forEach((r) => {
      const [vx0, vy0, vx1, vy1] = r.v, [px0, py0, px1, py1] = r.px;
      const u0 = ax === 0 ? px0 : py0, u1 = ax === 0 ? px1 : py1;
      const v0 = ax === 0 ? py0 : px0, v1 = ax === 0 ? py1 : px1;
      const mx = (u1 - u0) / (vx1 - vx0), my = (v1 - v0) / (vy1 - vy0);
      if (!(mx > 0 && my > 0)) return;
      const sX = Math.sign(sxs) * mx, sY = Math.sign(sys) * my;
      const tX = (sxs > 0 ? u0 : u1) - sX * vx0;
      const tY = (sys > 0 ? v0 : v1) - sY * vy0;
      sw += r.n; SX += sX * r.n; TX += tX * r.n; SY += sY * r.n; TY += tY * r.n;
    });
    if (!sw) return null;
    const sx = SX / sw, tx = TX / sw, sy = SY / sw, ty = TY / sw;
    return {
      fwd: (x, y) => { const u = sx * x + tx, v = sy * y + ty; return ax === 0 ? [u, v] : [v, u]; },
      inv: (u, v) => { const A = ax === 0 ? u : v, B = ax === 0 ? v : u; return [(A - tx) / sx, (B - ty) / sy]; },
    };
  }
  _scoreTransform(t) {
    const m = this._map;
    if (!t) return -1;
    let ok = 0, tot = 0;
    m.rooms.forEach((r) => {
      if (!r.n || !r.px || !r.v.every((v) => typeof v === 'number')) return;
      tot++;
      const [u, v] = t.fwd((r.v[0] + r.v[2]) / 2, (r.v[1] + r.v[3]) / 2);
      if (u >= r.px[0] - 2 && u <= r.px[2] + 2 && v >= r.px[1] - 2 && v <= r.px[3] + 2) ok++;
    });
    let score = tot ? ok / tot : 0;
    const ch = this._chargerVac();
    if (ch && m.floorBox) {
      const [u, v] = t.fwd(ch[0], ch[1]);
      const [x0, y0, x1, y1] = m.floorBox;
      if (u >= x0 - 4 && u <= x1 + 4 && v >= y0 - 4 && v <= y1 + 4) score += 0.5;
    }
    return score;
  }
  _chooseTransform() {
    const m = this._map;
    if (!m) return;
    const fit = this._fitTransform();
    const sCal = this._scoreTransform(m.tfCal);
    const sFit = this._scoreTransform(fit);
    m.tf = (fit && sFit > sCal) ? fit : m.tfCal;
  }

  _chargerVac() {
    let ch = this._s('image')?.attributes?.charger;
    if (Array.isArray(ch)) ch = { x: ch[0], y: ch[1] };
    if (
      !this._lastChargerVac
      && ch
      && typeof ch.x === 'number'
      && typeof ch.y === 'number'
    ) {
      this._lastChargerVac = [ch.x, ch.y];
    }
    return this._lastChargerVac ? [...this._lastChargerVac] : null;
  }
  _posVac() {
    let vp = this._s('image')?.attributes?.vacuum_position;
    if (Array.isArray(vp)) vp = { x: vp[0], y: vp[1] };
    if (vp && typeof vp.x === 'number' && typeof vp.y === 'number') return [vp.x, vp.y];
    return null;
  }

  _lastIntegrationMapPos() {
    let mp = this._s('image')?.attributes?.last_robot_map_position;
    if (Array.isArray(mp)) mp = { x: mp[0], y: mp[1] };
    if (mp && Number.isFinite(Number(mp.x)) && Number.isFinite(Number(mp.y))) {
      return [Number(mp.x), Number(mp.y)];
    }
    return null;
  }

  _lastIntegrationPosVac() {
    let vp = this._s('image')?.attributes?.last_robot_position;
    if (Array.isArray(vp)) vp = { x: vp[0], y: vp[1] };
    if (vp && Number.isFinite(Number(vp.x)) && Number.isFinite(Number(vp.y))) {
      return [Number(vp.x), Number(vp.y)];
    }
    return null;
  }
  _inCrop(px, py) {
    const m = this._map;
    if (!m?.crop) return false;
    const { x, y, w, h } = m.crop;
    return px >= x && py >= y && px <= x + w && py <= y + h;
  }
  _inPlan(px, py) {
    const m = this._map;
    if (!m) return false;
    if (m.floorBox) {
      const [x0, y0, x1, y1] = m.floorBox;
      const mx = Math.max(6, (x1 - x0) * 0.12), my = Math.max(6, (y1 - y0) * 0.12);
      return px >= x0 - mx && px <= x1 + mx && py >= y0 - my && py <= y1 + my;
    }
    return px >= 0 && py >= 0 && px <= m.w && py <= m.h;
  }
  _robotPixelUsable(p) {
    const m = this._map;
    if (!m || !Array.isArray(p) || p.length < 2) return false;
    const x = Number(p[0]), y = Number(p[1]);
    if (!Number.isFinite(x) || !Number.isFinite(y)) return false;
    if (m.crop) return this._inCrop(x, y);
    return x >= 0 && y >= 0 && x <= m.w && y <= m.h;
  }

  _rememberRobotPixel(pos) {
    const x = Number(pos?.[0]), y = Number(pos?.[1]);
    if (!Number.isFinite(x) || !Number.isFinite(y)) return;
    if (this._map && (x < 0 || y < 0 || x > this._map.w || y > this._map.h)) return;
    this._lastRobotPx = [x, y];
  }

  _projectRobotVac(vac, kind = 'stale') {
    const m = this._map;
    if (!m || !Array.isArray(vac) || vac.length < 2) return null;
    const x = Number(vac[0]), y = Number(vac[1]);
    if (!Number.isFinite(x) || !Number.isFinite(y)) return null;

    const transforms = [];
    if (kind === 'stale' && m.tfCal) transforms.push(m.tfCal);
    if (m.tf && !transforms.includes(m.tf)) transforms.push(m.tf);
    if (kind !== 'stale' && m.tfCal && !transforms.includes(m.tfCal)) transforms.push(m.tfCal);

    for (const transform of transforms) {
      try {
        const [u, v] = transform.fwd(x, y);
        if (!Number.isFinite(u) || !Number.isFinite(v)) continue;
        if (this._inPlan(u, v) || this._inCrop(u, v)) return [u, v];
      } catch (e) {}
    }
    return null;
  }

  _resolveRobot() {
    const m = this._map;
    if (!m) return this._robotPixelUsable(this._lastRobotPx)
      ? { p: [...this._lastRobotPx], kind: 'stale' }
      : null;

    if (this._docked) {
      const ch = this._chargerVac();
      if (ch) {
        const p = this._projectRobotVac(ch, 'dock');
        if (p) {
          this._rememberRobotPixel(p);
          return { p, kind: 'dock', vac: [...ch] };
        }
      }
    }

    const vp = this._posVac();
    if (vp) {
      this._rememberRobotVac(vp);
      const p = this._projectRobotVac(vp, 'live');
      if (p) {
        this._rememberRobotPixel(p);
        return { p, kind: 'live', vac: [...vp] };
      }
    }

    const persistedMap = this._lastIntegrationMapPos();
    if (persistedMap && this._robotPixelUsable(persistedMap)) {
      this._lastRobotPx = [...persistedMap];
      return { p: [...persistedMap], kind: 'stale' };
    }

    const persisted = this._lastIntegrationPosVac();
    if (persisted) {
      this._lastRobotVac = [...persisted];
      const p = this._projectRobotVac(persisted, 'stale');
      if (p) {
        this._rememberRobotPixel(p);
        return { p, kind: 'stale', vac: [...persisted] };
      }
    }

    if (this._lastRobotVac) {
      const p = this._projectRobotVac(this._lastRobotVac, 'stale');
      if (p) {
        this._rememberRobotPixel(p);
        return { p, kind: 'stale', vac: [...this._lastRobotVac] };
      }
    }

    if (this._robotPixelUsable(this._lastRobotPx)) {
      return { p: [...this._lastRobotPx], kind: 'stale' };
    }

    if (m.sprites.length) {
      const ch = this._chargerVac();
      let dock = null;
      if (ch) {
        const p = this._projectRobotVac(ch, 'dock');
        if (p) {
          dock = m.sprites.reduce((best, s) => {
            const dd = (s.cx - p[0]) ** 2 + (s.cy - p[1]) ** 2;
            return (!best || dd < best.dd) ? { s, dd } : best;
          }, null);
        }
      }
      const cand = m.sprites.find((s) => !dock || s !== dock.s) || m.sprites[0];
      if (cand && this._robotPixelUsable([cand.cx, cand.cy])) {
        this._rememberRobotPixel([cand.cx, cand.cy]);
        return { p: [cand.cx, cand.cy], kind: 'sprite' };
      }
    }

    return null;
  }

  _updateLivePosition() {
    const m = this._map;
    if (!m || !this.shadowRoot?.getElementById('robotg')) return;
    const fix = this._resolveRobot();
    if (!fix) {
      if (this._dispPos) { this._posKind = 'stale'; this._updateMarker(); }
      return;
    }
    const next = fix.p;
    this._posKind = fix.kind;
    const moved = !this._posTarget || Math.hypot(next[0] - this._posTarget[0], next[1] - this._posTarget[1]) > 0.25;
    if (!this._posTarget) {
      this._posTarget = [...next];
      this._dispPos = [...next];
      this._updateMarker();
      return;
    }
    this._posTarget = [...next];
    if (moved) {
      this._startPosAnim();
    } else if (!this._posAnim) {
      this._dispPos = [...next];
      this._updateMarker();
    }
  }

  _stopPosAnim() {
    if (this._posAnim) {
      cancelAnimationFrame(this._posAnim);
      this._posAnim = null;
    }
  }

  _startPosAnim() {
    this._stopPosAnim();
    const from = this._dispPos ? [...this._dispPos] : [...this._posTarget];
    const to = this._posTarget, t0 = performance.now(), dur = 2400;
    const step = (now) => {
      const k = clamp((now - t0) / dur, 0, 1), e = 1 - Math.pow(1 - k, 3);
      this._dispPos = [from[0] + (to[0] - from[0]) * e, from[1] + (to[1] - from[1]) * e];
      this._updateMarker();
      if (k < 1) this._posAnim = requestAnimationFrame(step);
      else {
        this._posAnim = null;
        this._dispPos = [...to];
        this._updateMarker();
      }
    };
    this._posAnim = requestAnimationFrame(step);
  }

  _updateMarker() {
    const m = this._map;
    const g = this.shadowRoot.getElementById('robotg');
    if (!m || !g) return;
    if (!this._dispPos || !m.crop) { g.innerHTML = ''; return; }
    const s = this._cssScale();
    const ring = 13 / s, dot = 5.5 / s, sw = 2 / s;
    if (!this._robotPixelUsable(this._dispPos)) { g.innerHTML = ''; return; }
    const rx = this._dispPos[0];
    const ry = this._dispPos[1];
    const stale = this._posKind === 'stale';
    g.innerHTML = `<g transform="translate(${rx.toFixed(2)} ${ry.toFixed(2)})" opacity="${stale ? '.55' : '1'}">
      <circle r="${ring.toFixed(2)}" fill="none" stroke="var(--acc)" stroke-width="${sw.toFixed(2)}" opacity=".85"
        ${stale ? `stroke-dasharray="${(3 / s).toFixed(2)} ${(3 / s).toFixed(2)}"` : ''}>
        <animate attributeName="r" values="${(ring * 0.75).toFixed(2)};${(ring * 1.7).toFixed(2)}" dur="1.8s" repeatCount="indefinite"/><animate attributeName="opacity" values=".85;0" dur="1.8s" repeatCount="indefinite"/>
      </circle>
      <circle r="${dot.toFixed(2)}" fill="var(--acc)" stroke="#fff" stroke-width="${sw.toFixed(2)}"/>
    </g>`;
  }

  _paintOverlay() {
    const m = this._map;
    const svg = this.shadowRoot.getElementById('mov');
    if (!m || !svg || !m.crop) return;
    this._updateMapBadge();
    const ui = this._ui;
    const wrap = this.shadowRoot.getElementById('mapwrap');
    if (wrap) wrap.className = 'mapwrap ' + (ui.mode === 'rooms' ? 'pick' : '');
    const s = this._cssScale();
    const fs = clamp(12 / s, 1, m.crop.w * 0.2);
    let out = '';

    const ch = this._chargerVac();
    let dockPx = null;

    if (m.tf && ch) {
      const [du, dv] = m.tf.fwd(ch[0], ch[1]);
      if (this._inPlan(du, dv) || this._inCrop(du, dv)) dockPx = [du, dv];
    }

    if (!dockPx && m.sprites.length) {
      const [cx, cy] = ch && m.tf ? m.tf.fwd(ch[0], ch[1]) : [m.sprites[0].cx, m.sprites[0].cy];
      const sprite = m.sprites.reduce((best, candidate) => {
        if (!best) return candidate;
        const db = (best.cx - cx) ** 2 + (best.cy - cy) ** 2;
        const dc = (candidate.cx - cx) ** 2 + (candidate.cy - cy) ** 2;
        return dc < db ? candidate : best;
      }, null);
      if (sprite) dockPx = [sprite.cx, sprite.cy];
    }

    if (dockPx) {
      const r = 9 / s;
      out += `<g transform="translate(${dockPx[0].toFixed(2)} ${dockPx[1].toFixed(2)})">
        <rect x="${(-r).toFixed(2)}" y="${(-r * 0.75).toFixed(2)}" width="${(r * 2).toFixed(2)}" height="${(r * 1.5).toFixed(2)}"
          rx="${(r * 0.45).toFixed(2)}" fill="rgba(10,16,28,.88)" stroke="var(--acc)" stroke-width="${(1.6 / s).toFixed(2)}"/>
        <path d="M ${(-r * 0.22).toFixed(2)} ${(-r * 0.34).toFixed(2)} L ${(r * 0.16).toFixed(2)} 0 L ${(-r * 0.05).toFixed(2)} 0 L ${(r * 0.22).toFixed(2)} ${(r * 0.36).toFixed(2)} L ${(-r * 0.16).toFixed(2)} 0 L ${(r * 0.05).toFixed(2)} 0 Z" fill="var(--acc)"/></g>`;
    }


    if (m.rooms.length) {
      const rooms = this._rooms();
      m.rooms.forEach((mr) => {
        if (mr.cx === null || mr.cx === undefined) return;
        const room = rooms.find((r) => r.id === mr.id);
        if (!room) return;
        const idx = ui.sel.indexOf(mr.id);
        if (idx >= 0 && ui.mode === 'rooms') {
          const rad = fs * 0.85;
          out += `<g transform="translate(${mr.cx.toFixed(2)} ${mr.cy.toFixed(2)})">
            <circle r="${rad.toFixed(2)}" fill="var(--acc)" stroke="#fff" stroke-width="${(1.6 / s).toFixed(2)}"/>
            <text text-anchor="middle" dy=".35em" font-size="${(fs * 0.95).toFixed(2)}" font-weight="800" fill="#fff" font-family="inherit">${idx + 1}</text></g>`;
        } else if (ui.mode !== 'zone') {
          out += `<text x="${mr.cx.toFixed(2)}" y="${mr.cy.toFixed(2)}" text-anchor="middle" dy=".35em"
            font-size="${fs.toFixed(2)}" font-weight="650" fill="#eaf1ff" fill-opacity="${ui.mode === 'rooms' ? 1 : .9}"
            stroke="rgba(6,10,20,.75)" stroke-width="${(fs * 0.3).toFixed(2)}" paint-order="stroke" font-family="inherit">${esc(this._roomName(room))}</text>`;
        }
      });
    }

    const z = ui.zone;
    if (ui.mode === 'zone' && z) {
      const x = Math.min(z.x0, z.x1), y = Math.min(z.y0, z.y1);
      const w = Math.abs(z.x1 - z.x0), h = Math.abs(z.y1 - z.y0);
      out += `<rect x="${x.toFixed(2)}" y="${y.toFixed(2)}" width="${w.toFixed(2)}" height="${h.toFixed(2)}"
        fill="var(--acc)" fill-opacity=".2" stroke="var(--acc)" stroke-width="${(1.8 / s).toFixed(2)}"
        stroke-dasharray="${(6 / s).toFixed(2)} ${(4 / s).toFixed(2)}" rx="${(3 / s).toFixed(2)}"/>`;
      [[x, y], [x + w, y], [x, y + h], [x + w, y + h]].forEach(([cx, cy]) => {
        out += `<circle cx="${cx.toFixed(2)}" cy="${cy.toFixed(2)}" r="${(4 / s).toFixed(2)}" fill="#fff" stroke="var(--acc)" stroke-width="${(1.6 / s).toFixed(2)}"/>`;
      });
    }
    out += '<g id="robotg"></g>';
    svg.innerHTML = out;

    const fix = this._resolveRobot();
    if (fix) {
      this._posKind = fix.kind;
      const changed = !this._posTarget
        || Math.abs(this._posTarget[0] - fix.p[0]) > 0.4
        || Math.abs(this._posTarget[1] - fix.p[1]) > 0.4;
      this._posTarget = fix.p;
      if (!this._dispPos) { this._dispPos = [...fix.p]; this._updateMarker(); }
      else if (changed) this._startPosAnim();
      else this._updateMarker();
    } else if (this._dispPos) {
      this._posKind = 'stale';
      this._updateMarker();
    } else {
      this._posKind = 'none';
    }

    const hint = this.shadowRoot.getElementById('maphint');
    if (hint) {
      const show = (ui.mode === 'rooms' && !ui.sel.length && this._rooms().length) || (ui.mode === 'zone' && !ui.zone);
      hint.innerHTML = show ? `<span>${esc(ui.mode === 'rooms' ? this.t('hint_rooms') : this.t('hint_zone'))}</span>` : '';
    }
    this._refreshMapFoot();
  }

  _maskCanvas(mask, w, h, colorFn) {
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    const cx = c.getContext('2d');
    const id = cx.createImageData(w, h), d = id.data;
    for (let i = 0; i < w * h; i++) {
      if (!mask[i]) continue;
      const col = colorFn ? colorFn(i) : [255, 255, 255];
      const p = i * 4;
      d[p] = col[0]; d[p + 1] = col[1]; d[p + 2] = col[2]; d[p + 3] = 255;
    }
    cx.putImageData(id, 0, 0);
    return c;
  }
  _upscaleCrop(canvas, crop, W, H) {
    const c = document.createElement('canvas'); c.width = W; c.height = H;
    const cx = c.getContext('2d', { willReadFrequently: true });
    cx.imageSmoothingEnabled = true; cx.imageSmoothingQuality = 'high';
    cx.drawImage(canvas, crop.x, crop.y, crop.w, crop.h, 0, 0, W, H);
    return cx.getImageData(0, 0, W, H).data;
  }
  _scheduleCompose() {
    if (this._composeRaf) return;
    this._composeRaf = requestAnimationFrame(() => { this._composeRaf = null; this._compose(); });
  }
  _compose() {
    const m = this._map;
    const wrap = this.shadowRoot.getElementById('mapwrap');
    const cv = this.shadowRoot.getElementById('mcv');
    if (!m || !wrap || !cv || !m.crop) return;
    const rect = wrap.getBoundingClientRect();
    if (rect.width < 8 || rect.height < 8) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const W = Math.max(2, Math.round(rect.width * dpr));
    const H = Math.max(2, Math.round(rect.height * dpr));
    if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
    const ctx = cv.getContext('2d');
    ctx.clearRect(0, 0, W, H);
    if (!m.src || !m.floor) {
      ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(m.im, m.crop.x, m.crop.y, m.crop.w, m.crop.h, 0, 0, W, H);
      return;
    }
    const acc = STATE_RGB[this._state] || STATE_RGB.docked;
    const pathCol = MAP_PATH_COLOR;
    const wallCol = mix3(WALL_COL, acc, 0.25);
    const crop = m.crop;
    const fm = this._upscaleCrop(this._maskCanvas(m.floor, m.w, m.h), crop, W, H);
    const pm = this._upscaleCrop(this._maskCanvas(m.path, m.w, m.h), crop, W, H);
    const roomsMode = this._ui.mode === 'rooms';
    let rm = null;
    if (roomsMode && m.owner && m.rooms.length) {
      const sel = new Set(this._ui.sel.map((id) => m.rooms.findIndex((r) => r.id === id)).filter((i) => i >= 0));
      const hasSel = sel.size > 0;
      rm = this._upscaleCrop(this._maskCanvas(m.owner, m.w, m.h, (i) => {
        const o = m.owner[i];
        if (o < 0) return [0, 0, 0];
        const base = roomColor(m.rooms[o]?.id) || [140, 150, 170];
        if (!hasSel) return base;
        return sel.has(o) ? mix3(base, [255, 255, 255], 0.18) : mix3(base, [36, 44, 62], 0.66);
      }), crop, W, H);
      const own = this._upscaleCrop(this._maskCanvas(Uint8Array.from(m.owner, (v) => (v >= 0 ? 1 : 0)), m.w, m.h), crop, W, H);
      for (let i = 0; i < W * H; i++) rm[i * 4 + 3] = own[i * 4 + 3];
    }
    const cov = new Float32Array(W * H);
    for (let i = 0; i < W * H; i++) cov[i] = smoothstep(0.30, 0.62, fm[i * 4 + 3] / 255);
    const out = ctx.createImageData(W, H), o = out.data;
    const g = Math.max(12, Math.round(W / 22));
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const i = y * W + x, p = i * 4, c0 = cov[i];
      if (c0 <= 0.004) { o[p + 3] = 0; continue; }
      let col = mix3(SURF_A, SURF_B, (x / W) * 0.45 + (y / H) * 0.55);
      if (x % g === 0 || y % g === 0) col = mix3(col, GRID_COL, 0.30);
      if (rm && rm[p + 3] > 30) col = mix3(col, [rm[p], rm[p + 1], rm[p + 2]], (rm[p + 3] / 255) * (this._ui.sel.length ? 0.62 : 0.48));
      const pa = this._rasterPathVisible ? smoothstep(0.22, 0.72, pm[p + 3] / 255) : 0;
      if (pa > 0.001) col = mix3(col, pathCol, pa * 0.92);
      const edge = c0 > 0.5 && (
        (x > 0 ? cov[i - 1] : 0) < 0.5 || (x < W - 1 ? cov[i + 1] : 0) < 0.5 ||
        (y > 0 ? cov[i - W] : 0) < 0.5 || (y < H - 1 ? cov[i + W] : 0) < 0.5);
      if (edge) col = mix3(col, wallCol, 0.92);
      o[p] = col[0]; o[p + 1] = col[1]; o[p + 2] = col[2]; o[p + 3] = Math.round(c0 * 255);
    }
    ctx.putImageData(out, 0, 0);
  }
  _mapBadgeHtml() {
    const opmode = String(this._v('opmode') || '').trim().toLowerCase();
    const mapping = opmode === 'fast mapping';
    const cleaning = this._state === 'cleaning' && !mapping;
    if (mapping) return `<span class="badge map"><i></i>${this.t('mapping')}</span>`;
    if (cleaning) return `<span class="badge"><i></i>${this.t('live')}</span>`;
    return '';
  }

  _updateMapBadge() {
    const el = this.shadowRoot?.querySelector?.('.mapstatus');
    if (el) el.innerHTML = this._mapBadgeHtml();
  }

  _buildMapDom() {
    const m = this._map;
    if (!m || !m.crop) return;
    this._teardownMap();
    const mode = this._ui.mode;
    const cls = mode === 'rooms' ? 'pick' : mode === 'zone' ? 'draw' : '';
    const st = this._state;
    const opmode = String(this._v('opmode') || '').trim().toLowerCase();
    const badge = this._mapBadgeHtml();
    const c = m.crop;
    this._cache.maparea = null;
    const controlsOpen = !!this._ui.mapToolsOpen;
    const zoom = Number.isFinite(this._ui.mapZoom) ? this._ui.mapZoom : 1;
    const lockIcon = controlsOpen ? 'mdi:lock-open-variant' : 'mdi:lock';
    const zoomControls = controlsOpen
      ? `<button class="iconbtn" data-a="map_zoom_in" title="Zoom in" aria-label="Zoom in"><ha-icon icon="mdi:plus"></ha-icon></button>
         <button class="iconbtn" data-a="map_zoom_out" title="Zoom out" aria-label="Zoom out"><ha-icon icon="mdi:minus"></ha-icon></button>
         <button class="iconbtn zoomreset" data-a="map_zoom_reset" title="Reset zoom to 100%" aria-label="Reset zoom to 100%"><ha-icon icon="mdi:undo-variant"></ha-icon></button>`
      : '';
    this.shadowRoot.getElementById('maparea').innerHTML =
      `<div class="maptools"><div class="mapstatus">${badge}</div><div class="mapzoomtools">
         <button class="iconbtn" data-a="map_tools_toggle" title="${controlsOpen ? 'Lock map controls' : 'Unlock map controls'}" aria-label="${controlsOpen ? 'Lock map controls' : 'Unlock map controls'}"><ha-icon icon="${lockIcon}"></ha-icon></button>
         ${zoomControls}
       </div></div>
       <div class="mapviewport" id="mapviewport">
         <div class="mapstage" id="mapstage">
           <div class="mapwrap ${cls}" id="mapwrap"><canvas id="mcv"></canvas><svg id="mov" viewBox="${c.x} ${c.y} ${c.w} ${c.h}" preserveAspectRatio="none"></svg></div>
         </div>
       </div>
       <div class="maphint" id="maphint"></div>`;
    const wrap = this.shadowRoot.getElementById('mapwrap');
    const viewport = this.shadowRoot.getElementById('mapviewport');
    this._updateMapViewportInteraction();
    this._fitMapWrap();
    this._centerMapViewport();
    if (typeof ResizeObserver !== 'undefined') {
      this._ro = new ResizeObserver(() => { this._fitMapWrap(); this._paintOverlay(); });
      this._ro.observe(this.shadowRoot.getElementById('maparea'));
    }
    viewport.addEventListener('pointerdown', (e) => this._mapGestureStart(e));
    viewport.addEventListener('pointermove', (e) => this._mapGestureMove(e));
    viewport.addEventListener('pointerup', (e) => this._mapGestureEnd(e));
    viewport.addEventListener('pointercancel', (e) => this._mapGestureEnd(e, true));
  }

  _captureMapViewport() {
    const viewport = this.shadowRoot?.getElementById('mapviewport');
    if (!viewport) return null;
    return {
      left: Number(viewport.scrollLeft) || 0,
      top: Number(viewport.scrollTop) || 0,
    };
  }

  _restoreMapViewport(position) {
    if (!position) return;
    const viewport = this.shadowRoot?.getElementById('mapviewport');
    if (!viewport) return;
    const maxLeft = Math.max(0, Number(viewport.scrollWidth) - viewport.clientWidth);
    const maxTop = Math.max(0, Number(viewport.scrollHeight) - viewport.clientHeight);
    viewport.scrollLeft = clamp(position.left, 0, maxLeft);
    viewport.scrollTop = clamp(position.top, 0, maxTop);
  }

  _updateMapViewportInteraction() {
    const viewport = this.shadowRoot?.getElementById('mapviewport');
    if (!viewport) return;
    const unlocked = !!this._ui.mapToolsOpen;
    const zoomed = (Number(this._ui.mapZoom) || 1) > 1;
    const drawing = this._ui.mode === 'zone';
    viewport.classList.toggle('unlocked', unlocked);
    viewport.classList.toggle('zoomed', zoomed);
    viewport.classList.toggle('draw', drawing);
    viewport.classList.remove('dragging');
    this._mapGesture = null;
  }

  _mapInside(e) {
    const wrap = this.shadowRoot?.getElementById('mapwrap');
    if (!wrap) return false;
    const r = wrap.getBoundingClientRect();
    return e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
  }

  _mapGestureStart(e) {
    const viewport = e.currentTarget;
    const mode = this._ui.mode;
    const unlocked = !!this._ui.mapToolsOpen;
    const zoomed = (Number(this._ui.mapZoom) || 1) > 1;
    if (!this._map || !this._mapInside(e)) return;
    if (e.pointerType === 'mouse' && e.button !== 0) return;

    if (mode === 'zone') {
      if (!unlocked || !this._map.tf) return;
      const [x, y] = this._mapPoint(e);
      this._mapGesture = { kind: 'zone', pointerId: e.pointerId, startX: e.clientX, startY: e.clientY };
      this._ui.zone = { x0: x, y0: y, x1: x, y1: y, drawing: true, vac: null };
      viewport.setPointerCapture?.(e.pointerId);
      e.preventDefault();
      this._paintOverlay();
      return;
    }

    if (mode === 'rooms' && (!zoomed || !unlocked)) {
      this._mapGesture = { kind: 'room', pointerId: e.pointerId, startX: e.clientX, startY: e.clientY, moved: false };
      if (unlocked) viewport.setPointerCapture?.(e.pointerId);
      return;
    }

    if (!unlocked) return;

    if (zoomed) {
      this._resetMapRubber(true);
      this._mapGesture = {
        kind: mode === 'rooms' ? 'room-or-pan' : 'pan',
        pointerId: e.pointerId,
        startX: e.clientX,
        startY: e.clientY,
        left: viewport.scrollLeft,
        top: viewport.scrollTop,
        moved: false,
      };
      viewport.setPointerCapture?.(e.pointerId);
      e.preventDefault();
    }
  }

  _mapGestureMove(e) {
    const g = this._mapGesture;
    const viewport = e.currentTarget;
    if (!g || g.pointerId !== e.pointerId) return;

    if (g.kind === 'zone') {
      const [x, y] = this._mapPoint(e);
      const z = this._ui.zone;
      if (!z?.drawing) return;
      z.x1 = x;
      z.y1 = y;
      this._paintOverlay();
      e.preventDefault();
      return;
    }

    if (g.kind === 'room') {
      if (Math.hypot(e.clientX - g.startX, e.clientY - g.startY) >= 4) g.moved = true;
      return;
    }

    const dx = e.clientX - g.startX;
    const dy = e.clientY - g.startY;
    if (g.kind === 'room-or-pan' && !g.moved) {
      if (Math.hypot(dx, dy) < 4) return;
      g.kind = 'pan';
      g.moved = true;
      viewport.classList.add('dragging');
    }
    if (g.kind !== 'pan') return;

    const scrollWidth = Number(viewport.scrollWidth);
    const scrollHeight = Number(viewport.scrollHeight);
    const maxLeft = Number.isFinite(scrollWidth) ? Math.max(0, scrollWidth - viewport.clientWidth) : Number.POSITIVE_INFINITY;
    const maxTop = Number.isFinite(scrollHeight) ? Math.max(0, scrollHeight - viewport.clientHeight) : Number.POSITIVE_INFINITY;
    const rawLeft = g.left - dx;
    const rawTop = g.top - dy;
    const nextLeft = clamp(rawLeft, 0, maxLeft);
    const nextTop = clamp(rawTop, 0, maxTop);
    viewport.scrollLeft = nextLeft;
    viewport.scrollTop = nextTop;

    const rubberX = rawLeft < 0
      ? -this._rubberValue(rawLeft)
      : rawLeft > maxLeft
        ? -this._rubberValue(rawLeft - maxLeft)
        : 0;
    const rubberY = rawTop < 0
      ? -this._rubberValue(rawTop)
      : rawTop > maxTop
        ? -this._rubberValue(rawTop - maxTop)
        : 0;
    this._setMapRubber(rubberX, rubberY, false);
    e.preventDefault();
  }

  _mapGestureEnd(e, cancelled = false) {
    const g = this._mapGesture;
    const viewport = e.currentTarget;
    if (!g || g.pointerId !== e.pointerId) return;

    viewport.releasePointerCapture?.(e.pointerId);
    viewport.classList.remove('dragging');
    this._mapGesture = null;
    this._resetMapRubber(false);

    if (cancelled) {
      if (g.kind === 'zone') {
        this._ui.zone = null;
        this._paintOverlay();
      }
      return;
    }

    if (g.kind === 'zone') {
      const z = this._ui.zone;
      if (!z?.drawing) return;
      z.drawing = false;
      const w = Math.abs(z.x1 - z.x0), h = Math.abs(z.y1 - z.y0);
      if (w < 3 || h < 3 || !this._map?.tf) {
        this._ui.zone = null;
      } else {
        const a = this._map.tf.inv(Math.min(z.x0, z.x1), Math.min(z.y0, z.y1));
        const b = this._map.tf.inv(Math.max(z.x0, z.x1), Math.max(z.y0, z.y1));
        z.vac = [
          Math.round(Math.min(a[0], b[0])),
          Math.round(Math.min(a[1], b[1])),
          Math.round(Math.max(a[0], b[0])),
          Math.round(Math.max(a[1], b[1])),
        ];
      }
      this._paintOverlay();
      this._render();
      return;
    }

    if (g.kind === 'room' || g.kind === 'room-or-pan') {
      if (g.moved) return;
      const [x, y] = this._mapPoint({ clientX: g.startX, clientY: g.startY });
      const id = this._roomAt(x, y);
      if (id !== null) this._toggleRoom(id);
    }
  }

  _rubberValue(delta) {
    const sign = delta < 0 ? -1 : 1;
    const amount = Math.min(72, Math.pow(Math.abs(delta), 0.78) * 1.65);
    return sign * amount;
  }

  _setMapRubber(x, y, animate) {
    const stage = this.shadowRoot?.getElementById('mapstage');
    if (!stage) return;
    if (this._mapRubberTimer) {
      clearTimeout(this._mapRubberTimer);
      this._mapRubberTimer = null;
    }
    const tx = Number.isFinite(x) ? x : 0;
    const ty = Number.isFinite(y) ? y : 0;
    this._mapRubber = { x: tx, y: ty };
    stage.classList.toggle('rubber-band', !!animate);
    stage.style.transform = (tx || ty) ? 'translate3d(' + tx + 'px, ' + ty + 'px, 0)' : '';
    if (animate) {
      this._mapRubberTimer = setTimeout(() => {
        stage.classList.remove('rubber-band');
        stage.style.transform = '';
        this._mapRubber = { x: 0, y: 0 };
        this._mapRubberTimer = null;
      }, 190);
    }
  }

  _resetMapRubber(instant = false) {
    if (instant) {
      const stage = this.shadowRoot?.getElementById('mapstage');
      if (this._mapRubberTimer) {
        clearTimeout(this._mapRubberTimer);
        this._mapRubberTimer = null;
      }
      if (!stage) {
        this._mapRubber = { x: 0, y: 0 };
        return;
      }
      stage.classList.remove('rubber-band');
      stage.style.transform = '';
      this._mapRubber = { x: 0, y: 0 };
      return;
    }
    if (!this._mapRubber.x && !this._mapRubber.y) return;
    this._setMapRubber(0, 0, true);
  }
  _fitMapWrap() {
    const area = this.shadowRoot.getElementById('maparea');
    const viewport = this.shadowRoot.getElementById('mapviewport');
    const stage = this.shadowRoot.getElementById('mapstage');
    const wrap = this.shadowRoot.getElementById('mapwrap');
    const mm = this._map;
    if (!area || !viewport || !stage || !wrap || !mm?.crop) return;
    const aw = viewport.clientWidth - 20, ah = viewport.clientHeight - 20;
    if (aw <= 0 || ah <= 0) return;
    const scale = Math.min(aw / mm.crop.w, ah / mm.crop.h);
    const zoom = clamp(Number(this._ui.mapZoom) || 1, MAP_ZOOM_MIN, MAP_ZOOM_MAX);
    const w = Math.max(8, mm.crop.w * scale * zoom);
    const h = Math.max(8, mm.crop.h * scale * zoom);
    const sw = Math.max(viewport.clientWidth, w + 20);
    const sh = Math.max(viewport.clientHeight, h + 20);
    stage.style.width = `${sw}px`;
    stage.style.height = `${sh}px`;
    wrap.style.width = `${w}px`;
    wrap.style.height = `${h}px`;
    wrap.style.left = `${(sw - w) / 2}px`;
    wrap.style.top = `${(sh - h) / 2}px`;
    this._scheduleCompose();
  }

  _centerMapViewport() {
    const viewport = this.shadowRoot.getElementById('mapviewport');
    const stage = this.shadowRoot.getElementById('mapstage');
    if (!viewport || !stage) return;
    viewport.scrollLeft = Math.max(0, (stage.scrollWidth - viewport.clientWidth) / 2);
    viewport.scrollTop = Math.max(0, (stage.scrollHeight - viewport.clientHeight) / 2);
  }

  _changeMapZoom(delta) {
    const current = clamp(Number(this._ui.mapZoom) || 1, MAP_ZOOM_MIN, MAP_ZOOM_MAX);
    const next = clamp(Math.round((current + delta) * 10) / 10, MAP_ZOOM_MIN, MAP_ZOOM_MAX);
    if (next === current) return;
    this._ui.mapZoom = next;
    this._updateMapViewportInteraction();
    this._fitMapWrap();
    this._centerMapViewport();
    this._paintOverlay();
  }

  _cssScale() {
    const wrap = this.shadowRoot.getElementById('mapwrap');
    if (!wrap || !this._map?.crop) return 1;
    return (wrap.getBoundingClientRect().width / this._map.crop.w) || 1;
  }
  _mapPoint(e) {
    const wrap = this.shadowRoot.getElementById('mapwrap');
    const r = wrap.getBoundingClientRect();
    const c = this._map.crop;
    return [clamp(c.x + ((e.clientX - r.left) / r.width) * c.w, c.x, c.x + c.w),
            clamp(c.y + ((e.clientY - r.top) / r.height) * c.h, c.y, c.y + c.h)];
  }
  _roomAt(px, py) {
    const m = this._map;
    if (!m?.owner) return null;
    const x = Math.round(px), y = Math.round(py);
    for (let rad = 0; rad <= 6; rad++) {
      for (let dy = -rad; dy <= rad; dy++) for (let dx = -rad; dx <= rad; dx++) {
        if (Math.max(Math.abs(dx), Math.abs(dy)) !== rad) continue;
        const xx = x + dx, yy = y + dy;
        if (xx < 0 || yy < 0 || xx >= m.w || yy >= m.h) continue;
        const o = m.owner[yy * m.w + xx];
        if (o >= 0) return m.rooms[o]?.id ?? null;
      }
    }
    return null;
  }
  _toggleRoom(id) {
    const sel = this._ui.sel;
    const i = sel.indexOf(id);
    if (i >= 0) sel.splice(i, 1); else sel.push(id);
    this._scheduleCompose();
    this._paintOverlay();
    this._render();
  }


  _refreshMapFoot() {
    const age = this.shadowRoot.getElementById('mapage');
    if (age) {
      const upd = this._v('map_updated');
      age.textContent = upd ? `${this.t('map_updated_line')} ${this._ago(upd)}` : this.t('no_map');
    }
  }

  _onClick(e) {
    const el = e.target.closest('[data-a]');
    if (!el || el.tagName === 'INPUT') return;
    const a = el.dataset.a, v = el.dataset.v, ui = this._ui;
    switch (a) {
      case 'tab': {
        const savedViewport = ui.tab === 'clean' ? this._captureMapViewport() : null;
        if (savedViewport) this._savedMapViewport = savedViewport;
        if (ui.tab === 'manual' && v !== 'manual') this._exitRemote();
        ui.tab = v; ui.armed = null;
        this._render();
        if (v === 'clean' && this._map) {
          this._buildMapDom();
          this._restoreMapViewport(this._savedMapViewport);
          this._scheduleCompose();
          this._paintOverlay();
        }
        break;
      }
      case 'mode': {
        const savedViewport = this._captureMapViewport();
        ui.mode = v;
        this._render();
        if (this._map) {
          this._buildMapDom();
          this._restoreMapViewport(savedViewport);
          this._scheduleCompose();
          this._paintOverlay();
        }
        break;
      }
      case 'room': { const r = this._rooms().find((x) => String(x.id) === v); if (r) this._toggleRoom(r.id); break; }
      case 'rooms_all': ui.sel = this._rooms().map((r) => r.id); this._scheduleCompose(); this._paintOverlay(); this._render(); break;
      case 'rooms_clear': ui.sel = []; this._scheduleCompose(); this._paintOverlay(); this._render(); break;
      case 'zone_clear': ui.zone = null; this._paintOverlay(); this._render(); break;
      case 'fan': ui.fanOpt = { v, t: Date.now() }; this._render(); this._f(this._vac('set_fan_speed', { fan_speed: v })); break;
      case 'water':
        if (this._ents.water && this._waterTankAttached() === true) {
          ui.waterOpt = { v, t: Date.now() };
          this._render();
          this._f(this._call('select', 'select_option', { option: v }, { entity_id: this._ents.water }));
        }
        break;
      case 'rep': this._setRepeats(Number(v)); break;
      case 'speed': ui.speed = v; this._render(); break;
      case 'start': this._start(); break;
      case 'resume': this._f(this._vac('start')); break;
      case 'pause': this._f(this._vac('pause')); break;
      case 'stop': this._f(this._vac('stop')); break;
      case 'home': this._exitRemote(); this._f(this._vac('return_to_base')); break;
      case 'exit_control': this._deactivateManualControl(); break;
      case 'locate': this._f(this._vac('locate')); this._toast(this.t('started')); break;
      case 'toggle': this._f(this._toggle(v)); break;
      case 'sound': this._f(this._press('b_sound')); break;
      case 'map_tools_toggle': {
        const savedViewport = this._captureMapViewport();
        this._ui.mapToolsOpen = !this._ui.mapToolsOpen;
        this._buildMapDom();
        this._restoreMapViewport(savedViewport);
        this._scheduleCompose();
        this._paintOverlay();
        break;
      }
      case 'map_zoom_in': this._changeMapZoom(MAP_ZOOM_STEP); break;
      case 'map_zoom_out': this._changeMapZoom(-MAP_ZOOM_STEP); break;
      case 'map_zoom_reset':
        this._ui.mapZoom = 1;
        this._updateMapViewportInteraction();
        this._fitMapWrap();
        this._centerMapViewport();
        this._paintOverlay();
        break;
      case 'refresh_map': this._refreshMap(); break;
      case 'reset':
        if (ui.armed === v) { ui.armed = null; this._f(this._press(v)); this._toast(this.t('started')); }
        else { ui.armed = v; clearTimeout(this._armT); this._armT = setTimeout(() => { ui.armed = null; this._render(); }, 3500); }
        this._render();
        break;
      default: break;
    }
  }
  _onChange(e) {
    const el = e.target, a = el?.dataset?.a;
    if (a === 'volume') {
      const id = this._ents.volume;
      if (id) this._f(this._call('number', 'set_value', { value: Number(el.value) }, { entity_id: id }));
    } else if (a === 'time') {
      const id = this._ents[el.dataset.v];
      if (id && el.value) this._f(this._call('time', 'set_value', { time: el.value.length === 5 ? el.value + ':00' : el.value }, { entity_id: id }));
    }
  }
  _onInput(e) {
    if (e.target?.dataset?.a === 'volume') {
      const lbl = this.shadowRoot.getElementById('volv');
      if (lbl) lbl.textContent = `${e.target.value}%`;
    }
  }
  _setRepeats(value) {
    if (this._ui.mode === 'all') return;
    const next = clamp(Number(value), 1, 3);
    const kind = this._ui.mode === 'zone' ? 'zone' : 'rooms';
    const k = kind === 'zone' ? 'zoneRep' : 'roomRep';
    this._ui[k] = next;
    const key = kind === 'zone' ? 'zone_repeats' : 'room_repeats';
    if (this._ents[key]) this._call('number', 'set_value', { value: next }, { entity_id: this._ents[key] }).catch(() => {});
    this._render();
  }
  async _refreshMap() {
    if (this._ui.mapBusy || !this._ents.b_refresh_map) return;
    this._ui.mapBusy = true;
    this._render(); this._refreshMapFoot();
    try { await this._press('b_refresh_map'); } catch (e) {}
    setTimeout(() => { this._ui.mapBusy = false; this._render(); this._refreshMapFoot(); }, 9000);
  }

  async _start() {
    const ui = this._ui, fan = this._fanIdx(), water = this._waterIdx() + 1;
    try {
      if (ui.mode === 'all') await this._vac('start');
      else if (ui.mode === 'rooms') {
        if (!ui.sel.length) return this._toast(this.t('need_rooms'), true);
        await this._ext('clean_rooms', { room_ids: ui.sel.map(Number), repeats: this._repeats('rooms'), fan_speed: fan, water_level: water });
      } else {
        if (!ui.zone?.vac) return this._toast(this.t('need_zone'), true);
        const [x1, y1, x2, y2] = ui.zone.vac;
        await this._ext('clean_zone', { x1, y1, x2, y2, repeats: this._repeats('zone'), fan_speed: fan, water_level: water });
      }
      this._toast(this.t('started'));
    } catch (e) {}
  }

  _handlePageVisibility(state = typeof document !== 'undefined' ? document.visibilityState : 'visible') {
    if (state !== 'hidden') return;
    this._deactivateManualControl();
  }

  _deactivateManualControl() {
    this._stopHold(true);
    if (!this._remoteActive) return;
    this._exitRemote();
    if (this._ui.tab === 'manual') this._render();
  }

  _exitRemote() {
    if (!this._remoteActive) return;
    this._remoteActive = false;
    if (this._hass && this._vid) this._ext('remote_control_exit').catch(() => {});
  }
  _onHoldStart(e) {
    const el = e.target.closest?.('[data-hold]');
    if (!el) return;
    e.preventDefault();
    const base = MANUAL_BASE[el.dataset.hold];
    if (!base) return;
    const f = this._speedFactor();
    const cfg = { velocity: Math.round(base.velocity * f), rotation: clamp(Math.round(base.rotation), -120, 120) };
    el.setPointerCapture?.(e.pointerId);
    el.classList.add('down');
    this._stopHold(false);
    if (!this._remoteActive) {
      this._remoteActive = true;
      this._manualRasterPathSuppressed = true;
      this._rasterPathVisible = false;
      this._rasterPathHideRevision = this._rasterPathRevision;
      this._scheduleCompose();
      this._paintOverlay();
      this._refreshMap();
    }
    this._ext('remote_control_start', { angle: cfg.rotation, speed: cfg.velocity }).catch(() => {});
    if (this._ui.tab === 'manual') this._render();
    const send = () => this._ext('remote_control_move', cfg).catch(() => this._stopHold(false));
    send();
    this._hold = { el, timer: setInterval(send, 450) };
  }
  _onHoldEnd(e) {
    if (!this._hold) return;
    if (e && e.type === 'pointerleave' && e.target !== this._hold.el) return;
    this._stopHold(true);
  }
  _stopHold(sendStop) {
    if (!this._hold) return;
    clearInterval(this._hold.timer);
    this._hold.el?.classList?.remove('down');
    this._hold = null;
    if (sendStop && this._hass && this._vid) this._ext('remote_control_stop').catch(() => {});
  }
}

class DreameMc1808CardEditor extends HTMLElement {
  setConfig(c) { this._cfg = c; this._draw(); }
  set hass(h) { this._hass = h; this._draw(); }
  _draw() {
    if (!this._hass || !this._cfg) return;
    if (!this._form) {
      this._form = document.createElement('ha-form');
      this._form.computeLabel = (s) => ({
        entity: 'Vacuum entity', name: 'Name (optional)', language: 'Language',
        default_tab: 'Default tab', show_manual: 'Show control tab', map_height: 'Map height (px)',
      }[s.name] || s.name);
      this._form.addEventListener('value-changed', (ev) => {
        this._cfg = ev.detail.value;
        this.dispatchEvent(new CustomEvent('config-changed', { detail: { config: this._cfg }, bubbles: true, composed: true }));
      });
      this.appendChild(this._form);
    }
    this._form.hass = this._hass;
    this._form.data = this._cfg;
    this._form.schema = [
      { name: 'entity', selector: { entity: { domain: 'vacuum' } } },
      { name: 'name', selector: { text: {} } },
      { type: 'grid', name: '', schema: [
        { name: 'language', selector: { select: { mode: 'dropdown', options: [{ value: 'auto', label: 'Auto' }, { value: 'ru', label: 'Русский' }, { value: 'en', label: 'English' }] } } },
        { name: 'default_tab', selector: { select: { mode: 'dropdown', options: [{ value: 'clean', label: 'Clean' }, { value: 'care', label: 'Care' }, { value: 'settings', label: 'Settings' }, { value: 'manual', label: 'Control' }] } } },
      ] },
      { name: 'map_height', selector: { number: { min: 160, max: 520, step: 10, mode: 'box' } } },
      { name: 'show_manual', selector: { boolean: {} } },
    ];
  }
}

if (!customElements.get('dreame-mc1808-card')) customElements.define('dreame-mc1808-card', DreameMc1808Card);
if (!customElements.get('dreame-mc1808-card-editor')) customElements.define('dreame-mc1808-card-editor', DreameMc1808CardEditor);
window.customCards = window.customCards || [];
if (!window.customCards.some((c) => c.type === 'dreame-mc1808-card')) {
  window.customCards.push({
    type: 'dreame-mc1808-card',
    name: 'Dreame MC1808 Card',
    description: 'Live floor plan with room/zone selection and full control for the Dreame MC1808 Local integration',
    preview: false,
    documentationURL: 'https://github.com/gfrantsau/dreame-mc1808-card',
  });
}
console.info(`%c DREAME-MC1808-CARD %c v${CARD_VERSION}`, 'color:#fff;background:#4c8dff;font-weight:700;border-radius:3px 0 0 3px', 'color:#4c8dff;background:#fff;font-weight:700;border-radius:0 3px 3px 0;border:1px solid #4c8dff');