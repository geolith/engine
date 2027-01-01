# Geolith Engine

Geolith Engine is a desktop app for macOS that builds a map on your computer, from
OpenStreetMap and Overture Maps data. Pick an area, press one button, and it makes a
`.pmtiles` map file you keep for a website or an app.

This repository is the **download and install** home of the Engine. It holds this
README, the install steps, the licence and the releases; the source is not here.

## Download

Get the files from the [latest release](https://github.com/geolith/engine/releases/latest).

| Your computer                | File                                       | Install                        |
| ---------------------------- | ------------------------------------------ | ------------------------------ |
| macOS, Apple silicon (arm64) | `Geolith-Engine-<version>-macos-arm64.dmg` | [INSTALL.md](INSTALL.md#macos) |

0.2.0 ships for macOS on Apple silicon only. There is no Intel, Linux or Windows package
in this release.

Every release also carries `SHA256SUMS`, covering all of its files. See
[INSTALL.md](INSTALL.md) for the install steps, including the one-time Open Anyway step
on macOS.

## What it needs

- **Disk.** About 150 MB for the app. A build also keeps the data it read in your
  Application Support folder and writes the file you keep: a small city is a few
  megabytes of map, the OpenStreetMap extract of its area about a hundred.
- **Network.** The first build of an area downloads the data of that area once (an
  OpenStreetMap extract, and Overture data for the area); the next build of the same
  area reuses it. A map build also reads the world outline data (Natural Earth, land and
  water polygons, about 2.3 GB).

## What this version does

- **Builds a map file (`.pmtiles`) of an area you pick**: a whole country from the list
  (India by default), or a city from the list (the bundled India cities). The build runs
  on your computer with the `geolith` builder inside the app; the screen shows the five
  steps, the percentage, the elapsed time, a rough time left, and the builder's own
  messages. Cancel asks first and stops the build; no file is written.
- **Shows the built map**: when a build finishes, Open the file on the map shows it in
  the app's map viewer (pan, zoom, light and dark).
- **Signs in to the geolith console** (optional; the app works fully without an
  account): Sign in opens the console in your browser; Create a free account and
  Continue without an account are beside it. Signed in, the panel shows your account
  name and plan; its menu shows the plan, opens the console, and signs you out. The
  sign-in is kept in the macOS Keychain.
- **Remembers** the theme, the last country and area, the recent map files and the
  window size.

The Engine carries everything it runs: the `geolith` builder (0.6.0) and
`geolith-seam` (0.0.3) are inside the app, so there is nothing else to install. The app
starts them from its own folder.

## Not in this version

- Place search files (`.glx`), directions files (`.glx`) and GeoParquet data files: the
  What screen lists them and says they come later.
- Linux and Windows packages: the app is built and checked on macOS arm64 only.

## Licence

Geolith Engine is source-available under the Functional Source License, Version 1.1,
with the ALv2 future licence (`FSL-1.1-ALv2`). See [LICENSE](LICENSE).
