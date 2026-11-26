// Single source of truth for the Downloads page.
// This build is the local full-access Wicked ImGui Maker portable package.
export const RELEASE = {
  // false until the final portable ZIP is attached; the page shows setup instructions while false.
  attached: true,
  version: '2.10.0',
  date: '2026-11-26',
  bytes: 168627360,
  size: '160.8 MB',
  sha256: '9575a1630ac636f0f8d8bf7ea6b82bd8681d7cd027b350e090e57e6b5ce0408c',
  sha512: 'QZfmKnQ/8Ef8xkBTkAywumhsZoYRXdtNj/oUewBLaJWoH7XI5ptp3jHwAcRaqsP2uZVtNnmUhmZ8bkbPngczog==',
  channel: 'stable',
  feedUrl: 'downloads/latest.json',
  electronFeedUrl: 'downloads/latest.yml',
  notes: 'Local full-access portable build. Extract the ZIP and run Wicked Imgui Maker.exe; no sign-in, license key, or installer is required. v2.10.0: three new MIT ImThemes kits (Everforest, Discord Dark, Purple Comfy), five button style presets, four project templates, three offline AI prompts, 58 new lexicon controls. Local AI stays key/sign-in/network-free.',
  // File name inside the downloads/ folder (relative to this site's root).
  file: 'WickedImgui-Portable-2.10.0.zip',
  kind: 'Portable ZIP — extract and run Wicked Imgui Maker.exe',
  changes: [
    ['Kits', 'Added three more MIT-sourced ImThemes kits — Everforest, Discord Dark and Purple Comfy — with exact rgba() palette/style boards, global presets, editable premades and verbatim upstream licence texts (25 kits, 48 presets, 28 premades, 124 visual boards).'],
    ['Buttons', 'Added five button style presets sourced from current ImGui/Material/glass patterns: Velvet, Material, Squircle, Glass button and Link button. All are editable style fragments on the existing button widget; no new runtime dependency.'],
    ['Templates', 'Added four project templates: Command palette, Release notes, Update loader and Maintenance loader. They use only checked-in widgets/actions and preserve all generated markers.'],
    ['AI', 'Added three offline prompts and 58 new lexicon controls from the new source-derived kit boards. Local AI still works with no key, sign-in or network.'],
    ['Credits', 'Regenerated `THIRD-PARTY-NOTICES.txt` and the in-app licence lookup; 16 MIT texts now ship, while the 9 archive samples remain explicitly unlicensed notices.'],
    ['Quality', '`npm test` is green: 777 regression checks, 34 AI-contract checks, validation, updater tests, 81 server tests, 6 export compiles and 124 kit boards. No release published from this change yet.'],
  ],
  // Older releases, newest first. Each needs version, date, size, sha256, url, notes.
  older: [],
};