# Changelog

The one-command publish pipeline reads the newest `## [<version>]` section below.
Every `- [Tag] text` bullet becomes one `changes` entry in `js/release.js`.
Keep the bullets on a single line. When a section for the version being published
does not exist, the pipeline keeps the existing `changes` array unchanged.

## [2.15.0] - 2027-01-01

- [VFX] Animations/VFX lab: 20 VFX presets, 12 animation choreographies, motion audit/fix and reduced-motion. Try /vfx vfx-matrix, /anim anim-cascade, /vfx audit.
- [Themes] Twelve theme packs (theme + VFX + animation together) and eight widget packs (stats, settings, profile, media, status, form, search, rating). Try /themepack theme-dracula-storm, /widgetpack widgets-stats-row.
- [Local AI] New offline vfx tool (24 tools): list/vfx/anim/themePack/widgetPack/audit/fix/export/import plus natural language ("apply matrix rain vfx", "reduced motion please").
- [Quality] Regression 1099 checks, AI local tools 121, AI contract 106, visual regression 124 boards, QA 8 gates 0 failed in app repo. Downloadable portable ZIP still 2.11.6 until Windows package built/hashed/attached.

## [2.14.0] - 2027-01-01

- [Buttons] Button lab: 24 button styles, 10 button packs (primary, confirm, social, nav, tabs, toolbar, pagination, stepper, status, icon row), button audit (dead/tiny/duplicate/low-contrast) and safe fix. Try /buttons pack-social or /buttons audit.
- [Templates] 44 loader styles, 16 login styles, 12 single-player trainer presets — 219 templates total (34 window + 185 loader). UI templates only.
- [Local AI] New offline buttons tool (23 tools): list/apply/pack/audit/fix/export/import plus natural language ("add social buttons", "audit my buttons").
- [Quality] Regression 1098 checks, AI local tools 119, AI contract 105, visual regression 124 boards, QA 8 gates 0 failed in app repo. Downloadable portable ZIP still 2.11.6 until Windows package built/hashed/attached.

## [2.13.0] - 2027-01-01

- [Templates] 32 loader styles, 10 login styles + multi-page login flows with redirect buttons, 8 single-player trainer presets, redeem-key/key-status/HWID-reset/license-admin pages — 197 templates total (34 window + 163 loader). UI templates only.
- [Local AI] Assistant talk/plan/create/edit/explain/buildCheck plus loginFlow, redirect, trainerPreset, licensing, plugins tools (22 offline tools). Try /login flow, /trainer trainer-story, /redeem, /redirect audit.
- [Plugins] Declarative plugin manifests install disabled and never run code; keyless API URL builders (DiceBear, Picsum, Placehold.co, UI Avatars).
- [Quality] Regression 1075 checks, AI local tools 116, AI contract 104, full QA 9 gates 0 failed. Downloadable portable ZIP still 2.11.6 until Windows package built/hashed/attached.

## [2.12.0] - 2027-01-01

- [Templates] Twenty new visual loader styles: Aurora Orbit, Terminal Boot, Waveform Pulse, Skeleton Pulse, Checklist Steps, Cinematic Bars, Pixel Quest, Liquid Fill, Starfield Drift, Blueprint Grid, Sunset Wave, Mono Ring, Neon Tunnel, Forest Mist, Candy Pop, Carbon Steel, Hologram Deck, Royal Gold, Ice Crystal and Lava Flow. Loading-screen UI only, fully editable and exportable.
- [Templates] 162 templates in total (34 window + 128 loader), unique widget IDs and in-bounds layouts verified for every new style.
- [Local AI] New offline loaderStyle + capabilities tools: loader list/apply/palette/add-page/export/import, /caps, /export-check, /share community bundle, build-from-drawing. Try "make an aurora orbit loader" or /loader terminal-boot.
- [Quality] Portable QA harness paths, regression 1038 checks green, AI local tools 107 checks green, server API 81/81, visual regression 124 boards, full QA 9 gates 0 failed.

