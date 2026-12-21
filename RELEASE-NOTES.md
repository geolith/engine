# Release notes

The text of each release, newest first. The release page carries the same notes.

## 0.1.1

The first release that carries the programs it runs.

- **The builder is inside the app.** `geolith` (the map, the place search, directions
  and the data files) and `geolith-seam` (Data files) ship in the same folder as the
  app, so a build works after the install. 0.1.0 did not include them: the app opened
  and could build nothing on a computer without a Rust toolchain.
- **The area's data is fetched once.** A build downloads the OpenStreetMap extract
  that covers the area, and reads only the Overture data of the area, into the app's
  own data folder. The next build of the same area reuses it.
- **Nothing reads the source checkout.** An installed app takes its inputs from its
  data folder only.
- The app is ad-hoc signed, not notarized: on another Mac the first open goes through
  System Settings > Privacy & Security > Open Anyway, once.

### What it needs

- Disk: about 150 MB for the app; the data of the areas you build stays in Application
  Support; the world outline data (Natural Earth, land and water polygons) is about
  2.3 GB.
- Network: the first build of an area downloads its OpenStreetMap extract and its
  Overture data. A whole-world build downloads about 96 GB of OpenStreetMap data and
  needs about 869 GB free.

## 0.1.0

Geolith Engine 0.1.0 is the first public release: a desktop app for macOS and Linux
that builds a map file, a place search, directions or GeoParquet data files from
OpenStreetMap and Overture Maps data, on your computer.

Windows is not shipped: there is no Windows build in this release.

The builder was not included: the app opened and said the builder was not found.
