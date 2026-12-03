# Updating the showcase

The site is a static GitHub Pages project at the repository root. Open index.html locally to preview it. Use the four design links in the footer to compare variants. The default is the ivory Animus design. The site requires no build system.

## When a feature changes

1. Record the affected build and observed result in [testing.md](testing.md). Distinguish simulation, wearer feedback and pending checks.
2. Update [controls.md](controls.md), [technical.md](technical.md), the [README](../README.md) and [changelog](../CHANGELOG.md) where applicable. Keep the control tables in site.js consistent.
3. Review the page at narrow and wide widths. Play each clip, switch the Codex and control tabs, and check the release links.
4. When a playable build exists, link its verified release asset and document prerequisites, installation, rollback and known issues. Keep website source downloads separate from playable builds.

## Media

The four video files in assets are climb.mp4, combat.mp4, body.mp4 and blade.mp4. Each has a WebP poster of the same name. Replace them with approved continuous footage when available, updating the labels in index.html, README and the test notes. Keep personal data, save files and local paths out of the repository.

The four themes share site.js and style.css. The hero styles use the ivory Animus grid, Venetian canal colors, Leonardo’s parchment and a dark Codex scene. The art comes from the project's settings concepts. The in-game images come from XR Sim.
