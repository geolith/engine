# Release notes

The text of each release, newest first. The release page carries the same notes.

## 0.2.0

The Engine is now the Blood app over the same map renderer and the same builder: the
build screen runs the real build, settings are remembered, and sign-in works.

- **The build is real.** The build screen starts the `geolith` builder inside the app for
  the area you picked and follows the builder's own log: the five steps, each step's
  percentage and time, the elapsed clock, a rough time left from what was measured, and
  the builder's own messages. Cancel asks first, stops the builder, and no map file is
  written.
- **The built map opens in the app.** When a build finishes, Open the file on the map
  shows the map you made in the map viewer (pan, zoom, light and dark).
- **Settings are remembered.** The theme, the last country and area, the recent map files
  and the window size are kept in `settings.json`; the Welcome screen lists your recent
  map files.
- **Sign in works.** The welcome screen offers Sign in, Create a free account and
  Continue without an account. Sign in opens the console in your browser; after you agree
  there, the app comes back signed in. The panel shows your account name and plan; the
  account menu shows your plan, opens the console, and signs you out. The sign-in is
  kept in the macOS Keychain.

### Known issues

- **macOS on Apple silicon (arm64) only.** There is no Intel macOS package and no Linux
  package in this release; there is no Windows build.
- **Search, directions and data-file builds are not in this version.** The What screen
  lists them and says they come after a map is chosen.
- **A city pick uses the bundled India city list.** Other countries build their whole
  box.
- There is no automatic update check. A new version is a new download from the release
  page.

## 0.1.4

The map is drawn by the latest renderer, with the globe pole fixes.

- **On the globe, the poles are right.** At low zoom the south water ring was
  missing and the North Pole showed a white disc. The renderer now asks the lowest
  tile zoom on the globe, as the flat map does, and the polar caps no longer take
  the colour of a coast line drawn along the map's edge.
- **The window toolkit and every other dependency are on their latest release.** Rune
  moves to its latest commit on the `dev` branch, and the other libraries move to
  their latest releases.
- **The country picker, sign-in and the rest of 0.1.3 are unchanged.**

### Known issues

- **Rare crash at start on Linux Arm.** One test build of the aarch64 file stopped once
  at start with a memory error inside the C library. 300 starts of that same build under
  the same steps did not repeat it, and the cause is not known.
- Whole-world builds are listed but not available in this version.
- There is no Windows build.
- There is no automatic update check. A new version is a new download from the release
  page.

## 0.1.3

The area list is now every country, with India selected by default.

- **Pick a country.** The area list shows all countries by name, with a search field,
  and India is selected by default. The Monaco test area is no longer in the list.
  Choose a country and the Engine builds that country's bounding box, for a map, a
  place search, directions or data files. The default file name is named after the
  country (`india-map`, `united-states-map`, ...).
- **A country build downloads its own OpenStreetMap data** during the build, like a
  searched place does.
- **A place or a box still works.** Search a place by name or draw a box on the map for
  any other area.

### Known issues

- **Rare crash at start on Linux Arm.** One test build of the aarch64 file stopped once
  at start with a memory error inside the C library. 300 starts of that same build under
  the same steps did not repeat it, and the cause is not known.
- Whole-world builds are listed but not available in this version.
- There is no Windows build.
- There is no automatic update check. A new version is a new download from the release
  page.

## 0.1.2

Sign-in works, the account menu lists only what exists, and the map is drawn by the
latest renderer.

- **Sign in works.** The welcome screen offers Sign in, Create a free account, or
  Continue without an account. Sign in opens the browser at the geolith console; after
  you agree there, the app comes back signed in. The title bar shows your account name,
  and your plan when the account has one. The account menu shows your plan, opens the
  console, and signs you out.
- **The account menu no longer lists features that do not exist.** The "coming" rows of
  0.1.1 are gone. The app works fully without an account.
- **The map is drawn by the latest renderer.** Opening a built map is faster, panning
  and zooming use less time per frame, and large maps use less memory: a big tile's
  geometry is held in small fixed pieces, not one growing block.
- **On the globe, lines near the poles are the right width.** At high latitudes they
  were several times too thick.

### Known issues

- **Rare crash at start on Linux Arm.** One test build of the aarch64 file stopped once
  at start with a memory error inside the C library. 300 starts of that same build under
  the same steps did not repeat it, and the cause is not known.
- Whole-world builds are listed but not available in this version.
- There is no Windows build.
- There is no automatic update check. A new version is a new download from the release
  page.

## 0.1.1

The first release that carries the programs it runs. The Linux app now opens a window
and shows the map, as on macOS.

- **The builder is inside the app.** `geolith` (0.6.0: the map, the place search,
  directions and the data files) and `geolith-seam` (0.0.3: Data files) ship in the same
  folder as the app, so a build works after the install. 0.1.0 did not include them:
  the app opened and could build nothing on a computer without a Rust toolchain.
- **Any area can be built**, not only Monaco: a city searched by name or a box drawn on a
  map, for a map, a place search, directions or data files.
- **Data files downloads its own data.** The card shows the download size and the free
  disk space before Build.
- **A new window design.** The first visit asks what to make, which area and where to
  save; the rest is under Advanced.
- **Licence notices of all three programs** are in every package.
- **Faults fixed from 0.1.0:** the Linux app opened no window; the builder was not
  included; only Monaco got a full map; Data files used only data already on the
  computer; the About box named the wrong licence for the map; the download held no
  third-party licence notices; settings could send the sign-in to another server.

### What it needs

- Disk: about 150 MB for the app; the data of the areas you build stays in the app's
  data folder; the world outline data (Natural Earth, land and water polygons) is about
  2.3 GB.
- Network: the first build of an area downloads its OpenStreetMap extract and its
  Overture data once. A map build reads the world outline data.
- Linux: glibc 2.30 or newer, X11 or Wayland, and a Vulkan driver.
- macOS: ad-hoc signed, not notarized: the first open goes through System Settings >
  Privacy & Security > Open Anyway, once.

### Known issue

- **Rare crash at start on Linux Arm.** One test build of the aarch64 file stopped once
  at start with a memory error inside the C library. 300 starts of that same build under
  the same steps did not repeat it, and the cause is not known.

## 0.1.0

Geolith Engine 0.1.0 is the first public release: a desktop app for macOS and Linux
that builds a map file, a place search, directions or GeoParquet data files from
OpenStreetMap and Overture Maps data, on your computer.

Windows is not shipped: there is no Windows build in this release.

The builder was not included: the app opened and said the builder was not found.
