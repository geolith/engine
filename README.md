# Geolith Engine

Geolith Engine is a desktop app for macOS and Linux that builds a map, a place search
or directions on your computer, from OpenStreetMap and Overture Maps data. Pick an area,
press one button, and it makes a file you keep: a map file for a website or an app, a
place-search file, a directions file, or GeoParquet data files.

This repository is the **download and install** home of the Engine. It holds this
README, the install steps, the licence and the releases; the source is not here.

## Download

Get the files from the [latest release](https://github.com/geolith/engine/releases/latest).

| Your computer                | File                                                                                                 | Install                        |
| ---------------------------- | ---------------------------------------------------------------------------------------------------- | ------------------------------ |
| macOS, Apple silicon (arm64) | `Geolith-Engine-<version>-macos-arm64.dmg`                                                           | [INSTALL.md](INSTALL.md#macos) |
| macOS, Intel (x86_64)        | `Geolith-Engine-<version>-macos-x86_64.dmg`                                                          | [INSTALL.md](INSTALL.md#macos) |
| Linux, x86_64                | `Geolith-Engine-<version>-linux-x86_64.AppImage` or `Geolith-Engine-<version>-linux-x86_64.tar.gz`   | [INSTALL.md](INSTALL.md#linux) |
| Linux, aarch64               | `Geolith-Engine-<version>-linux-aarch64.AppImage` or `Geolith-Engine-<version>-linux-aarch64.tar.gz` | [INSTALL.md](INSTALL.md#linux) |

Windows is not shipped in this release: there is no Windows build.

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
  water polygons, about 2.3 GB). A whole-world build downloads about 96 GB of
  OpenStreetMap data and needs about 869 GB free on disk.

## What the first version does

- Builds a map file (`.pmtiles`) of an area you pick: a country from the list (India
  by default), a city searched by name, or a box drawn on a map.
- Builds a place-search file (`.glx`), a directions file (`.glx`), and OpenStreetMap /
  Overture data files (GeoParquet) for DuckDB, QGIS and pandas.
- Runs the builds on your computer.
- Opens the built map in the app's map viewer, on macOS and on Linux.

The Engine carries everything it runs: the `geolith` builder (0.6.0) and
`geolith-seam` (0.0.3) are inside the app, so there is nothing else to install. The app
starts them from its own folder.

## Licence

Geolith Engine is source-available under the Functional Source License, Version 1.1,
with the ALv2 future licence (`FSL-1.1-ALv2`). See [LICENSE](LICENSE).
