---
title: Before you start
sidebar_position: 2
description: Hardware, firmware, power and DIP switch checks before configuring the VH-109 radios.
---

# Before you start

You need two VH-109 radios: one on the robot (**Robot Radio mode**) and one at the driver station (**Access Point mode**). Both must have the same team number, SSID suffix and 6 GHz key.

## Hardware

- 2× VH-109 radio
- 1× VH-117 PoE wall adapter, to power the access point radio
- A heatsink for the access point radio
- Ethernet cables

## Firmware

Both radios must run the **same firmware version, 1.3.0 or later**. Check the version on each radio's config page (see [Configure the robot radio](./robot-radio.md) for how to open it).

## Power

Power the access point radio from the **VH-117 adapter** (or a 12 V, 1 A wall supply).

:::danger Never power the access point radio from a robot battery

In Access Point mode, a detected battery turns wireless off. The **SYS**, **2.4G** and **6G** lights all blink fast until you switch to the wall adapter and power-cycle the radio.

:::

The robot radio is powered from the robot, through its **RIO** port.

## DIP switches

Set **all DIP switches OFF** on both radios.

:::warning DIP 3 breaks the link

DIP 3 is **standalone mode**. With it on, the radio hosts its own 2.4 GHz network and will not link to the other radio. If you see a `9609` network in your laptop's Wi-Fi list, a radio has DIP 3 on.

:::

The other switches only turn on PoE output on the AUX ports. Leave them off unless you power a camera from AUX.

## Laptop

Turn the laptop's **Wi-Fi off** and plug the Ethernet cable into the radio's **DS** port. With Wi-Fi on, traffic can bypass the radio and make tests look fine when they're not.
