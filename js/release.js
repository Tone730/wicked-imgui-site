// Single source of truth for the Downloads page.
// This build is the local full-access Wicked-Builder portable package.
export const RELEASE = {
  // false until the final portable ZIP is attached; the page shows setup instructions while false.
  attached: true,
  version: '2.11.6',
  date: '2026-12-02',
  bytes: 168698688,
  size: '160.9 MB',
  sha256: '53a9c27a9a20907a6b04938989014bcb01797c20741052601a026a8ca4e54d73',
  sha512: 'codIw6gf46C7LTUlRpaQ0ZuCvz5oI4Qpj5e9VwgXaZC85lHPmJI4EdM9tZrXba/7twO9VG2WBbq7G776nsMuvQ==',
  channel: 'stable',
  feedUrl: 'downloads/latest.json',
  electronFeedUrl: 'downloads/latest.yml',
  notes: 'Local full-access portable build. Extract the ZIP and run Wicked-Builder.exe; no sign-in, license key, or installer is required. v2.11.6: six new widget types (Minimap, Gauge, Tree view, Log panel, Crosshair, User row) wired through the full pipeline, three new showcase templates (Ops Deck, Sight HUD, Sentinel), the ESP Loader enhanced with the new widgets, 136 unique templates, and a QA gate that blocks any widget type that is not fully wired. v2.11.5: Radar, Waveform, Key-value, LED and Segment bar widgets plus the Telemetry Deck template, and a fix for widget colours that resolved to white. Local AI stays key/sign-in/network-free.',
  // File name inside the downloads/ folder (relative to this site's root).
  file: 'WickedBuilder-Portable-2.11.6.zip',
  kind: 'Portable ZIP - extract and run Wicked-Builder.exe',
  changes: [
    ['Widgets', 'Six brand-new widget types, fully editable and exportable to C++, C# and Rust: Minimap (tactical map with grid, POI markers, player arrow and view cone), Gauge (circular dial with arc, needle and value), Tree view (collapsible hierarchy), Log panel (timestamped console with INFO/OK/WARN/ERROR severity colouring), Crosshair (dot, gap, length, thickness, outline, T-mode, ring) and User row (avatar, name, subtitle, status dot).'],
    ['Templates', 'Three new showcase templates: Ops Deck (control-room deck with a service tree, health gauges, sector map, operator rows and a live console), Sight HUD (overlay HUD with a crosshair, zone map, FPS gauge, loadout readout and event log) and Sentinel (secure-boot loader with key entry, device code, handshake log and a bound session row).'],
    ['ESP Loader', 'Enhanced with a minimap, FPS gauge, crosshair, operator row, event log and an ESP v4 chip.'],
    ['Templates', '136 templates in total (28 window + 108 loader) - zero duplicate structures, unique widget IDs everywhere.'],
    ['Fix', 'Colours on the v2.11.5 widgets were resolving to white: a literal hex was being passed where a theme role was expected. All of them now use their intended colours.'],
    ['Quality', 'The test harness silently passed any assertion that returned a description string instead of failing. It now fails correctly and the suite grew from 941 to 1005 real checks, all green.'],
    ['Quality', 'New QA gate: every registered widget type must be wired through the whole pipeline (registry, runtime style, renderer, palette, label, code generation). An unwired type can no longer ship as a widget that renders as nothing.'],
  ],
  // Older releases, newest first. Each needs version, date, size, sha256, url, notes.
  older: [
    { version: '2.11.5', date: '2026-12-02', size: '160.9 MB', bytes: 168690891, sha256: 'e9ad0d7ff80f4f5a38ec98b7d4774ed8b5554066d29812b3b2d9e56fc40e3d5f', url: 'https://github.com/Tone730/wicked-imgui-releases/releases/download/v2.11.5/WickedBuilder-Portable-2.11.5.zip', notes: 'Five new widget types (Radar, Waveform, Key-Value, LED, Segment bar) wired through the whole pipeline, the Telemetry Deck template, and a fix for widget colours that resolved to white.', kind: 'Portable ZIP - extract and run Wicked-Builder.exe' },
    { version: '2.11.4', date: '2026-12-01', size: '160.9 MB', bytes: 168686862, sha256: 'b0ffb9b798a755693f5043c94b6825d425242980a61cf934e9363b0211b08441', url: 'https://github.com/Tone730/wicked-imgui-releases/releases/download/v2.11.4/WickedBuilder-Portable-2.11.4.zip', notes: 'Fixed nine templates that rendered completely blank, rebuilt Omen Menu at full canvas, and added three Omen-family menus. 132 templates, zero duplicate structures.', kind: 'Portable ZIP - extract and run Wicked-Builder.exe' },
    { version: '2.11.3', date: '2026-11-30', size: '160.9 MB', bytes: 168680436, sha256: '2909646d6acd391f420e2f04c378ac72af35efb48d87c7957db66d56e461596d', url: 'https://github.com/Tone730/wicked-imgui-releases/releases/download/v2.11.3/WickedBuilder-Portable-2.11.3.zip', notes: 'HTML Import - turn any saved HTML menu into a fully editable project. Files are treated as data: scripts, event handlers and remote resources are stripped, and the snapshot renders in a frame with no script permission and a default-src none CSP.', kind: 'Portable ZIP - extract and run Wicked-Builder.exe' },
    { version: '2.11.2', date: '2026-11-30', size: '160.9 MB', bytes: 168669697, sha256: 'a4300e76d1196bd3200ebd20951b3ae0b3023699011224ebfd56676f4e561b5a', url: 'https://github.com/Tone730/wicked-imgui-releases/releases/download/v2.11.2/WickedBuilder-Portable-2.11.2.zip', notes: 'Shadow Seer Overlay and Omen Menu rebuilt as native, fully editable templates (no HTML at runtime) plus an HTML menu importer.', kind: 'Portable ZIP - extract and run Wicked-Builder.exe' },
    { version: '2.11.1', date: '2026-11-29', size: '160.9 MB', bytes: 168667967, sha256: '3803e6c3a222e1bd86c033622cd7f4d12a00f79a017cb6c26ac8446f8ef08fc0', url: 'https://github.com/Tone730/wicked-imgui-releases/releases/download/v2.11.1/WickedBuilder-Portable-2.11.1.zip', notes: '127 templates with zero duplicate structures, nine new sign-in / license-redeem / register loaders, and the full widget library used across the gallery.', kind: 'Portable ZIP - extract and run Wicked-Builder.exe' },
    { version: '2.11.0', date: '2026-11-27', size: '160.8 MB', bytes: 168637281, sha256: 'a6f92bc2f4dcf8100fc58e4b7ab2d1928940101e5907c186eaff6c8a535d9b21', url: 'https://github.com/Tone730/wicked-imgui-releases/releases/download/v2.11.0/WickedBuilder-Portable-2.11.0.zip', notes: 'Screenshot-to-layout reconstruction, the rename to Wicked-Builder, three new MIT ImThemes kits, five button style presets, four project templates and 58 new lexicon controls.', kind: 'Portable ZIP - extract and run Wicked-Builder.exe' },
  ],
};
