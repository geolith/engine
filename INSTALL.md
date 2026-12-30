# Install Geolith Engine

Get the files for your computer from the [latest release](../../releases/latest).
Each platform has one or more files; the name says the version, the operating system
and the architecture, e.g. `Geolith-Engine-0.1.1-macos-arm64.dmg`. The architecture must
match your computer.

## What it needs

The app is self-contained: it carries the builder and the data-file program it runs,
so nothing else is installed.

- **Disk.** About 150 MB for the app. Each build keeps the data it read in your
  Application Support folder (an OpenStreetMap extract, Overture data for the area)
  and writes the file you keep.
- **Network.** The first build of an area downloads its data once; the next build of
  the same area reuses it. A map build also reads the world outline data (Natural Earth,
  land and water polygons, about 2.3 GB) from the app's data folder.
- **Memory.** A small city builds in a few GB; the app shows an estimate for the area
  you pick before the build starts.

## Check the files

Download `SHA256SUMS` alongside the file, open a terminal in the folder that holds
both, and run:

```sh
# macOS
shasum -a 256 -c SHA256SUMS --ignore-missing
# Linux
sha256sum -c SHA256SUMS --ignore-missing
```

Each file you downloaded must print `OK`.

## macOS

Files: `Geolith-Engine-<version>-macos-arm64.dmg` (Apple silicon) or
`Geolith-Engine-<version>-macos-x86_64.dmg` (Intel).

1. Open the `.dmg`. A window opens with **Geolith Engine** and an **Applications** link.
2. Drag **Geolith Engine** into **Applications**.
3. Eject the disk image, then open **Geolith Engine** from Applications (or Spotlight).
4. The first time, macOS stops it. An alert reads _"Geolith Engine.app" Not Opened —
   Apple could not verify "Geolith Engine.app" is free of malware that may harm your
   Mac or compromise your privacy._ The app is ad-hoc signed, not notarized by Apple.
   Click **Done**.
5. Open **System Settings → Privacy & Security**, scroll to the **Security** section,
   and click **Open Anyway** next to _"Geolith Engine.app" was blocked to protect your
   Mac_. Confirm with Touch ID or your administrator password, and in the next dialog
   (_Open "Geolith Engine.app"?_) click **Open Anyway**.
6. The app opens. This is needed once; from then on, open it from Applications as usual.

Or, from a terminal, remove the download quarantine in one step and open the app
normally:

```sh
xattr -d com.apple.quarantine "/Applications/Geolith Engine.app"
```

## Linux

Files: `Geolith-Engine-<version>-linux-<arch>.AppImage` and
`Geolith-Engine-<version>-linux-<arch>.tar.gz`, where `<arch>` is `x86_64` or `aarch64`.

The Engine runs on a desktop with X11 or Wayland and a Vulkan driver. On Debian /
Ubuntu the desktop libraries it uses come from:

```sh
sudo apt install libxkbcommon-x11-0 libwayland-client0 libx11-6 libfontconfig1 libfreetype6 libvulkan1
```

and a Vulkan driver (Mesa's is `mesa-vulkan-drivers`; a graphics driver usually brings
one).

### AppImage

```sh
chmod +x Geolith-Engine-<version>-linux-<arch>.AppImage
./Geolith-Engine-<version>-linux-<arch>.AppImage
```

If the system has no FUSE, extract and run it instead:

```sh
APPIMAGE_EXTRACT_AND_RUN=1 ./Geolith-Engine-<version>-linux-<arch>.AppImage
```

### tar.gz

```sh
tar -xzf Geolith-Engine-<version>-linux-<arch>.tar.gz
./geolith-engine
```

In this version the first-run area picker's map and the in-window map view are
macOS-only on Linux: the app builds map, place-search, directions and data files, and
opening a map file says the map view is macOS only in this version.

## Windows

There is no Windows build in this release.
