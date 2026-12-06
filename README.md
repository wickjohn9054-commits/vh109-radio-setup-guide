# VH-109 Radio Setup Guide (FRC)

How to set up two Vivid-Hosting VH-109 radios: one on the robot in **Robot Radio mode**, one at the driver station in **Access Point mode**. Set up this way, the robot keeps a stable link with no packet loss or disconnections during practice.

**Read the docs:** https://wickjohn9054-commits.github.io/vh109-radio-setup-guide/

Prefer a printable copy? [VH-109_Radio_Setup_Guide.docx](VH-109_Radio_Setup_Guide.docx) (click it, then **Download raw file**).

## What's inside

1. [Before you start](website/docs/before-you-start.md): hardware, firmware, power, DIP switches
2. [Configure the robot radio](website/docs/robot-radio.md) (Robot Radio mode, SystemCore mode)
3. [Configure the access point radio](website/docs/access-point-radio.md) (Access Point mode)
4. [Settings reference](website/docs/settings-reference.md): both radios side by side
5. [Power-cycle and test](website/docs/power-cycle-and-test.md): status lights, ping test, Driver Station
6. [Troubleshooting](website/docs/troubleshooting.md)

## Diagrams

| | |
|---|---|
| ![Overview](images/01-overview.png) | ![Ping test](images/05-ping-chain.png) |
| ![Robot radio wiring](images/02-robot-radio-wiring.png) | ![Access point wiring](images/03-ap-radio-wiring.png) |

## Editing the docs

Every page on the site has an **Edit this page** link that opens the Markdown file on GitHub. The pages live in [`website/docs/`](website/docs/) and the diagrams in [`images/`](images/). Pushing to `main` rebuilds and publishes the site automatically.

To preview locally (needs Node 20 or later):

```bash
cd website
npm install
npm start
```

The site is built with [Docusaurus](https://docusaurus.io/). The sidebar order is in [`website/sidebars.js`](website/sidebars.js).

### One-time setup

In the repository's **Settings → Pages**, set **Source** to **GitHub Actions**. GitHub Pages on a private repository needs a paid GitHub plan; on a free plan, make the repository public.

## Related

For setting up the Limelight Systemcore controller, see the separate Systemcore Setup Guide repository.

Sources: [Vivid-Hosting VH-109 docs](https://frc-radio.vivid-hosting.net/), [WPILib: Programming your Radio](https://docs.wpilib.org/en/latest/docs/zero-to-robot/step-3/radio-programming.html)
