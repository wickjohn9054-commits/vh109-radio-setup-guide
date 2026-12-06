---
title: Troubleshooting
sidebar_position: 7
description: Symptoms, likely causes and fixes for VH-109 link problems.
---

# Troubleshooting

Find your symptom, then apply the fix. After any fix that touches a radio's settings or DIP switches, [power-cycle both radios](./power-cycle-and-test.md).

| Symptom | Likely cause | Fix |
| --- | --- | --- |
| A `9609` network shows in the laptop's Wi-Fi list | DIP 3 (standalone 2.4 GHz) is ON on that radio | All DIPs OFF, power-cycle |
| Robot radio's SYS keeps blinking about once a second | No 6 GHz link to the access point radio | Check DIP 3, team number, suffix, key and firmware on both radios |
| SYS, 2.4G and 6G all blink fast on the access point radio | Battery detected in AP mode | Power from the VH-117 adapter, then power-cycle |
| `.4` replies, `.1` times out | Wireless link down | Same as the SYS blinking row |
| All pings reply, Driver Station Communications red | Laptop side | Team number 9609 in the DS, firewall off, VPNs and virtual adapters off |
| Communications green, Robot Code red | Robot code not running | Redeploy from VS Code, check the console |
| Config page won't load | Laptop network settings | Wi-Fi off, static IP `192.168.69.2`, open `192.168.69.1` |
| Lag gets worse over a long session | Access point radio overheating | Fit the heatsink |

## Still stuck?

- Re-check every **must match** row in the [settings reference](./settings-reference.md).
- Read the [Vivid-Hosting VH-109 docs](https://frc-radio.vivid-hosting.net/) and [WPILib: Programming your Radio](https://docs.wpilib.org/en/latest/docs/zero-to-robot/step-3/radio-programming.html).