## [2.11.6] - 2026-12-02

- [Widgets] Six brand-new widget types, fully editable and exportable to C++, C# and Rust: Minimap (tactical map with grid, POI markers, player arrow and view cone), Gauge (circular dial with arc, needle and value), Tree view (collapsible hierarchy), Log panel (timestamped console with INFO/OK/WARN/ERROR severity colouring), Crosshair (dot, gap, length, thickness, outline, T-mode, ring) and User row (avatar, name, subtitle, status dot).
- [Templates] Three new showcase templates: Ops Deck (control-room deck with a service tree, health gauges, sector map, operator rows and a live console), Sight HUD (overlay HUD with a crosshair, zone map, FPS gauge, loadout readout and event log) and Sentinel (secure-boot loader with key entry, device code, handshake log and a bound session row).
- [ESP Loader] Enhanced with a minimap, FPS gauge, crosshair, operator row, event log and an ESP v4 chip.
- [Templates] 136 templates in total (28 window + 108 loader) - zero duplicate structures, unique widget IDs everywhere.
- [Fix] Colours on the v2.11.5 widgets were resolving to white: a literal hex was being passed where a theme role was expected. All of them now use their intended colours.
- [Quality] The test harness silently passed any assertion that returned a description string instead of failing. It now fails correctly and the suite grew from 941 to 1005 real checks, all green.
- [Quality] New QA gate: every registered widget type must be wired through the whole pipeline (registry, runtime style, renderer, palette, label, code generation). An unwired type can no longer ship as a widget that renders as nothing.

## [2.10.0] - 2026-11-20

- [Kits] Added three more MIT-sourced ImThemes kits — Everforest, Discord Dark and Purple Comfy — with exact rgba() palette/style boards, global presets, editable premades and verbatim upstream licence texts (25 kits, 48 presets, 28 premades, 124 visual boards).
- [Buttons] Added five button style presets sourced from current ImGui/Material/glass patterns: Velvet, Material, Squircle, Glass button and Link button. All are editable style fragments on the existing button widget; no new runtime dependency.
- [Templates] Added four project templates: Command palette, Release notes, Update loader and Maintenance loader. They use only checked-in widgets/actions and preserve all generated markers.
- [AI] Added three offline prompts and 58 new lexicon controls from the new source-derived kit boards. Local AI still works with no key, sign-in or network.
- [Credits] Regenerated `THIRD-PARTY-NOTICES.txt` and the in-app licence lookup; 16 MIT texts now ship, while the 9 archive samples remain explicitly unlicensed notices.
- [Quality] `npm test` is green: 777 regression checks, 34 AI-contract checks, validation, updater tests, 81 server tests, 6 export compiles and 124 kit boards. No release published from this change yet.

## [2.9.2] - 2026-11-20

- [Quality] Folded all 118 kit-board visual baselines into the main regression gate (now 745 checks) and added a single `npm test` command; the PNG harness stays standalone for `--update` baseline regeneration.
- [AI] Documented the offline AI intent contract in `AI_CONTRACT.md` and added `test-ai-contract.js` (34 structural checks) so an edit that drops a batch intent, offline provider or kit hook fails the gate before shipping. Minified artifacts were not rewritten.
- [Updates] The self-hosted update feed is now Ed25519-signed in a new `signatureV2` field. Pinned builds fail closed on a missing or tampered signature; already-shipped builds keep updating. Private key stays outside both repos; setup and rotation are documented in `tools/UPDATE_SIGNING.md`.
- [Verification] Added `verify-release.mjs` as the canonical one-command release check; the gate now also validates the feed signature (14 checks, plus remote asset digest).
- [Doctor] Warns when a widget extends outside its parent panel, with a scrollable-parent exemption; shipped kits use no parent links so there are no false positives.
- [Quality] Added an optional real-browser Playwright screenshot layer that skips cleanly when no browser is installed, so Chromium is never a build dependency. Static validation, updater tests, 67 server tests and 6 export compile checks all pass.

