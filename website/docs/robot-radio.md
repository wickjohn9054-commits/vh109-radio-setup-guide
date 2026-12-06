---
title: Configure the robot radio
sidebar_label: Robot radio
sidebar_position: 3
description: Put the robot's VH-109 in Robot Radio mode with Team 9609's settings.
---

# Configure the robot radio

![Robot radio wiring: laptop on the DS port, roboRIO or SystemCore on the RIO port, 12 V input from the robot](/02-robot-radio-wiring.png)

1. Check **all DIP switches are OFF**. Power the radio from the robot through the **RIO** port.
2. Connect the laptop to the radio's **DS** port.
3. Open [http://192.168.69.1/](http://192.168.69.1/) (or `radio.local`).

   :::tip If the config page won't load

   Set the laptop's Ethernet adapter to a static IP:

   | Field | Value |
   | --- | --- |
   | IP address | `192.168.69.2` |
   | Subnet mask | `255.255.255.0` |
   | Gateway | leave blank |

   Set it back to DHCP before running the [ping test](./power-cycle-and-test.md#ping-test).

   :::

4. Select **Robot Radio Mode**.
5. Enter team number **9609**, the **SSID suffix** and the **6 GHz WPA key**.

   :::important Write them down exactly

   You must type the same suffix and key into the access point radio, character for character.

   :::

6. Tick **Enable SystemCore Mode** only if the robot runs SystemCore.
7. Click **Configure** and wait for the radio to finish.
8. Connect the roboRIO to the **RIO** port **directly**, not through a network switch.

Next: [configure the access point radio](./access-point-radio.md).
