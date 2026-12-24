# Changelog

All notable changes to the Dreame MC1808 Card are documented here.

## 3.1.91

- Repository housekeeping and release metadata were consolidated.
- Release notes were moved out of the card source into this changelog.
- Releases now publish directly from `main`; temporary `release/v*` branches are no longer used.
- `package.json`, `CARD_VERSION`, the test suite, and the release workflow are validated against the same version.

## 3.1.90

- Keeps Passes fixed at x1 in All mode; Rooms/Zone pass counts are no longer carried into All.

## 3.1.89

- Keeps the configured Passes value highlighted in All mode even though the control is disabled.

## 3.1.88

- Replaces the Passes stepper with the same segmented container style used by Water, with x1, x2 and x3 options.

## 3.1.87

- Preserves the map viewport scroll position when switching between Clean, Care, Settings and Control.

## 3.1.86

- Switching between Rooms, All and Zone preserves the current map scroll position.
- Map scrolling/panning is available only while the map lock is open; while locked, swipes pass through to page scrolling.

## 3.1.81

- Refined the Water tank Settings block to match the compact Settings card layout.
- The block now shows only Water tank and the current Attached / Removed state, with no placeholder dashes or duplicated status.

## 3.1.80

- Added a Water tank status block to Settings with Attached / Removed state.
- Water level controls on the Clean tab are disabled when the water tank is removed.

## 3.1.79

- Removed the card's dependency on the integration-owned canonical movement trail.
- Raster-path lifecycle is now tracked locally from vacuum state transitions, so the card no longer needs movement_trail_session.

## 3.1.78

- Entering Control mode now requests a fresh map and suppresses the previous cleaning trail immediately.
- The previous trail stays hidden during manual control and becomes available again automatically when a new cleaning session starts.

## 3.1.77

- Keeps the robot marker interpolation continuous when the cleaning map expands or its crop changes between frames.
- Position animation is now preserved across frames belonging to the same movement session instead of being reset by normal map growth.

## 3.1.76

- Restored continuous robot-marker interpolation across normal map-frame updates by preserving the active position animation when map geometry is stable.

## 3.1.75

- Restored the previous Exit manual mode icon (`mdi:exit-to-app`) for the active Control mode exit action.
- Stabilized map geometry while the vacuum is Returning: transient map-frame crop changes no longer move the map viewport during the return-to-dock sequence.

## 3.1.73

- Replaced SVG CSS drop-shadow consumable glow with a native SVG Gaussian blur for reliable iPhone/Safari rendering.
- Reduced consumable percentage text to 13px and tightened line metrics so 100% stays comfortably inside the ring.

## 3.1.70

- Reworked robot-position resolution around three explicit layers: current vacuum coordinates, integration-persisted coordinates, and the last valid map-pixel position.
- Map reloads no longer animate between incompatible transforms or discard the marker when the new frame temporarily lacks a usable position transform.
- Dock coordinates no longer overwrite the remembered robot coordinate.
- The robot marker is revalidated and repaired continuously while the map is present.
- Removed corner clamping for the marker; invalid coordinates are rejected instead of being silently moved to the map edge.
- Full automated test suite passes on Node.js 24.
- Restored the canvas helper methods removed during the robot-position refactor; map composition now has explicit regression coverage.
- Uses the integration-owned persistent map-space robot coordinate as the primary Idle/reload fallback, avoiding a client-side transform refit.

## 3.1.69

- Restores integration-persisted robot coordinates through the map's canonical calibration transform before trying the adaptive fitted transform, preventing reloads from losing the stale marker when self-calibration differs.

## 3.1.68

- Treats Idle as a stale-position state even when the charging sensor still reports Charging, so the persisted last robot position remains visible after a page reload.

## 3.1.67

- Reuses the integration-persisted robot position when an idle/charging state enters the docked fallback path, so the marker survives a card/page reload.

## 3.1.66

- Moved the persistent last robot position from browser localStorage into the Dreame MC1808 integration.
- The card now uses the integration's last_robot_position as the cross-device fallback when vacuum_position is temporarily unavailable.

## 3.1.65

- Preserved the last valid robot position across card reloads so the pulsing robot marker remains visible in Idle when the map entity temporarily has no vacuum_position.

## 3.1.64

- Prevented consumable ring glow from being clipped at the SVG viewport edges.

## 3.1.63

- Consumable rings now use a smooth green-to-amber-to-red color scale based on remaining life, with UX warning boundaries at 60% and 30%.
- Added a subtle glow to active consumable rings.
- Remaining-time hints now use the order "200 h left".

## 3.1.61

- Control Dock now uses the exact same state-driven Dock/Stop renderer and actions as the Clean tab; it does not switch to Stop merely because a dock command was previously sent.

## 3.1.58

