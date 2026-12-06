---
title: Power-cycle and test
sidebar_position: 6
description: Check the status lights, run the ping test and connect the Driver Station.
---

# Power-cycle and test

After configuring, or after changing any DIP switch, **power-cycle both radios**. Put them a few metres apart and wait about a minute.

## Status lights

Watch the robot radio's **SYS** light:

| PWR | SYS | Meaning |
| --- | --- | --- |
| Solid | Blinking about once a second | Can't reach the access point radio. **Not linked.** |
| Solid | Solid | **Linked.** |

![SYS light: blinking means not linked, solid means linked](/04-sys-led.png)

## Ping test

Turn the laptop's **Wi-Fi off**, plug into the **access point radio's DS port**, and open Command Prompt. Run these in order:

```powershell
ping 10.96.9.4
ping 10.96.9.1
ping 10.96.9.2
```

| Command | Device | If it fails |
| --- | --- | --- |
| `ping 10.96.9.4` | Access point radio | Laptop cable or DS port. Check the laptop is set to DHCP. |
| `ping 10.96.9.1` | Robot radio | Wireless link: DIP 3, suffix, key, firmware. |
| `ping 10.96.9.2` | roboRIO | Cable from the robot radio's RIO port to the roboRIO. |

![Ping test chain: laptop to AP radio to robot radio to controller](/05-ping-chain.png)

**The first ping that fails shows which link is broken.**

:::warning Keep Wi-Fi off

With Wi-Fi on, the pings can skip the access point radio and look fine when the link is actually down.

:::

## Driver Station

In the Driver Station's **Setup** tab, set the team number to **9609**. **Communications** and **Robot Code** should both turn green. If not, see [Troubleshooting](./troubleshooting.md).