## [2.9.1] - 2026-11-19

- [Licences] Bundled verbatim upstream MIT licence texts for all 13 permissively licensed kits in `licenses/`, generated `THIRD-PARTY-NOTICES.txt`, and added a per-kit Full licence text viewer in the Credits panel. The 9 archive samples with no upstream licence are explicitly labelled as notices, with no licence asserted on their behalf.
- [Packaging] The portable ZIP now ships `THIRD-PARTY-NOTICES.txt` and the `licenses\` folder alongside `README-FIRST.txt`.
- [Quality] Added `compile-exports.mjs`, which compile-checks generated `theme.h`/`credits.h` with g++, `Theme.cs`/`Credits.cs` with .NET 8, and structurally validates Rust output when rustc is absent; unavailable toolchains report SKIP. Added `qa.mjs` as a single six-gate offline QA command. Fixed C++ export to always emit `kavro_assets.h`, which `project.cpp` includes.
- [Verification] Added `tools/verify_release.py` to the publish pipeline: it checks feed/ZIP checksums and sizes, ZIP layout and licence notices, and confirms the ASAR header hash matches the embedded PE `Integrity`/`ElectronAsar` record; `--remote` also compares the GitHub release asset digest.
- [Doctor] Expanded layout checks for partially clipped widgets, negative coordinates, widgets under 8px, non-finite geometry and empty non-start pages.
- [Updates] The updater now rejects plaintext HTTP update feeds and asset URLs except on localhost; HTTPS and the honest offline no-feed path are unchanged.
- [Quality] 624 regression checks, 90-file static validation, updater tests, 67 server tests, export compile checks and 118 visual boards all pass.

## [2.9.0] - 2026-11-19

- [Credits] Added a Credits & attribution panel listing every kit's author, licence, repository and attribution notes, with a copyable plain-text credits block. Attribution metadata now covers all 22 kits.
- [Themes] Split hello_imgui into 17 source-faithful theme boards (plus selector and demo, 19 screens) using exact ImGui RGB/HSV palettes and source-order transforms — no invented colours. UntitledImGuiTheme boards use key names only because the upstream ships no palette values.
- [Kits] Added 5 more permissively-licensed MIT kits as fully editable projects with matching presets and premades: ImThemes browser, Cupertino UI, imgui_styles (Rust), CPStyling.lua and imgui-modern-kit (30 presets→45, 20→25 premades, 22 kits total). Exact source-derived palettes, strings and licence/author data.
- [Export] Generated theme and credits files in every language: C++ `theme.h`/`credits.h`, C# `Theme.cs`/`Credits.cs` and Rust `src/theme.rs`/`src/credits.rs`. Theme constants come from the project palette; credits list all 22 attributions; ui-only export whitelists include the new files.
- [AI] Offline Wicked Local gained project-wide batch intents: rename text across all pages, restyle every page with a named theme, and convert widget types across the whole project. Prompt guidance and Doctor checks for broken kit/preset references added; still fully offline with no sign-in or backend.
- [Quality] Added a dependency-free PNG visual-regression harness covering all 118 kit boards with byte-exact baselines. Regression suite expanded to 612 checks; static validation (90 files), updater tests and 67 server tests all pass. Embedded PE `Integrity`/`ElectronAsar` repatched after ASAR rebuild.

## [2.8.0] - 2026-11-19

- [Kits] Added all 8 public online design kits as fully editable UI kits: ImJson theme demo, VISION overlay menu, dear-imgui-styles collection, ImguiCandy themes, UntitledImGuiTheme editor, Clean ImGui menu (Evicted), Lumin Free ImGui menu and the hello_imgui 17-theme library. Every kit is a normal editable project — open it, change any control or colour, export it.
- [Presets] Added 8 matching style presets and 8 premade templates (20 premades, 40 presets total). Exact tab/control strings, slider ranges, combo options, palettes and font roles are transcribed from each upstream source.
- [AI] Expanded the offline control lexicon and kit suggestions for all 8 new kits; quoted or unquoted exact sampled names (e.g. "Slider Intager", "Aimbot Keybind", "License key required") insert the matching real control. Generic widget requests still reach the base local AI. No sign-in, key or network backend.
- [Offline] Stayed fully local: offline account stays pro/full-access, built-in `local` AI remains the default, community sharing stays offline via import/export packs, and target/loader detection stays generic. All upstream sources were analysed statically — no extracted code or binaries were executed.
- [Quality] Regression suite expanded to 580 checks; static validation (88 files), updater tests and 67 server tests all pass. Embedded PE `Integrity`/`ElectronAsar` resources are repatched after every ASAR rebuild.

## [2.4.0] - 2026-11-19

- [Vision] Paste C++/C#/Rust/JS/JSON menu source and get a fully editable project mockup. Controls, tabs, colours and fonts are recognised from static text only — pasted code is never executed.
- [Templates] Added 4 editable premade templates rebuilt from the attached menu projects: Hackermarket, Fragment, Nexus UI and an approximate Eon-style layout. Archive sources were analysed statically, never run.
- [Learn] Style learning from existing projects plus one-click smart prebuild generation that carries your widgets, colours and fonts into a fresh project.
- [Library] Added a local, offline community library: publish templates, search/filter by tag, and share through portable import/export packs. No account, sign-in or server is contacted.
- [Loaders] Added generic loader/API compatibility profiles with source-based hint detection and a checklist. Nothing is tied to a specific game or engine.
- [Assets] Import images as embedded data-URL assets that travel inside the project and export into C++/C#/Rust byte arrays; export/import reusable asset packs.
- [Widgets] Expanded the font list (Inter, Outfit, JetBrains Mono and more) with text styles, plus webhook, Discord and open-URL actions in the preview and generated code.
- [Editor] New v2.4 Tools tab in the left panel unifies menu understanding, templates, prebuilds, the library, loader profiles and image assets.
- [Quality] Regression suite expanded to 496 checks covering every new module and integration; static validation, updater tests and 67 server tests all pass.

## [2.3.0] - 2026-11-19

- [Menus] Added 8 reusable overlay-menu presets (Trainer, Dashboard, Sidebar, Tabbed, HUD, Settings, Combat, Minimal) that attach to any project and generate real pages/widgets plus a menu source file for C++, C# and Rust.
- [Menus] Added a Menus workspace with a custom menu editor and a local library that can be saved, re-applied, exported and imported as portable JSON.
- [Target] Added offline PE import analysis for loader projects: detects DirectX 9/11/12, OpenGL, Vulkan, Unity/Unreal/Source/Godot hints and XInput/DirectInput without running the executable.
- [Target] Added a Target tab for loader projects with manual overrides; detected settings flow into a generated `loader.config.json` so exports are pre-configured for the game.
- [Animation] Added 4 entrance animations (Pop, Bounce, Zoom, Pulse) and 6 animated backgrounds (Vortex, Sparks, Scanlines, Glitch, Tunnel, DNA).
- [Export] Generated menu code and loader config now compile against the offline C++/C#/Rust compatibility stubs; integration notes explain how to draw the menu each frame.
- [Quality] Functional regression suite expanded to 483 checks; static validation, updater tests and 52 server tests all pass.

## [2.2.1] - 2026-11-19

- [Fix] Fixed an atomic config-save race on first launch that could fail with `ENOENT` when two writes reused `config.json.tmp`.
- [Export] Fixed the exported Rust stub so `macro_rules!` is declared at module scope and compiles with current `rustc`.
- [Quality] All exported runtime stubs (C++ DX11/DX9/DX12/OpenGL3/Vulkan, C#, Rust) now compile and run cleanly with local toolchains; 455 regression checks and 52 server tests pass.

## [2.2.0] - 2026-11-18

- [Editor] Zoom presets, a PNG canvas snapshot button, toggleable rulers, and grouped widget selection with real hierarchy parenting and ungrouping.
- [Editor] Bulk lock, hide, nudge, group, and offset edits from the inspector and command palette.
- [Local AI] Offline intents now duplicate widgets, align/distribute, apply style presets, attach actions, and generate complete pages (login, settings, dashboards).
- [Export] Single-file interactive HTML mockups, portable theme JSON import/export, and project bundles with embedded assets.
- [Safety] Source export now previews line-level diffs, warns before overwrites, writes SOURCE-DIFF.txt, and backs up every replaced file.
- [Commands] Global and editor command palettes expose all new editor power tools and portability actions.
- [Quality] Functional regression suite expanded to 455 checks; static validation covers the new modules and IPC channels.

## [2.1.0] - 2026-11-18

- [Widgets] Added 8 more design widgets — icon button, divider, stat card, tag input, password, search box, sparkline and status bar — bringing the palette to 42 widgets with live previews and C++/C#/Rust export.
- [Themes] Added Midnight Gold, Retro Terminal, Dracula, Nord, Gruvbox, Catppuccin, Tokyo Night and Rose Pine — 23 selectable themes in total.
- [Effects] Added Plasma, Fireworks, Sakura and Lightning animated backgrounds — 22 effects in total.
- [Templates] Added Team Chat, Login Window and Minimal Loader project templates with matching descriptions in the New Project screen.
- [Local AI] Wicked Local now recognises every new widget, theme and effect by natural language, with expanded offline help.
- [Presets] Added dedicated style presets for all new widgets plus success, warning, danger and info toast styles.
- [Doctor] Project Doctor now flags unknown widget types, unknown themes/effects and duplicate page IDs.
- [Commands] Command palette now exposes all new themes and effects.
- [Dashboard] Verify a downloaded ZIP against its published SHA-256 right in the browser, and browse recent builds from the build-history feed.
- [Quality] Functional regression suite expanded to 439 checks covering new widgets, AI intents, templates, presets and doctor diagnostics.

## [2.0.0] - 2026-11-18

- [Full access] Starts as Wicked Local Pro with every renderer and main-process feature gate unlocked. Sign-in, redeem, and usage are fully local with zero network calls, and update checks honestly report offline mode. No login or key needed.
- [Local AI] Built-in Wicked Local provider works offline: add, edit, delete, and describe widgets, pages, themes, effects, and actions.
- [Export] Fixed legacy ImGui header lookup, asset registration, Rust alias, and C++ asset helpers.
- [Offline runtimes] C++, C#, and Rust runtime source stubs work without the encrypted runtimes.pak key. Settings now discloses that native builds need your own ImGui backend.
- [Widgets] Added badge, stat, rating, stepper, breadcrumb, chip, timeline, avatar, progressring, and toggle.
- [Themes] Added Wicked Violet, Cyber Soda, Paper, Neon Noir, Arctic Glass, Sunset Ember, and Deep Ocean.
- [Effects] Added Rings, Confetti, Hearts, and Comet backgrounds with live previews.
- [Templates] Added Setup Wizard, Loader Splash, Settings, and Branded Loader project templates.
- [Workflow] Project Doctor, settings import/export, shortcut editor, asset cleanup, custom blocks, and command-palette keyboard navigation.
- [Workspace] Clear recents, open app data, reset local settings, copy diagnostics, align/distribute, and duplicate page.
- [Limits] 12 recent projects, 150 custom widgets, 200 undo steps, 500 ms history, and 10/120 second autosave options.
- [Compatibility] All required generated identifiers and @page/@widget markers are preserved.