- Dock now uses the same broom icon as the Clean tab.
- Changed the Manual tab Dock button icon to match the Dock button icon used on the Clean tab.

## 3.1.57

- Manual control is terminated when the page is hidden or unloaded, so reopening Home Assistant cannot resume an active remote-control session.
- Replaced the manual-control Exit action with a Dock action that returns the vacuum to the dock and is enabled only while manual control is active.

## 3.1.56

- Replaced the map 100% zoom-reset control text with the requested circular undo-style icon.

## 3.1.50

- Reworked map pointer handling into one gesture controller: zoomed panning, room taps and zone drawing no longer compete for the same pointer events.
- Zone drawing works again at any zoom level and no longer loses the pointer to the map viewport.

## 3.1.49

- Restored reliable map panning while zoomed by adding explicit touch/mouse drag handling to the map viewport.
- Zoomed map panning is isolated from room selection and zone drawing.

## 3.1.48

- Live/Mapping map badges now refresh immediately when the vacuum state changes, so Live disappears on Returning or Charging.

## 3.1.47

- Switched map movement rendering to Xiaomi raster-path only; the canonical integration trail is no longer rendered by the card.
- A new cleaning session hides the previous raster-path immediately and reveals the path again when the first fresh map frame arrives.

## 3.1.46

- Removed the Regenerate map action from the card; map regeneration remains available from the integration button.
- Restored the Xiaomi raster cleaning path as a live density layer during active cleaning while keeping the canonical saved trail authoritative after cleaning.

## 3.1.45

- Moved the Mapping status badge to the upper-left corner of the map.
- Restored the Live status badge in the same location for active cleaning/returning states.

## 3.1.44

- Added a dedicated map regeneration action that starts the MC1808 Fast Mapping mode when a map was deleted from Xiaomi Home.

## 3.1.43

- Hardened release automation against duplicate release triggers and already-deleted temporary branches.

## 3.1.42

- Restored the pre-v3.1.39 movement-trail visual style; trail color, opacity and line weight are back to the earlier subtler appearance.

## 3.1.41

- Persisted movement trails from a previous completed cleaning session are revealed immediately after a page/card reload instead of appearing only after a later state update or map interaction.

## 3.1.40

- Zoom plus, minus and 100% reset buttons remain enabled whenever zoom controls are open; boundary presses simply keep the current zoom.

## 3.1.39

- Completed cleaning sessions now reveal the full persisted movement trail instead of leaving unacknowledged points hidden after the robot returns to the dock.
- Trail styling is stronger and consistent across Whole home, Rooms and Zone modes.
- Zoom controls are larger for touch use and include a dedicated reset-to-100% button.

## 3.1.38

- Saved movement trail points are rendered throughout the active map crop instead of being discarded solely because they fall outside the detected floor box.
- Zoomed maps now use a real scrollable viewport with the map centered on the viewport after each zoom step.

## 3.1.37

- Replaced the map refresh control with a lock toggle. When unlocked, vertical +/− controls appear under the lock and resize the map around its center.

## 3.1.36

- Movement trail acknowledgement is now strictly sequential: a newly received route point is revealed only after the robot reaches that exact point. The rendered route starts at the latched charging station and never guesses an older point during backtracking.

## 3.1.35

- Movement trail points are revealed only after the robot reaches the corresponding received coordinate. Previously confirmed history remains fixed, including during turns and backtracking.

## 3.1.34

- Movement trail is now an immutable chronological history from the integration's canonical movement points. It is never clipped against the current robot position and no longer uses curve smoothing that can cut corners at turns.

## 3.1.33

- Release automation now runs only from the release-branch creation event, eliminating duplicate push-triggered release runs after the temporary branch is created.

## 3.1.32

- Latches the charging-station coordinate for the lifetime of the card instance so map-frame coordinate jitter cannot visually move the dock marker.

## 3.1.30

- Rebuilt trail rendering around the integration-owned session and canonical movement points.
- The card no longer invents a trail origin at the charging station or appends browser-local movement points.
- The canonical trail remains visible after cleaning finishes and is replaced only when the integration starts a new session.
- Stable map geometry now keeps the previously selected coordinate transform, preventing fixed markers and trail history from jumping between frames.

## 3.1.28

- Removed the map color-wave/sweep effect completely, including its CSS animation and runtime DOM element.

## 3.1.27

- Makes the integration movement session the sole authority for trail resets; transient vacuum-state changes can no longer erase a valid trail mid-clean.
- Ignores transient empty shared-trail updates inside an existing session so an accumulated route cannot disappear during or after cleaning.
- Keeps stale raster PATH hidden once shared trail mode has started.

## 3.1.25

- Starts every newly detected shared cleaning session with an empty trail and suppresses stale raster paths.

## 3.1.24

