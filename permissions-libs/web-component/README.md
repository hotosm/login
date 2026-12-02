# Web Component: `<hotosm-share-dialog>`

Lit-based share dialog for HOT tools. The owner of an item uses it to share
the item with people, teams, organizations or with a link, and to change
roles. It talks to two backends:

- **Your tool's backend**, through the
  [hotosm-permissions REST contract](https://github.com/hotosm/login/blob/HEAD/permissions-libs/python/README.md#rest-contract).
  The roles, their texts and link sharing come from your tool's `ItemAccess`,
  so the dialog needs no tool-specific config.
- **Login**, to search teams and organizations.

> **Status:** pre-release (`0.1.0-alpha.1`). The API may change before `0.1.0`.

## Requirements

Check all of these before you add the dialog to your tool:

| # | Requirement | Why |
| - | ----------- | --- |
| 1 | **Web Awesome `3.11.0` available in the page**, through your bundler or an import map | Same version as `@hotosm/ui`. The dialog asks for the Web Awesome components it uses but does not include them. Two different versions in one page register the `wa-*` elements twice and break. If Web Awesome is missing, the dialog does not show and logs a warning in the console. |
| 2 | **Web Awesome CSS and the HOT theme loaded** | The dialog loads Web Awesome *components*, not their *styles*. Without the CSS the dialog works but has no theme. |
| 3 | Nothing else on the frontend | `lit` is included in the build. |
| 4 | **The REST contract in your backend** | See [What your backend must implement](#what-your-backend-must-implement). |
| 5 | **The Login session cookie** (the one `@hotosm/hanko-auth` uses) | Every request uses `credentials: "include"`. |
| 6 | **Your origin allowed in Login's CORS, with credentials** | The dialog calls Login's `/api/groups` and `/api/public/groups` from the browser. Ask the Login team. |

## Which case is your tool?

| Your frontend | Works? | What you need |
| ------------- | ------ | ------------- |
| Bundler + `@hotosm/ui` (WA 3.11.0) + `@hotosm/ui/dist/style.css` loaded. Example: Portal, OpenAerialMap | Yes | Install the package. Nothing else. |
| Bundler + WA 3.11.0 installed, but the UI still uses Shoelace / `@hotosm/ui` 1.x / `@hotosm/ui-design`. Example: ChatMap UI | Yes, with one extra step | Load the Web Awesome CSS and the HOT theme (see [Styles](#styles)). |
| Server-rendered templates without a bundler (for example Django or Flask templates) | Yes | Load Web Awesome and the dialog from a CDN, like `@hotosm/ui`. See [Without a bundler](#without-a-bundler). |
| React Native / Expo (native) | No | It is a web component; it needs a browser DOM. |

## Installation

```bash
pnpm add @hotosm/permissions@0.1.0-alpha.1 @awesome.me/webawesome@3.11.0
```

If your tool already has `@hotosm/ui`, you already have Web Awesome 3.11.0.
Do not add a second version.

### Styles

- **You load `@hotosm/ui/dist/style.css`:** nothing to do. It already
  includes the Web Awesome base CSS and the HOT theme.
- **You don't:** load both in your entry file:

  ```js
  import "@awesome.me/webawesome/dist/styles/webawesome.css";
  import "@hotosm/ui/dist/style-core.css"; // HOT theme, without Web Awesome
  ```

## Attributes

| Attribute    | Type    | Default | Description                                                                 |
| ------------ | ------- | ------- | --------------------------------------------------------------------------- |
| `access-url` | string  | `""`    | The item's base URL; the dialog adds `/access…`                             |
| `login-url`  | string  | `""`    | Login's URL, for `/api/groups` and `/api/public/groups`                     |
| `share-url`  | string  | `""`    | The item's URL, for "Copy link"                                             |
| `lang`       | string  | `en`    | `en`, `es`, `fr` or `pt`; sent as `?locale=` on every `/access…` request except `PUT /access/owner` |
| `open`       | boolean | `false` | Shows the dialog; loads the access state each time it opens                 |

## Events

All bubble and are composed.

| Event                  | `detail`      | When                                     |
| ---------------------- | ------------- | ---------------------------------------- |
| `hotosm-access-change` | `ItemAccess`  | After every successful change            |
| `hotosm-share-close`   |               | The dialog closed (`open` is now `false`) |
| `hotosm-owner-change`  | `{ ownerId }` | Ownership was transferred; the dialog then closes (so `hotosm-share-close` follows) |

## What your backend must implement

The routes in the [REST contract](https://github.com/hotosm/login/blob/HEAD/permissions-libs/python/README.md#rest-contract), under
`access-url`, using the cookie session:

- `GET /access` (owner only). On 403 or 404 the dialog only shows a short
  message, so **render the dialog only for the item's owner**.
- `PUT|DELETE /access/link`, `POST /access/user` (404: no account with that
  email; 409: that person already owns the item),
  and `PUT|DELETE /access/{subject_type}/{subject_id}`.
- `PUT /access/owner` (204; 404: that person no longer has a `user` grant),
  only if `ItemAccess.owner_transfer_enabled` is true. The dialog then offers
  "Make owner" in the role menu of `user` grants, asks for confirmation, and
  closes on success: reload the item, since the caller is now an editor.

If your backend is Python, `hotosm-permissions` (PyPI) gives you the roles,
the engine, the Login client and the schemas of this contract. Today its Login
client is async only (FastAPI); a sync client for Django is not done yet.

## Usage

### React 19

React 19 passes custom element events as `on<event-name>` props:

```tsx
import "@hotosm/permissions";

export function ShareDialog({ planId, open, onClose, onChange }) {
  return (
    <hotosm-share-dialog
      access-url={`/api/plans/${planId}`}
      login-url="https://login.hotosm.org"
      share-url={`${window.location.origin}/plan/${planId}`}
      lang="en"
      open={open || undefined}
      onhotosm-share-close={onClose}
      onhotosm-access-change={onChange}
      onhotosm-owner-change={onChange}
    />
  );
}
```

**TypeScript:** the package declares the element for the DOM
(`HTMLElementTagNameMap`), not for JSX. Add this once to a `.d.ts` file in
your tool:

```ts
import type React from "react";

declare module "react" {
  namespace JSX {
    interface IntrinsicElements {
      "hotosm-share-dialog": React.DetailedHTMLProps<
        React.HTMLAttributes<HTMLElement> & {
          "access-url"?: string;
          "login-url"?: string;
          "share-url"?: string;
          lang?: string;
          open?: boolean;
          "onhotosm-access-change"?: (event: CustomEvent) => void;
          "onhotosm-share-close"?: (event: CustomEvent) => void;
          "onhotosm-owner-change"?: (event: CustomEvent) => void;
        },
        HTMLElement
      >;
    }
  }
}
```

### Plain JS (with a bundler)

```js
// main.js — processed by your bundler
import "@hotosm/ui/dist/style.css"; // or the two files in "Styles"
import "@hotosm/permissions";

const dialog = document.querySelector("hotosm-share-dialog");
dialog.addEventListener("hotosm-share-close", () => { /* … */ });
```

```html
<hotosm-share-dialog
  access-url="/api/plans/123"
  login-url="https://login.hotosm.org"
  share-url="https://portal.hotosm.org/es/plan/123"
  lang="es"
></hotosm-share-dialog>
```

### Without a bundler

For pages that load scripts directly (for example a Django template). Same
setup as `@hotosm/ui` "Via CDN": an import map resolves the Web Awesome
imports, pinned to `3.11.0`. Do not use jsDelivr's `/+esm` URLs.

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@hotosm/ui@3.0.0/dist/style.css" />

<script type="importmap">
  {
    "imports": {
      "@awesome.me/webawesome/dist/components/": "https://cdn.jsdelivr.net/npm/@awesome.me/webawesome@3.11.0/dist-cdn/components/"
    }
  }
</script>

<script
  type="module"
  src="https://cdn.jsdelivr.net/npm/@hotosm/permissions@0.1.0-alpha.1/dist/hotosm-share-dialog.js"
></script>

<hotosm-share-dialog
  access-url="/api/plans/123"
  login-url="https://login.hotosm.org"
  share-url="https://portal.hotosm.org/es/plan/123"
  lang="es"
></hotosm-share-dialog>
```

On the backend, `hotosm-permissions` has no sync Login client yet, so a
Django backend has to call Login on its own for now.
