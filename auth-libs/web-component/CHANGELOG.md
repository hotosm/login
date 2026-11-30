# Changelog

## [0.6.0] - Unreleased

### Added

- `menu-items` slot for app rows in the user menu (default and `bar` display),
  above Log Out. Slotted `<a>` and `<button>` look like the built-in rows.
- External user mode: `user-name`, `user-avatar` and `osm-username` show the
  user menu for a user logged in with the app's own session, without Hanko.
  Log Out fires `logout` with `{ external: true }` and the app logs out.

### Fixed

- "Connected to OSM" menu row was centered when the menu is wide (e.g. `bar`
  display on mobile); now it's aligned like the other rows.

## [0.5.5] - 2026-09-04

### Added

- `onboarding-url` attribute. When set, the onboarding redirect passes it to
  the login app as `callback`, so apps serving their API from a different
  origin than their frontend no longer loop between app and login. Unset (the
  default) keeps login deriving the callback from `return_to`.

## [0.5.4] - 2026-04-28

### Added

- Exponential backoff on session check failures.

## [0.5.3] - 2026-04-16

### Changed

- Login button color and font size.

## [0.5.2] - 2026-03-9

### Added

- Separate "Last used" text in Sing in with Google button.

### Fixed

- New translations overwrites beacuase of new Hanko Elemts 2.5.0v keys
- Fix texts

## [0.5.1] - 2026-03-06

### Added

- Added centralized Hanko translation setup in hanko-translations.ts with English text overrides, and refactored main.tsx and hanko-auth.ts to use getTranslations().
- Inject subtitles to h1 in forms.

### Fixed

- Fix collapsed spinner when connecting to OSM account.
- Fix links styles by adding `exportparts="link"` so that css can reach them.

## [0.5.0] - 2026-03-5

### Changed

- Hanko elements version.

## [0.4.10] - 2026-03-02

### Changed

- Clean up internal debug log messages to use consistent technical wording.
- Improve internal comments in authentication and login URL flow sections.

### Fixed

- Fix stale avatar URL persisting in `localStorage` after user changes their profile picture.
- Fix stale logged-in state after cross-app logout.
- Remove unused internal code paths and helpers (`oldHandleDropdownSelect`, `handleSkipOSM`, `addTrailingSlash`, `warn`, `_trailingSlashCache`).
- Remove unused `css` import from `lit`.
- Remove legacy commented render block for old login link variant.

## [0.4.9] - 2026-02-26

### Added

- Add `prepublishOnly` script to ensure build before publish.
- Flash prevention via `localStorage` cache: on remount, the component reads `hotosm-auth-user` from `localStorage` to skip the loading spinner if the user is already known.

### Fixed

- Fix collapsing user avatar in header and in `show-profile` variant.
- Truncate long emails with ellipsis in profile dropdown and in `show-profile` variant.
- Fix loaders styles.

## [0.4.8] - 2026-02-24

### Added

- User avatar in dropdown menu.
- CSS properties for custom styling: `--font-family` | `--font-weight`

### Changed

- Renamed back button labels.
- Removed unnecessary title in Profile Page.
- Link styling in Login Page.
