# Rendering and build notes

[Overview](../README.md) · [Controls](controls.md) · [Test record](testing.md)

## From game camera to headset

The Steam PC build uses Direct3D 9. The VR renderer uses tracked head poses, eye offsets and each eye’s projection to draw two views of the game scene. It submits them as an OpenXR stereo projection layer. The desktop mirror presents one eye. Menus and loading screens require separate treatment from gameplay.

Both camera modes use the same stereo path. First person anchors the view near Ezio’s head. Third person retains a follow camera. Fast turns can reveal late scene loading. Reflections, water, clouds and loading-screen alignment need checks in a physical headset.

## Preview scope

The active Codex preview and earlier headset build have different input behavior. The Codex preview tests first-person contact feedback. It does not directly apply damage to the specific NPC touched. The earlier build used native attack input. Results from one build should not be carried over to another without retesting.

The native player mesh supplies clothing. The current preview favors hands and forearms by default. An experimental torso setting outside climbing is available to development testers. The separate outfit test used a different build.

## Runtime and distribution

Development targets a compatible 32-bit OpenXR runtime, tracked controllers and a licensed Steam PC copy. Runtime support varies. A public compatibility list, verified package, installation instructions and rollback steps are pending. This site contains no mod DLLs or game files.
