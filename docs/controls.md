# Quest 3 Touch Plus controls

[Preview guide](https://hngamers191.github.io/AC2-VR-MOD/#controls) · [Project](../README.md) · [Test record](testing.md)

The diagrams show development bindings. Older builds can differ. The index trigger sits under your index finger and the side grip sits under your middle finger.

## First person

![First-person control diagram](../assets/quest/first.png)

## Third person

![Third-person control diagram](../assets/quest/third.png)

| Input | First person | Third person |
| --- | --- | --- |
| Headset | Look freely, including up and down | Look around the follow view |
| Left stick | Move | Forward and back to move, sideways to turn |
| Left-stick click | Switch to the follow camera | Switch to eye height |
| Full forward | Run after 0.3 seconds with Auto Run enabled. Ease back to walk. | Same |
| Right stick | Horizontal turn. Hold down to lower the camera outside climbing. | Gameplay turns with the left stick |
| Right-stick click | Open or dismiss the Codex | Same |
| A | Fast walk | Fast walk |
| B | Gentle push or contextual release | Gentle push or contextual release |
| X | Toggle focus on an eligible character | Same |
| Y | Eagle Vision | Same |
| Left grip | High profile when free. Close the left hand in Fists mode. | High profile |
| Right grip | Talk when free. Close the right hand in Fists mode. | Talk when prompted |
| Left trigger | Contextual wheel, climb, grab or item use | Native attack with sword drawn |
| Right trigger | Contextual wheel, climb, grab or item use | Draw or sheathe |
| Either grip while drawn | Guard | Guard |

Lowering the camera does not change collision or detection. Raise the back of your right hand toward your face to check the map. Florins appear on the left hand and health on the right forearm.

## Motion and context

![Gesture spread](../assets/quest/gestures.png)

- **Climbing** — Approach a reachable surface with empty hands. Reach above shoulder height, hold the trigger and pull down. Release and repeat. A side grip can also work outside Fists mode when no dropped sword is active. Pull sideways to traverse, raise the gripping hand to request descent, or use B when release is available.
- **Character interaction** — Open-hand touch can request a gentle push. Hold a free trigger or grip on contact to request a grab. Move the hand sideways or forward, or steer and tap B, to request a throw. Release to reset. AC II decides whether the action succeeds. The vendor exclusion is pending.
- **Wheel** — Hold either trigger at your chest. Select with either stick, then release that trigger and center both sticks. The top slot selects the hidden blade. The opposite grip requests both. A free wrist flick toggles its in-game blade.
- **Equipment** — The left hip maps to the long sword and the right to the short one. Hold the trigger to draw, release at the matching hip to stow or elsewhere to drop. Hold grip to lift a dropped item and trigger to catch. A guard can also be requested by positioning the sword across the chest. Fists uses the side grips and raising both closed hands requests a guard.
- **Contextual items** — In the current development mapping the selected bracer action uses the left grip for the aim state and left trigger for the charge and release input. The throwing-knife preview uses a fresh trigger press and release away from the chest. These controls are subject to story availability and still require gameplay verification.
- **Supplies** — Move the selecting hand away from your chest. Tap its trigger for coins or smoke. Bring medicine to your mouth briefly when missing health. A separate experimental build tested a swing-and-release gesture.

## Codex

Click the right stick, then sweep the left hand across the cover. Hold the left trigger at a page edge, move across the spine and release. Reverse to turn back. Use the left stick vertically to select a row and horizontally to adjust. Right-stick click returns to play.

Choose T-pose in Camera or hold both grips for about a second with the book open. Clear the space around you, stand upright and hold both arms out at shoulder height for two seconds. Right-stick click cancels. Check your runtime floor height first. Gameplay continues during calibration.
