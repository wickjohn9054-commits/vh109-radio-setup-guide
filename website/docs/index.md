---
slug: /
title: Overview
sidebar_label: Overview
sidebar_position: 1
description: How Team 9609 sets up two Vivid-Hosting VH-109 radios for a stable robot link.
---

# VH-109 Radio Setup

This guide sets up two **Vivid-Hosting VH-109** radios for practice: one on the robot in **Robot Radio mode**, and one at the driver station in **Access Point mode**. Set up this way, the robot keeps a stable 6 GHz link with no packet loss or disconnections.

![Overview: the access point radio at the driver station links over 6 GHz to the robot radio](/01-overview.png)

## The short version

1. **[Before you start](./before-you-start.md):** gather the hardware, match firmware, set every DIP switch OFF, and power each radio the right way.
2. **[Configure the robot radio](./robot-radio.md):** Robot Radio mode, team number 9609, your SSID suffix and 6 GHz key.
3. **[Configure the access point radio](./access-point-radio.md):** Access Point mode, with exactly the same settings.
4. **[Power-cycle and test](./power-cycle-and-test.md):** check the SYS light, run the ping test, and connect the Driver Station.

If something doesn't work, go straight to **[Troubleshooting](./troubleshooting.md)**.

:::tip The one rule that matters most

Both radios must have the **same team number, SSID suffix, 6 GHz WPA key and firmware version**. Almost every failed link comes down to one of these not matching, or to DIP switch 3 being on. See the [settings reference](./settings-reference.md).

:::

## Word version

Prefer a printable copy? The original guide is still available as a [Word document](https://github.com/wickjohn9054-commits/vh109-radio-setup-guide/raw/main/VH-109_Radio_Setup_Guide.docx).
