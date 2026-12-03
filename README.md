# Assassin’s Creed II VR

**An unofficial PC VR port by [H_ngamers](https://github.com/Hngamers191)**

[Visit the Animus](https://hngamers191.github.io/AC2-VR-MOD/) · [Controls](docs/controls.md) · [Testing notes](docs/testing.md) · [Changelog](CHANGELOG.md) · [Releases](https://github.com/Hngamers191/AC2-VR-MOD/releases)

**In development.** This repository hosts the showcase and documentation. There is no public installer or playable release yet. GitHub’s Download ZIP contains the website files. You’ll need your own copy of Assassin’s Creed II on PC.

## Step into Ezio’s Italy

Walk through the streets at Ezio’s eye level, or click the left stick to follow him across the rooftops. Both perspectives use native stereo rendering through OpenXR. Each eye receives a separate view of the game world, while the desktop mirror shows a single eye.

The preview targets the Steam PC edition and a compatible 32-bit OpenXR runtime with tracked controllers. It uses AC2’s Direct3D 9 rendering path. The camera, movement, and equipment features are under active development.

## Four memories

These silent clips combine XR Sim screenshots from development builds. They show the visual progression of tests. They cannot demonstrate continuous frame rate, tracking latency or headset comfort.

| [Climbing](https://hngamers191.github.io/AC2-VR-MOD/assets/climb.mp4) | [Combat](https://hngamers191.github.io/AC2-VR-MOD/assets/combat.mp4) |
| --- | --- |
| ![Reaching the top of the ladder](assets/climb.webp) | ![First-person character contact](assets/combat.webp) |
| [VR body](https://hngamers191.github.io/AC2-VR-MOD/assets/body.mp4) | [Hidden blades](https://hngamers191.github.io/AC2-VR-MOD/assets/blade.mp4) |
| ![Tracked arms on a ledge](assets/body.webp) | ![First-person bracers in Rome](assets/blade.webp) |

### Movement and climbing

Move with the left stick and hold it fully forward to run with Auto Run enabled. In first person, reach above shoulder height with a free hand, hold the trigger and pull down. AC2 picks the available handhold. A Tuscany ladder ascent reached the roof in simulation. Other ledges, contact precision and comfort still need testing.

### Ezio’s body and equipment

The current Codex preview defaults to tracked hands and forearms. An optional torso view is being tested outside climbs. Ezio’s native clothing follows the active game appearance. A separate simulator test verified all four Rome capes in both eyes. Other armor sets, dyes and story outfits remain unverified.

The first-person weapon wheel uses the game’s inventory. Hold either trigger at your chest, steer with either stick and release to select. In the preview, the minimap and health display move onto the right hand and forearm, with money on the left hand. Wrist alignment and readability still need headset checks.

The combat preview explores contact feedback, guarding, grips and the hidden blades. Direct damage to the exact character touched is unfinished in the Codex preview. Earlier control builds differ.

## Leonardo’s Codex

<img src="assets/ingame.webp" width="460" alt="Ezio holding the open Camera spread in Tuscany">

Click the right stick to summon a leather-bound settings book. Sweep the left hand across the cover. Hold the left trigger at a page edge and turn it across the spine. Release to finish the turn. Use the left stick to select and adjust settings.

The illustrated guide leads into Camera, Movement and Display. Calibrate your height from Camera, or choose to open the book in front of you from Display. Ezio’s portrait changes with story progress. The game keeps running while you read.

## Project notes

- [Touch controller reference](docs/controls.md)
- [Rendering, builds and current limitations](docs/technical.md)
- [What was tested and what remains open](docs/testing.md)
- [Website and documentation upkeep](docs/maintenance.md)

Assassin’s Creed II and its characters belong to Ubisoft. This independent fan project is unaffiliated with Ubisoft. No game executable or save data is distributed here.