- Syncs the movement trail from the shared integration `image` entity so all devices render the same cleaning route.
- Preserves local interpolation between shared trail updates without allowing one browser to diverge from the persisted route.

## 3.1.23

- Keeps the last valid charging-station coordinate as a persistent fallback across map refreshes and temporary loss of the charger attribute.

## 3.1.22

- Keeps the last valid robot coordinate as a persistent fallback across map refreshes and temporary position loss.
- Preserves the robot marker and movement trail while the map entity is temporarily unavailable.
- Reprojects the last known robot coordinate onto newly refreshed map geometry instead of dropping the marker.

## 3.1.21

- Restores the existing movement trail after every map-frame redraw, including refreshes where the current robot position is temporarily unavailable.

## 3.1.20

- Fixed the pulse regression test to use a Home Assistant state stub instead of assigning the read-only `_state` property.

## 3.1.19

- Fixed Fast Control so it scales only movement speed; rotation remains within the MC1808 -120…120 degree limit.
- Made the robot-map pulse indicator permanent instead of showing it only during live cleaning.

## 3.1.18

- Removed the obsolete Spin rotation regression test after removing the Spin controls.

## 3.1.17

- Removed Spin left and Spin right controls from the Control tab.
- Removed the LIVE badge from the map while keeping the Mapping badge for initial map discovery.

## 3.1.16

- Fixed Spin left/right remote-control commands to stay within the MC1808 service rotation range of -120…120 degrees.

## 3.1.15

- Fixed manual Release workflow input handling so both `3.1.15` and `v3.1.15` are accepted.
- Updated repository documentation to use the Control tab naming.

## 3.1.14

- Renamed the Manual tab to Control.
- Updated the control-mode instructions and exit action text.

## 3.1.13

- Clears the previous cleaning path immediately when a new cleaning session starts.
- Keeps the path when resuming from Pause and reveals the new path after the first fresh map frame arrives.

## 3.1.12

- Finalized the live path analyzer and regression coverage after CI verification.

## 3.1.11

- Fixed the live-map animation patch syntax and extended position interpolation to 2.4 seconds so 3-second map frames blend continuously.

## 3.1.10

- Reworked live map rendering around the official Dreame/Xiaomi path color and 3-second map updates.
- Removed wall-as-path artifacts caused by the old bright-pixel heuristic.
- Live robot movement now interpolates continuously and extends a smooth cleaned-path trail between map refreshes.
- Map frames are refreshed without rebuilding the DOM when the map geometry is unchanged, eliminating visual flicker.

## 3.1.9

- Finalized the live-position fix with green regression tests, synchronized package metadata, and a release gate that runs the test suite before publishing.

## 3.1.8

- Fixed live robot movement on the map by updating the position independently from the full card render and smoothly retargeting the SVG marker.

## 3.1.7

- Restored the release-branch creation flow as the single automatic release trigger so main and published releases use the same release path.

## 3.1.6

- Fixed release automation so tag creation cannot trigger a duplicate second Release workflow run.

## 3.1.5

- Finalized the green automated test suite and patch-release metadata after CI verification.

## 3.1.4

- Hardened the automated test suite against Node.js VM cross-realm objects.
- Fixed release automation so release branches create and publish their tag correctly.

## 3.1.3

- Added Node.js smoke tests for card syntax and core Clean/Care/Settings/Manual rendering paths.
- Corrected the card documentation URL and synchronized configuration examples with the current visual editor.

## 3.1.2

- Exit manual mode is always visible and disabled until manual control is active.
- Zone selection now shows "Zone selected" with a Clear action instead of raw coordinates.

## 3.1.1

- Removed the Overall wear block from Care and moved the consumable reset note directly below Consumables.
- Map diagnostics now shows only Last updated; Rooms and Map error rows were removed.
- Exit manual mode is only available while manual control is active.

## 3.1.0

- Clean, Care, Settings and Manual tab underlines now use the same width, with each label centered over its underline.
- Overall wear now uses the same fixed consumable colors as the Main brush, Side brush and Filter gauges.

## 3.0.9

- Clean map footer now shows only the map update age, using the format "Map updated just now" / "Map updated 1 minute ago".
- Room count and position/status text are removed from the line directly below the map.

## 3.0.8

- Care consumables now use distinct fixed colors for main brush, side brush and filter.

## 3.0.7

- Clean, Care, Settings and Manual tabs now use explicit equal-width layout cells.
- Tab labels and icons remain centered within the same-width cells on all card widths.

## 3.0.3

- Settings tab: DND time pickers rebuilt — native appearance removed, flex-wrap

## 3.0.1

- Robot position fixed: the vacuum→pixel transform is re-fitted from the room
- The map is auto-cropped to the explored floor, so a partial map fills the frame
- Header tiles now show the current / previous run (time, area). The lifetime
- Manual hint copy corrected.
