---
title: Configure the access point radio
sidebar_label: Access point radio
sidebar_position: 4
description: Put the driver station VH-109 in Access Point mode with matching settings.
---

# Configure the access point radio

![Access point radio wiring: VH-117 adapter for power, laptop on the DS port](/03-ap-radio-wiring.png)

1. Check **all DIP switches are OFF**. Fit the **heatsink**.
2. Power the radio from the **VH-117 adapter** (or a 12 V wall supply).

   :::danger

   Never power the access point radio from a battery. In Access Point mode a detected battery turns wireless off.

   :::

3. Connect the laptop to the radio's **DS** port and open [http://192.168.69.1/](http://192.168.69.1/).
4. Select **Access Point Mode** at the top of the page.
5. Enter **the same settings as the robot radio** (see the [settings reference](./settings-reference.md)). Copy and paste the key rather than retyping it.
6. Click **Configure**.
7. Mount the radio **high, with line of sight** to the robot.

Next: [power-cycle and test](./power-cycle-and-test.md).
