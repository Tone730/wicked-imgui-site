// Single source of truth for the Downloads page.
// This build is the local full-access Wicked-Builder portable package.
export const RELEASE = {
  // false until the final portable ZIP is attached; the page shows setup instructions while false.
  attached: true,
  version: '2.11.0',
  date: '2026-11-27',
  bytes: 168642573,
  size: '160.8 MB',
  sha256: '220e3308dda0448ece730aec5f7c9efd95bd86318e6b141bc160599ac0e94912',
  sha512: 'Ggs2gVcbL0dcBKeLimtYvocB5RGPtXI14pD4CiwH98gkCxc15RoiLONrmvYrbQ01xiYiXUWhVFJwh2tBjSHL3Q==',
  channel: 'stable',
  feedUrl: 'downloads/latest.json',
  electronFeedUrl: 'downloads/latest.yml',
  notes: 'Local full-access portable build. Extract the ZIP and run Wicked-Builder.exe; no sign-in, license key, or installer is required. v2.11.0: screenshot-to-layout reconstruction (offline CV analysis turns mockups into editable widgets), renamed to Wicked-Builder, three new MIT ImThemes kits (Everforest, Discord Dark, Purple Comfy), five button style presets, four project templates, three offline AI prompts, 58 new lexicon controls. Local AI stays key/sign-in/network-free.',
  // File name inside the downloads/ folder (relative to this site's root).
  file: 'WickedBuilder-Portable-2.11.0.zip',
  kind: 'Portable ZIP — extract and run Wicked-Builder.exe',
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