---
title: Settings reference
sidebar_position: 5
description: Side-by-side settings for the robot radio and the access point radio.
---

# Settings reference

Every row marked **must match** has to be identical on both radios, or they will not link.

| Setting | Robot radio | Access point radio |
| --- | --- | --- |
| Mode | Robot Radio Mode | Access Point Mode |
| Team number | 9609 | 9609 (**must match**) |
| SSID suffix | your suffix | same suffix (**must match**) |
| 6 GHz WPA key | your key | same key, character for character (**must match**) |
| Firmware | 1.3.0 or later | same version (**must match**) |
| DIP switches | all OFF | all OFF |
| Power | robot, via RIO port | VH-117 adapter, never a battery |
| SystemCore Mode | only if the robot runs SystemCore | n/a |

## Addresses

| Device | Address |
| --- | --- |
| Radio config page (either radio, from its DS port) | `http://192.168.69.1/` or `radio.local` |
| Access point radio | `10.96.9.4` |
| Robot radio | `10.96.9.1` |
| roboRIO | `10.96.9.2` |
