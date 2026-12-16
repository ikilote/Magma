# Changelog of @ikilote/magma

## 3.0.0 (2026-11-04)

### 🫢 Breaking

All CSS variables, generic classes and `@keyframes` shipped by the library are now prefixed with `mg-` to avoid collisions with a consuming app's own tokens, classes and animations. Consumers overriding any of them must update the names.

- **CSS variables**: every token is renamed, e.g. `--dialog-background` → `--mg-dialog-background`, `--primary500` → `--mg-primary500`, `--input-border-color` → `--mg-input-border-color` (~570 tokens). This includes the menubar trigger variables added below.
- **Classes**:
    - **chip**: `.chip` / `.chips` → `.mg-chip` / `.mg-chips`
    - **buttons**: `.primary` → `.mg-primary`, `.warn` → `.mg-warn`, `a.button` → `a.mg-button`, `.buttons` → `.mg-buttons`
    - **tooltip**: `.tooltip` → `.mg-tooltip`, `.tooltip-panel` → `.mg-tooltip-panel`
    - **sortable**: `.sort-cell` / `.sort-asc` / `.sort-desc` → `.mg-sort-desc`
    - **status**: `.status` → `.mg-status` / `.status-*` → `.mg-status-*`
    - **click-enter**: `.click-enter` → `.mg-click-enter`
    - **walkthrough**: `.walkthrough-backdrop` → `.mg-walkthrough-backdrop`
    - **window (resize)**: `.ew-resize` / `.ns-resize` / `.ne-resize` / `.nw-resize` → `.mg-*-resize`
- **@keyframes** (renamed to lowercase kebab-case): `fadeInScale` → `mg-fade-in-scale`, `slidein` → `mg-slide-in`, `moveTop` → `mg-move-top`, `moveBottom` → `mg-move-bottom`, `spinner` → `mg-spinner`, `move` → `mg-move`, `lighting` / `lighting-rtl` → `mg-lighting` / `mg-lighting-rtl`.

A migration helper is provided for consuming apps: `scripts/migrate-consumer-to-mg-prefix.mjs` (rewrites variables safely, reports class collisions for manual review).

```sh
# Preview only (writes nothing) — run from the magma repo root
node scripts/migrate-consumer-to-mg-prefix.mjs --app /path/to/app

# Apply the CSS variable migration
node scripts/migrate-consumer-to-mg-prefix.mjs --app /path/to/app --write

# Also migrate generic classes (chip, primary, warn…) — review the report first
node scripts/migrate-consumer-to-mg-prefix.mjs --app /path/to/app --classes --write
```

### ✅ New

- **Timeline** (`mg-timeline`): new component to display items on a time axis. Supports horizontal (`direction="horizontal"`) and vertical (`direction="vertical"`) layouts, year/month/day granularity, and automatic stacking of overlapping items onto separate tracks.
    - `direction`: layout axis, horizontal or vertical
    - `unit`: tick granularity — `year`, `month`, or `day`
    - `start` / `end`: explicit axis bounds, auto-computed from items if omitted
    - `lang`: BCP-47 locale for tick labels (e.g. `fr`, `en`)
    - `axisSize`: label column / row size
    - `tickSize`: size of each tick cell in px (default `60`)
    - `showGrid`: show axis tick grid lines
    - `minGap`: minimum visual gap in px before items are stacked on a separate track
    - `dragScroll`: enable pan-by-drag using `[mgDragScroll]` internally; axis derived automatically from `direction`
    - `(itemClick)`: emitted when an item bar is clicked (not fired if the item has a link)
    - **Annotations** (`mg-timeline-annotation`): mark a point in time with a vertical flag.
        - `start`: position on the axis
        - `label`: flag text fallback (projected content takes priority)
        - `color`: accent color for the flag line
        - `link` / `linkTarget`: wraps the flag in an `<a>` element
        - `disabled`: prevents link navigation and suppresses it on `(annotationClick)`
        - `nowrap`: keeps the flag label on a single line
        - `(annotationClick)`: emitted when a flag is clicked (not fired if the annotation has a link)
    - **Tooltips** (`mg-timeline-item-tooltip`): attach one or more tooltip entries to an item bar.
        - `date`: optional position within the item's range — displayed as a header and rendered as a dot mark on the bar edge; accepts a year number, ISO date string, or `Date` object
        - `content`: plain-text / HTML string for the tooltip body
        - `color`: accent color for the tooltip entry
        - Project an `<ng-template>` inside `mg-timeline-item-tooltip` for fully reactive Angular content (takes priority over `content`)
        - `tooltipLayout` (on `mg-timeline`): `grouped` (default) — all entries in a single panel; `spread` — each entry floats above its own mark with overlap avoidance
        - `(itemHover)`: emitted when hovering an item bar (not fired if the item has a link)
- **Spinner**: new types — ring, arc, dots, chase, bounce, wave, bar, pulse, ripple, flip, orbit, grid, blink, morph, comet, infinity, heartbeat.
- **input**:
    - **radio**: add badge & pill modes
- **Directive**
    - **card-3d** (`[mgCard3d]`): new directive applying a CSS 3D tilt effect driven by mouse position, with optional iridescent holographic glare+foil and directional sheen effects.
        - `mgCard3dMax`: maximum tilt angle in degrees (default `15`)
        - `mgCard3dPerspective`: CSS perspective distance in px on the parent (default `1000)
        - `mgCard3dLerp`: lerp speed while hovering, lower = smoother (default `0.12`)
        - `mgCard3dReturnLerp`: lerp speed when the pointer leaves, lower = softer return (default `0.05`)
        - `mgCard3dScale`: scale factor on hover (default `1.05`)
        - `mgCard3dGlare`: enable the holographic glare + foil effect (default `false`)
        - `mgCard3dGlareMax`: maximum holographic intensity 0–1 (default 0.6)
        - `mgCard3dSheen`: enable directional light band reflecting a fixed light source (default `false`)
        - `mgCard3dLightAngle`: direction the sheen light comes from, in degrees (default `135` = top-left)
        - `mgCard3dSheenMax`: maximum sheen intensity 0–1 (default `0.6`)
    - **drag-scroll** (`[mgDragScroll]`): new directive that lets the user scroll an overflowing container by grabbing its background and dragging (panning).
        - `mgDragScrollDisabled`: disable without removing the directive
        - `mgDragScrollAxis`: scroll axis `both` | `x` | `y`
        - `mgDragScrollThreshold`: movement threshold in px before a drag starts (default 5)
        - `mgDragScrollCursor`: show grab/grabbing cursor (default false)
        - `mgDragScrollIgnore`: CSS selector of zones to exclude from drag
        - `(dragStart)`, `(dragEnd)`: emitted when a drag starts and ends
        - Interactive children (`a`, `button`, inputs…) and elements carrying `data-no-drag-scroll` are automatically excluded.
- **Utils**
    - **dom**: new Shadow-DOM-aware helpers: `deepActiveElement`, `deepClosest`, `deepContains`, `deepQuerySelector`, `collectFocusable`, `isFocusable`, and the `focusableSelector` constant.
- **Shadow DOM**: full Shadow DOM support across components and directives — **input:date**, **menubar**, **walkthrough**, **mg-window**, **click-outside**, **limit-focus**, **scrollable**.

### 🐞 Fix

- **menubar**: fix `:hover` style on root trigger items.
- **input**: `@defer` is required in some cases. Fix that.
- **accordion**/**expansion-panel**: fix border-radius.

### 🎨 Style

- **menubar**:
    - the top-level trigger is a `<button>`, so it inherited the global button `box-shadow`. It now uses dedicated, themeable variables (default values keep the previous appearance):
        - `--mg-menubar-trigger-border` / `--mg-menubar-trigger-border-color`
        - `--mg-menubar-trigger-box-shadow`
        - `--mg-menubar-trigger-background`
        - `--mg-menubar-trigger-hover-border` / `--mg-menubar-trigger-hover-border-color`
        - `--mg-menubar-trigger-hover-box-shadow`
        - `--mg-menubar-trigger-hover-background`
        - `--mg-menubar-trigger-open-border` / `--mg-menubar-trigger-open-border-color`
        - `--mg-menubar-trigger-open-box-shadow`
        - `--mg-menubar-trigger-open-background`
        - `--mg-menubar-dropdown-border-color` (The `--mg-menubar-dropdown-border` shorthand is unchanged and still supported)
    - separate `*-border-color` is provided per state so a multi-color 3D bevel can be applied (a `border:` shorthand takes one color only)

### 🎦 Demo

- **Utils** (**dom**): update page for the new Shadow DOM helpers.

## 2.2.3 (2026-09-15)

### ✅ New

- **window**: add hide minimize and hide maximize parameter
    - **mg-window**: `barButtonHideMinimize`, `barButtonHideMaximize`
    - **MagmaWindows**: `bar.buttonHideMinimize`, `bar.buttonHideMaximize`
- Update **Classicone** font (1.13)
    - ellipsis-button
    - input date & password
    - window

### 🐞 Fix

- **light-dark**: fix toggle
- **mg-window**: fix window position in component mode

## 2.2.2 (2026-09-12)

### ✅ New

- **Utils**: add `arrayAttribute`

### 🐞 Fix

- **tag-list**: fix proposal list with `arrayAttribute`

### 🎦 Demo

- update page for:
    - **Coercion** (utils)

## 2.2.1 (2026-09-12)

### ✅ New

- **PointerMode**: expose the service in public-api

### 🎦 Demo

- add pages for:
    - **Logger** (service)
    - **PointerMode** (service)

## 2.2.0 (2026-09-11)

### 🫢 Breaking

- **Messages** — multi-zone refactor:
    - `MagmaMessageInfo` — new required field `zone: string`; any code constructing or type-checking this interface must be updated
    - `addMessage(message, options)` — `options` type changes from `{ type?, time? }` to `{ type?, time?, zone? }`
    - **default zone position changed**: messages now appear at `{ bottom: '10px', right: '10px' }` instead of the previous `{ top: '50px', right: '0' }`; use `addZone('default', { position: { top: '50px', right: '0' } })` to restore the old position

### ✅ New

- **Components**:
    - **Accordion**: new component (`mg-accordion`)
        - groups multiple `mg-expansion-panel` elements
        - collapse-others-on-open behavior (exclusive accordion mode)
    - **Menubar**: new component (`mg-menubar`, `mg-menu`, `mg-menu-item`)
        - declarative mode via `<mg-menu>` / `<mg-menu-item>` children
        - data-driven mode via `[menus]` input (`MagmaMenuDef[]`)
        - nested sub-menus with keyboard navigation (Arrow keys, Escape, Enter/Space)
        - `[disabled]` and `[icon]` support per item
        - visual separator support (`separator: true`)

- **Directives**:
    - **Popover**: new directive (`[mgPopover]`)
        - positions a floating panel relative to its host element
        - configurable placement
        - opens/closes on trigger (click)

- **Services**:
    - **Messages** — multi-zone support:
        - `addZone(id, config)` — register a named display zone with its own screen position (`MagmaMessageZoneConfig`)
        - zones sharing the same position reuse a single CDK overlay bucket
        - `addMessage(…, { zone })` — target a specific zone
        - default zone (`'default'`) keeps backward-compatible position `{ bottom: '10px', right: '10px' }`
        - new public interface: `MagmaMessageZoneConfig`

### 🎨 Style

- **new CSS variables**:
    - **Menubar** (new component):
        - `--menubar-background` — menubar background
        - `--menubar-border` — menubar border
        - `--menubar-text-color` — text color
        - `--menubar-font-size` — font size
        - `--menubar-trigger-padding` / `--menubar-trigger-gap` / `--menubar-trigger-radius` — trigger button layout
        - `--menubar-hover-background` — trigger hover background
        - `--menubar-dropdown-background` / `--menubar-dropdown-border` / `--menubar-dropdown-radius` / `--menubar-dropdown-shadow` — dropdown panel
        - `--menubar-dropdown-padding` / `--menubar-dropdown-min-width` — dropdown sizing
        - `--menubar-item-padding` / `--menubar-item-gap` — item layout
        - `--menubar-item-hover-background` / `--menubar-item-hover-color` — item hover state
        - `--menubar-item-disabled-opacity` — disabled item opacity
        - `--menubar-item-arrow-opacity` / `--menubar-item-arrow-size` — sub-menu arrow
        - `--menubar-separator` / `--menubar-separator-margin` — item separator
        - `--menubar-bar-separator` / `--menubar-bar-separator-margin` — bar-level separator
    - **Info-messages**:
        - `--floating-message-border-width` — border width of floating message cards
        - `--info-message-offset-block` / `--info-message-offset-inline` — positional offset for the overlay bucket
        - `--info-message-progress-time-default` — default auto-dismiss duration
- **removed CSS variables**:
    - `--info-message-top` — replaced by the multi-zone position system (`addZone()`)

### 🐞 Fix

- **info-messages**: improved overlay positioning — each zone is now placed according to its registered position; CSS placement classes adapt layout (corner/edge alignment) per zone
- **loader**: fix demo layout
- **window**: add `flexible` layout mode alongside `normal`; additional fixed position values
- **CDK backdrop**: improve click-event propagation through the overlay backdrop (`color-picker`, `datetime-picker`, `ellipsis-button`, `info-messages`, `menubar`, `vision-theme`, `popover`)

### ✅ New (minor)

- **loader**: add `fixed` and `inline` display modes
- **tag-list**: add `(inputChange)` output — emits as the user types in the inline input
- **window**: additional fixed position values

### 🎦 Demo

- add pages for:
    - **Accordion** (component)
    - **Menubar** (component)
    - **Popover** (directive)
- **info-messages**: extended demo with multi-zone positioning examples & component example

## 2.1.2 (2026-08-24)

### 🐞 Fix

- **input**: bad style button in input text & password

## 2.1.1 (2026-08-20)

### 🐞 Fix

- **tag-list**: CVA no-op callbacks `onChange` and `onTouched` are now explicitly suppressed via ESLint (`@typescript-eslint/no-empty-function`) instead of silent empty functions
- **array**: removed redundant `: number` type annotation on the `flat` parameter of `flattenedListItems` (inferred from default value `20`)
- **coercion**: `numberAttributeOrUndefined` — avoid calling `Number(value)` three times; result now cached in a local variable
- **cookies**: `setCookie` — simplified date handling by using `addDuration` return value directly instead of creating an intermediate `Date` and calling `setTime`
- **file**: `normalizeFileName` — split the diacritic-removal regex into two distinct passes (one for diacritics, one for forbidden filename characters) and improved inline comments
- **object**:
    - `objectsAreSame` — signature relaxed from `Record<string, unknown>` to `object`; null checks consolidated; `isPlainObject` helper extracted; array mapping/sorting inlined; iteration switched to `for...of` with destructuring for early exit
    - `objectAssignNested` — return type is now `T` (generic); null guards added before recursive call

## 2.1.0 (2026-08-16)

### ✅ New

- **Components**:
    - **Avatar**: new component (`mg-avatar`)
        - `[src]` — image URL
        - `[initials]` — fallback initials (1–3 chars) shown when no image is available or image fails to load
        - `[alt]` — alt text for the image
        - `[size]` — `small`, `medium` (default), `large`, `extra`
        - background color is derived automatically from initials/alt text
    - **Badge**: new component (`mg-badge`)
        - `[theme]` — `neutral` (default), `primary`, `success`, `warning`, `alert`, `info`
        - `[size]` — `small`, `large` (default)
        - `[luminosity]` — label luminosity: `dark` (default), `light`
        - `[color]` — custom CSS color value, overrides `[theme]` when set
        - supports `<mg-badge-label>` slot for rich content
    - **Breadcrumbs**: new component (`mg-breadcrumbs`)
        - declarative items via `<mg-breadcrumb-item>`
        - configurable separator via `[separator]` input (overrides `--breadcrumbs-separator`)
    - **Card**: new component (`mg-card`)
        - orientations: `horizontal` (default, image left) and `vertical` (image top)
        - `[image]` — background image URL in CSS format (e.g. `url(photo.jpg)`)
        - `[ratio]` — image-to-body ratio: `'1 / 3'` (default), `'1 / 2'`, `'2 / 3'` or any ratio value (`.4`)
        - `[imgHeight]` — image area height (CSS value)
        - `[cardHeight]` — fixed card height in px
        - `[imageZoom]` — enable hover zoom effect on the image
    - **Tag-list**: new component (`mg-tag-list`)
        - declarative mode via `<mg-tag>` children or data-driven via `[tags]` input
        - implements `ControlValueAccessor` (compatible with reactive and template-driven forms)
        - `[proposals]` — autocomplete suggestions for the inline input
        - `[readOnly]` / `[disabled]` — read-only and disabled states
        - `[allowClick]` — emit `(tagClick)` when a tag is clicked
        - `[hideInput]` — hide the inline input (use `add()` method programmatically)
        - `[placeholder]` — placeholder for the inline input
        - `[removeAriaLabel]` / `[addAriaLabel]` — i18n labels for accessibility
        - output: `(tagsChange)` — emits the updated string array
        - programmatic API: `add()`, `remove()`
- **Directive**:
    - **Scrollable**: new directive (`[mgScrollable]`)
        - animated scroll to registered targets (`[mgScrollTarget]`)
        - scroll trigger via `[mgScrollGoto]` (click, Enter, Space)
        - sticky offset support via `[mgScrollableSticky]`
        - configurable external scroll container via `[mgScrollable]` (CSS selector)
        - speed control: `[mgScrollableSpeedMax]`, `[mgScrollableReducer]`
        - outputs: `(scrolled)`, `(scrolledTo)`, `(changedTo)`, `(clicked)`
        - `goTo(id)`, `scrollTo(pos)`, `jumpTo(pos)` — programmatic API
        - `positionsTarget()` — returns positions and current state of all registered targets
- **Styles**:
    - **Status**: new CSS utility (class `.status`)
        - variants: `status-success`, `status-warning`, `status-danger`, `status-info`, `status-neutral`, `status-offline`
        - optional pulse animation: `status-pulse`
- **Services**:
    - **Cookie-consent**: new service (`CookieConsent`)
        - injected via CDK Overlay — no template tag needed
        - `init(config)` — opens the consent banner; skips if consent cookie already exists (unless `forceOpen: true`)
        - `setAll(accept)` — accept or refuse all options at once
        - `save()` — persist choices to cookie and execute `onAccept`/`onRefuse` callbacks
        - `remove()` — clear the stored consent cookie
        - `closeOverlay()` — programmatically close the banner
        - configurable options: `id`, `label`, `description`, `accept`, `locked`, `onAccept`, `onRefuse`
        - configurable position, banner size, cookie duration and all UI texts
        - signals: `options`, `texts`, `policy`, `bannerVisible`
        - observable: `saved$` — emits after the user saves their preferences
    - **Windows service**: add `getWindowInstance` & `getWindowData`

#### ⚠️ _experimental_

- **Vision-theme**: new component and service
    - `mg-vision-theme` — dropdown button to select a visual accessibility theme
    - `VisionTheme` service — programmatic control (`set()`, `next()`, active signal)
    - built-in themes: `protanopia`, `deuteranopia`, `tritanopia`, `achromatopsia`, `high-contrast`
    - `compact` mode (icon only)
    - `multiple` mode (apply several themes simultaneously)
    - fully translatable labels via `[themes]`, `ariaLabel`, `listAriaLabel`, `clearAllLabel` inputs
    - outputs: `(themeChange)` (single), `(themesChange)` (multiple)
    - full keyboard navigation and ARIA (`role="listbox"`, `role="option"`, `aria-selected`, `aria-expanded`, `aria-haspopup`)

### 🎨 Style

- **new CSS variables**:
    - **Vision-theme** (new component):
        - `--vision-theme-button-border-width` — button border width
        - `--vision-theme-button-border-radius` — button border radius
        - `--vision-theme-button-gap` — gap between icon and label
        - `--vision-theme-button-padding` — button padding
        - `--vision-theme-button-compact-padding` — compact mode button padding
        - `--vision-theme-label-font-size` — label font size
        - `--vision-theme-icon-size` — icon size
        - `--vision-theme-focus-outline-width` — focus outline width
        - `--vision-theme-focus-outline-offset` — focus outline offset
        - `--vision-theme-list-box-shadow` — dropdown list shadow
        - `--vision-theme-list-border-radius` — dropdown list border radius
        - `--vision-theme-list-padding` — dropdown list padding
        - `--vision-theme-list-min-width` — dropdown list minimum width
        - `--vision-theme-list-separator-margin` — separator margin inside the list
        - `--vision-theme-item-margin` — item margin
        - `--vision-theme-item-border-radius` — item border radius
        - `--vision-theme-item-padding` — item padding
        - `--vision-theme-item-gap` — gap between checkbox and content (multiple mode)
        - `--vision-theme-item-content-gap` — gap between label and description
        - `--vision-theme-item-background` — item background
        - `--vision-theme-item-hover-background` — item hover background
        - `--vision-theme-item-active-font-weight` — active item font weight (single mode)
        - `--vision-theme-item-desc-opacity` — description text opacity
        - `--vision-theme-clear-btn-opacity` — "clear all" button opacity (multiple mode)
        - `--vision-theme-checkbox-size` — checkbox size (multiple mode)
    - **Cookie-consent** (new service):
        - `--cookie-consent-banner-background` — banner background
        - `--cookie-consent-banner-padding` — banner padding
        - `--cookie-consent-actions-gap` — gap between action buttons
        - `--cookie-consent-presentation-margin` — presentation text margin
        - `--cookie-consent-separator-opacity` — separator opacity
        - `--cookie-consent-separator-margin` — separator margin
        - `--cookie-consent-separator-color` — separator color
        - `--cookie-consent-option-gap` — gap in the option grid
        - `--cookie-consent-option-margin-bottom` — option bottom margin
        - `--cookie-consent-option-toggle-width` — option toggle width
        - `--cookie-consent-option-label-font-weight` — option label font weight
        - `--cookie-consent-option-desc-color` — option description text color
        - `--cookie-consent-option-desc-font-size` — option description font size
        - `--cookie-consent-dialog-actions-margin-top` — dialog actions top margin
        - `--cookie-consent-dialog-actions-padding-bottom` — dialog actions bottom padding
    - **Avatar** (new component):
        - `--avatar-radius` — avatar border radius
        - `--avatar-color` — avatar text color
        - `--avatar-size-small` — small size
        - `--avatar-size-medium` — medium size (default)
        - `--avatar-size-large` — large size
        - `--avatar-size-extra` — extra size
        - `--avatar-font-size-small` — font size for small
        - `--avatar-font-size-medium` — font size for medium
        - `--avatar-font-size-large` — font size for large
        - `--avatar-font-size-extra` — font size for extra
    - **Badge** (new component):
        - `--badge-radius` — badge border radius
        - `--badge-padding` — badge padding
        - `--badge-small-font-size` — small badge font size
        - `--badge-small-padding` — small badge padding
        - `--badge-large-font-size` — large badge font size
        - `--badge-large-padding` — large badge padding
        - `--badge-neutral-background` / `--badge-neutral-color`
        - `--badge-primary-background` / `--badge-primary-color`
        - `--badge-success-background` / `--badge-success-color`
        - `--badge-warning-background` / `--badge-warning-color`
        - `--badge-alert-background` / `--badge-alert-color`
        - `--badge-info-background` / `--badge-info-color`
    - **Breadcrumbs** (new component):
        - `--breadcrumbs-gap` — gap between items
        - `--breadcrumbs-font-size` — font size
        - `--breadcrumbs-separator` — separator character (default `/`)
        - `--breadcrumbs-separator-color` — separator color
        - `--breadcrumbs-link-color` — link color
        - `--breadcrumbs-link-hover-color` — link hover color
        - `--breadcrumbs-active-color` — active item color
        - `--breadcrumbs-active-font-weight` — active item font weight
    - **Tag-list** (new component):
        - `--tag-list-gap` — gap between tags
        - `--tag-item-radius` — tag border radius
        - `--tag-item-background` — tag background
        - `--tag-item-padding` — tag padding
        - `--tag-item-min-height` — tag minimum height
        - `--tag-item-color` — tag text color
        - `--tag-item-font-size` — tag font size
        - `--tag-item-hover-background` — tag hover background
        - `--tag-item-remove-color` — remove button color
        - `--tag-item-remove-color-hover` — remove button hover color
        - `--tag-input-border-color` — input border color
        - `--tag-input-background` — input background
        - `--tag-input-focus-border-color` — input focus border color
    - **Card** (new component):
        - `--card-shadow` — card box shadow
        - `--card-border` — card border
        - `--card-radius` — card border radius
        - `--card-background` — card background
        - `--card-padding` — card padding
        - `--card-ratio` — image aspect ratio
        - `--card-img-height` — image height
        - `--card-zoom-scale` — image zoom scale on hover
        - `--card-zoom-duration` — image zoom animation duration
    - **Status** (new utility):
        - `--status-gap` — gap between dot and label
        - `--status-font-size` — text font size
        - `--status-dot-size` — dot size
        - `--status-color` — default text color
        - `--status-dot-color` — default dot color
        - `--status-success-dot-color` / `--status-success-color`
        - `--status-warning-dot-color` / `--status-warning-color`
        - `--status-danger-dot-color` / `--status-danger-color`
        - `--status-info-dot-color` / `--status-info-color`
        - `--status-neutral-dot-color` / `--status-neutral-color`
        - `--status-offline-dot-color` / `--status-offline-color`
        - `--status-pulse-duration` — pulse animation duration
        - `--status-pulse-opacity-max` / `--status-pulse-opacity-min` — pulse opacity range
    - **expansion-panel**: new variables
        - `--expansion-panel-padding` — panel padding
        - `--expansion-panel-arrow-size` — arrow icon size
        - `--expansion-panel-transition-duration` — expand/collapse transition duration
    - **light-dark**: new variables
        - `--light-dark-border-color` — toggle border color
        - `--light-dark-gap` — gap between toggle and label
        - `--light-dark-icon-size` — icon size
        - `--light-dark-toggle-width` / `--light-dark-toggle-height` / `--light-dark-toggle-border-radius` — toggle dimensions
        - `--light-dark-thumb-size` / `--light-dark-thumb-margin` — thumb dimensions
        - `--light-dark-transition-duration` — animation duration
        - `--light-dark-compact-border-radius` — compact mode border radius
        - `--light-dark-compact-padding-x` — compact mode horizontal padding
        - `--light-dark-compact-height` — compact mode height
        - `--light-dark-compact-icon-offset` — compact mode icon offset
        - `--light-dark-focus-outline-width` — focus outline width
        - `--light-dark-focus-outline-offset` — focus outline offset
    - **global**:
        - `--separator-opacity` / `--separator-margin` / `--separator-color` — separator tokens exposed globally
        - `--font-extra` / `--font-large` / `--font-medium` / `--font-small` / `--font-very-small` — font size tokens exposed globally
- **removed CSS variables**:
    - `--color-mode-border-color` — replaced by `--light-dark-border-color`

### 🐞 Fix

- **color-picker**: fix color rendering in Firefox

### 🎦 Demo

- add pages for:
    - **Avatar** (component)
    - **Badge** (component)
    - **Breadcrumbs** (component)
    - **Card** (component)
    - **Tag-list** (component)
    - **Scrollable** (directive)
    - **Cookie consent** (service)
    - **Vision-theme** (component & service) ⚠️ _experimental_
    - **Status** (styles)
    - **Accessibility** (styles)
- **Avatar**: use dicebear for demo illustrations
- **Demo**: add home link on logo
- **Demo**: add **API Reference** tab on component pages

## 2.0.0 (2026-08-04)

### 🫢 Breaking

- **Outputs renamed** (public API):
    - **dialog**: `(onClose)` → `(closed)`
    - **input-\***: `(change)` → `(valueChange)`
    - **input-select**:
        - `(close)` → `(selectClose)`
        - `(focus)` → `(selectFocus)`
        - `(blur)` → `(selectBlur)`
        - `(search)` → `(selectSearch)`
        - `(scroll)` → `(selectScroll)`
    - **light-dark**: `(change)` → `(themeChange)`
    - **window**:
        - `(onClose)` → `(closed)`
        - `(onMinimize)` → `(minimized)`
        - `(onMaximize)` → `(maximized)`
        - `(onRestore)` → `(restored)`
        - `(onFocus)` → `(focused)`
- **Inputs renamed** (public API):
    - **window**:
        - `[bar-title]` → `[barTitle]`
        - `[bar-buttons]` → `[barButtons]`
        - `[min-width]` → `[minWidth]`
        - `[max-width]` → `[maxWidth]`
        - `[min-height]` → `[minHeight]`
        - `[max-height]` → `[maxHeight]`
- **Directive inputs/outputs renamed** (public API):
    - **sortable**:
        - `[sortable-filter-input]` → `[sortableFilterInput]`
        - `[sortable-filter]` → `[sortableFilter]`
        - `(sortable-change)` → `(sortableChange)`
        - `[sort-rule]` → `[sortRule]`
    - **context menu**:
        - `[contextMenu]` → `[mgContextMenu]`
        - `[contextMenuMode]` → `[mgContextMenuMode]`
        - `[contextMenuDisabled]` → `[mgContextMenuDisabled]`
    - **datetime picker**:
        - `[datetimePicker]` → `[mgDatetimePicker]`
        - `[datetimePickerType]` → `[mgDatetimePickerType]`
        - `[datetimePickerDisabled]` → `[mgDatetimePickerDisabled]`
        - `[datetimePickerReadonly]` → `[mgDatetimePickerReadonly]`
        - `[datetimePickerLang]` → `[mgDatetimePickerLang]`
        - `[datetimePickerMin]` → `[mgDatetimePickerMin]`
        - `[datetimePickerMax]` → `[mgDatetimePickerMax]`
        - `[datetimePickerFirstDayOfWeek]` → `[mgDatetimePickerFirstDayOfWeek]`
        - `[datetimePickerWeekend]` → `[mgDatetimePickerWeekend]`
        - `[datetimePickerhideWeekendStyle]` → `[mgDatetimePickerhideWeekendStyle]`
        - `[datetimePickerHideWeekNumber]` → `[mgDatetimePickerHideWeekNumber]`
    - `stop-propagation` → `stopPropagation`
- **Component selectors renamed** to follow `mg-*` convention:
    - `color-picker` → `mg-color-picker`
    - `context-menu` → `mg-context-menu`
    - `datetime-picker` → `mg-datetime-picker`
    - `info-message` → `mg-info-message`
    - `info-messages` → `mg-info-messages`

### ✅ New

- **Chips**: new style (class `.chip`, `.chips`)
- **Palette**: new semantic color layer with configurable hue and saturation
    - parametrize the hue and saturation of every color family
    - add semantic color tokens (`--color-on-surface`, `--color-border`, …)
    - adjust light color values for better contrast
- **limit-focus directive**: extended to handle `contenteditable`, `<summary>`, media controls and `inert` elements

### ♿ Accessibility

- **color-picker**:
    - cursor zone is now focusable (`tabindex="0"`, `role="slider"`)
    - full ARIA value attributes (`aria-valuenow`/`min`/`max`)
    - keyboard control: Arrow keys adjust lightness/saturation, Shift multiplies step by 10
    - `cursorZoneLabel` is translatable via the `texts()` input
    - palette buttons now have `aria-label` with the color value
- **tabs**:
    - `mg-tab-title` exposes `role="tab"`, `aria-selected` and `aria-controls`
    - roving tabindex: only the active tab has `tabindex="0"`
    - tabpanel linked via `aria-controls`
    - scroll buttons: `mouseout` → `mouseleave` + `blur`, marked `aria-hidden`/`tabindex="-1"`
- **dialog**: added `aria-modal="true"`
- **context-menu**: added `role="menu"` on `<menu>`, items with actions get `role="menuitem"`
- **datetime-picker**: improved ARIA semantics
- **inputs**: improved ARIA semantics

### 🐞 Fix

- **input-range**: `(valueChange)` was not emitted on input event
- **palette**: semantic token contrast fixes (light mode):
    - `--color-on-surface-muted`: ratio `4.06:1` → `6.02:1` (AA text)
    - `--color-border`: ratio `2.55:1` → `4.06:1` (AA non-text)
    - `--color-border-strong`: maintains differentiation from new `--color-border`
- **ellipsis-button**: switched to `OnPush` change detection

### 🎨 Style

- **new CSS variables**:
    - **Semantic color tokens** (new layer, consumed by all components):
        - `--color-surface` — page/card background
        - `--color-surface-raised` — elevated surface (cards, dropdowns)
        - `--color-surface-sunken` — recessed surface (inputs, wells)
        - `--color-on-surface` — default text/icon on surface
        - `--color-on-surface-muted` — secondary text on surface
        - `--color-on-primary` — text/icon on primary color
        - `--color-primary` — primary interactive color
        - `--color-primary-hover` — primary hover state
        - `--color-border` — default border
        - `--color-border-strong` — stronger border (focus rings, separators)
        - `--color-focus-ring` — keyboard focus outline
    - **Palette knobs**:
        - `--primaryS` — primary saturation
        - `--primarySsoft` — primary soft saturation
        - `--neutralH` — neutral hue
        - `--neutralS` — neutral saturation
        - `--alertH` — alert hue
        - `--warnH` — warn hue
        - `--successH` — success hue
    - **Chips** (new component):
        - `--chip-background` — background color
        - `--chip-color` — text color
        - `--chip-border-color` — border color
        - `--chip-border-radius` — border radius
        - `--chip-font-size` — font size
        - `--chip-padding` — padding
        - `--chip-hover-background` — hover background
        - `--chip-hover-color` — hover text color
        - `--chip-hover-border-color` — hover border color
        - `--chip-hover-padding` — hover padding
        - `--chip-active-background` — active/selected background
        - `--chip-active-color` — active/selected text color
        - `--chip-active-border-color` — active/selected border color
        - `--chip-active-padding` — active/selected padding
    - **Messages**:
        - `--floating-message-background` — floating message background
        - `--floating-message-border-color` — floating message border color
        - `--floating-message-box-shadow-color` — floating message shadow color
        - `--floating-message-progress-background` — floating message progress bar background
        - `--warn-message-background` — warn message background
        - `--warn-message-border-color` — warn message border color
        - `--warn-message-box-shadow-color` — warn message shadow color
        - `--warn-message-color` — warn message text color
        - `--warn-message-progress-background` — warn message progress bar background
        - `--success-message-background` — success message background
        - `--success-message-border-color` — success message border color
        - `--success-message-box-shadow-color` — success message shadow color
        - `--success-message-color` — success message text color
        - `--success-message-progress-background` — success message progress bar background
    - **Misc**:
        - `--transparency-checkerboard` — checkerboard pattern for transparency preview
        - `--color-picker-embedded-shadow-color`
        - `--datetime-picker-embedded-shadow-color`
        - `--ellipsis-list-shadow-color`
        - `--context-menu-item-shadow-color`
        - `--window-bar-button-color` — window bar button color
- **removed CSS variables**:
    - `--error-message-error-background` — replaced by the new message token system
- **components**: remove remaining hardcoded colors, now use CSS variables

### 📏 Lint

- add ESLint via `angular-eslint` with a documented rule baseline
- all lint errors cleared; `no-input-rename`, `no-output-rename`, `no-output-native`, `no-output-on-prefix` promoted to `error`

### 🎦 Demo

- **palette**:
    - expose all color values
    - live contrast checker (WCAG 2.1 AA pass/fail)
    - dynamic change value, hue and saturation to create a new theme
    - 12 predefined themes
        - Ocean — default
        - Forest
        - Sunset
        - Lavender
        - Rose
        - Teal
        - Slate
        - Gold
        - Monochrome
        - Nord
        - Dracula
        - Solarized
- **chips**: new demo page
- fix blinking in demo and scrollbar in menu

## 1.11.0 (2026-07-23)

### 🐞 Fix

- **context-menu**:
    - click to element beneath backdrop on backdrop click
    - when you right-click on another location, it opens that position
- **color-picker**/**ellipsis-button**/**dialog**/**tabs**/**walkthrough**/**window**:
    - must not submit a form
- **color-picker**
    - fix range style for **Chromium** & **Webkit**
- rewrite **ulrToBase64** as proper async function

### 🎨 Style

- **more CSS variables**:
    - **Window**:
        - `--window-content-border` — border style of the window content area
        - `--window-content-border-color` — border color of the window content area
        - `--window-bar-height` — title bar height
        - `--window-bar-color` — title bar text color
        - `--window-bar-font-weight` — title bar font weight
        - `--window-bar-button-border` — title bar button border
        - `--window-bar-button-border-color` — title bar button border color
        - `--window-bar-button-box-shadow` — title bar button box-shadow
    - **Context Menu**:
        - `--context-menu-border` — border style of the context menu
        - `--context-menu-border-color` — border color of the context menu
    - **Button** (default):
        - `--button-default-border-radius` — border-radius
        - `--button-default-border-width` — border width
        - `--button-default-padding` — padding
        - `--button-default-margin` — margin
        - `--button-default-active-border-color` — active state border color
        - `--button-default-active-background` — active state background
        - `--button-default-active-box-shadow` — active state box-shadow
        - `--button-default-active-padding` — active state padding
    - **Button** (primary):
        - `--button-primary-active-border-color` — active state border color
        - `--button-primary-active-background` — active state background
        - `--button-primary-active-box-shadow` — active state box-shadow
        - `--button-primary-active-padding` — active state padding
    - **Button** (warn):
        - `--button-warn-active-border-color` — active state border color
        - `--button-warn-active-background` — active state background
        - `--button-warn-active-box-shadow` — active state box-shadow
        - `--button-warn-active-padding` — active state padding
    - **Input**:
        - `--input-border-radius` — border-radius
        - `--input-border-width` — border width
        - `--input-padding` — padding
        - `--input-font-size` — font size
- **change CSS variables**:
    - **Button** box-shadow values are now complete shadows (not just colors):
        - `--button-default-box-shadow` — was `var(--neutral500)`, now `0 0 1px var(--neutral500)`
        - `--button-default-hover-box-shadow` — was `var(--neutral300)`, now `0 0 6px var(--neutral300)`
        - `--button-primary-box-shadow` — was `var(--primary050)`, now `0 0 1px var(--primary050)`
        - `--button-primary-hover-box-shadow` — was `var(--primary300)`, now `0 0 6px var(--primary300)`
        - `--button-warn-box-shadow` — was `var(--alert050)`, now `0 0 1px var(--alert050)`
        - `--button-warn-hover-box-shadow` — was `var(--alert300)`, now `0 0 6px var(--alert300)`

### 🎦 Demo

- fix **palette** page

## 1.10.1 (2026-07-21)

### 🐞 Fix

- **Window**: minimize juste hide content (does not discharge the component)

## 1.10.0 (2026-07-19)

### ✅ New

- **Window**
    - **Windows service**:
        - the title can be a component:\
          `{ component: Type<any>; inputs?: Record<string, any> }`
        - focus a window by id
    - `mg-window`:
        - focusable
        - focus window on select & resize
    - more CSS variables:
        - `--window-min-width`
        - `--window-min-height`
        - `--window-bar-padding`
        - `--window-bar-button-gap`
        - `--window-bar-button-padding`
        - `--window-bar-background`
        - `--window-bar-background-active`
- **Context-menu**
    - `MagmaContextMenu`: add open method
    - label can be a method
    - more CSS variables:
        - `--context-menu-box-shadow`
        - `--context-menu-border-radius`
        - `--context-menu-item-background` (formerly `--context-menu-item`)
        - `--context-menu-item-background-hover` (formerly `--context-menu-item-hover`)
        - `--context-menu-item-gap`
        - `--context-menu-item-margin`
        - `--context-menu-item-radius`
        - `--context-menu-item-padding`

- **Resize**:
    - add event
        - `resizerStart`
        - `resizerChange`
        - `resizerEnd`

### 🐞 Fix

- **Resize**:
    - Fix directive collisions

## 1.9.1 (2026-07-10)

### 🐞 Fix

- **window**: fix cdkDragBoundary

## 1.9.0 (2026-07-10)

### ✅ New

- **window**:
    - improve minimize/restore
        - Add events:
            - `onMinimizeWindow`
            - `onRestoreWindow`
            - `onFocusWindow`
        - `minimizeById`
        - `restoreById`
        - `getWindowPosition`
    - Add fixed positions:
        - `top`
        - `bottom`
        - `left`
        - `right`

## 1.8.4 (2026-07-10)

### 🐞 Fix

- **window**: fix index position

## 1.8.3 (2026-07-08)

### ✅ New

- Improve **window** with more output/subject
    - for component:
        - `minimize` button
        - `onMinimize`
        - `onMaximize`
        - `onRestore`
        - `onFocus`
    - for service:
        - `onRemoveWindow`

### 🐞 Fix

- fix icon name for `icon-arrow-down`

## 1.8.2 (2026-07-05)

### 🐞 Fix

- Fix grid in `mg-block`
- Textarea `autosize`: use CSS if possible
- Improve `limit-focus`

## 1.8.1 (2026-06-17)

- Fix lib

## 1.8.0 (2026-06-17)

> **Up to Angular 22**

### ✅ New

- **input-select**
    - update to `ng-select2-component : 19.0.0`
    - include **Select2** imports
    - `showOptionCheckbox`: new parameter
    - support `<ng-option>` & `<ng-group>` :
        ```html
        <mg-input>
            <mg-input-select>
                <mg-option value="test-1">Test 1</mg-option>
                <mg-option value="test-2">Test 2</mg-option>
            </mg-input-select>
        </mg-input>
        ```
    - [see Select2 demo](https://harvest-dev.github.io/ng-select2/dist/ng-select2/browser/)

## 1.7.4 (2026-05-22)

### ✅ New

- **input-select:**
    - `highlightText`: new parameter (See example with [`ng-select2`](https://harvest-dev.github.io/ng-select2/dist/ng-select2/browser/#/examples/highlight))
    - Japanese kana search (from `ng-select2`)

## 1.7.3 (2026-05-19)

### ✅ New

- **Utils:**
    - `file`: `downloadFile()` accept `Blob`

## 1.7.2 (2026-05-18)

### ✅ New

- add `sortLinesFromList` method on `MagmaSortableDirective`

### 🐞 Fix

- **Utils:**
    - `array`: improve handling of invalid values in `sortWithRule()`
        - robust handling of null/undefined/NaN in numeric sorting
        - handle null/undefined values in string sorting
        - fix with invalid date
        - add fallback for unknown types
    - `number`: add `notANumber()` function

- **Table:** fix mouse over on header

## 1.7.1 (2026-05-17)

### 🐞 Fix

- add type for `Logger.minLogLevel`
- fix `mgTooltip` on re-open

## 1.7.0 (2026-04-23)

### 🫢 Breaking

- **palette**: adjust colors

### ✅ New

- **Input**:
    - add change event
    - improve input events
- **Block**:
    - add `--block-background`
- **Palette**:
    - add `--neutral010`
    - add `--neutral025`

### 🐞 Fix

- **message**: fix CSS background with multi messages
- **button**: improve CSS
- **paginate**: improve CSS
- **color-picker**: fix mobile

### 🎦 Demo

- add filter in the menu
- fix menu active
- fix mobile
- **input**: add event console

## 1.6.1 (2026-04-23)

### ✅ New

- add link with bouton style

### 🐞 Fix

- fix CSS for:
    - block,
    - contribute calendar,
    - message,
    - progress,
    - loader-block,
    - tabs,
    - boutons,
    - grid

### 🎦 Demo

- add homepage

## 1.6.0 (2026-04-04)

> This version of **Magma** marks the beginning of test coverage with **Vitest**.\
> This allows for better code coverage, including HTML.\
> Unfortunately, achieving 100% coverage then becomes far too complex.
> It seems that V8 bugs are preventing complete coverage.

### ✅ New

- **Window** : add parameters over & fixed
- **Timing** : add `stopAll()`

### 🐞 Fix

- better destruction management:
    - **color-picker**
    - **datetime-picker**
    - **window**
    - **tooltip**
    - **autosize**

### 🎦 Demo

- Demo really with **zoneless**
    - remove `provideZoneChangeDetection()`

## 1.5.2 (2026-03-08)

### ✅ New

- **resizer** : add angle support

## 1.5.1 (2026-03-08)

### 🐞 Fix

- **Window**:
    - fix z-index
    - fix styles (CSS variables, focus, animation)

## 1.5.0 (2026-03-07)

### ✅ New

- **Window**
    - `mg-window` component
        - `mg-window-container` container for windows
        - `position` : initial position
        - `bar` : title bar with close and fullscreen buttons
        - `size` : initial size and limits
        - resizable or not
    - `Windows` service to create windows with parameters
        - `position` : initial position
        - `bar` : title bar with close and fullscreen buttons
        - `size` : initial size and limits
        - resizable or not
- **string** pipe to use string methods

### 🐞 Fix

- **Color picker**: fix color-view
- **Datetime-picker**: fix init date
- **Input**: fix setTimeout for checkbox

### 🎦 Demo

- Add page for **mg-window** component
- Add page for **MagmaWindows** wervice
- Add page for **string** pipe

## 1.4.0 (2026-02-15)

### 🫢 Breaking

Modify the CSS variable numbering:

> ```css
> /* PRIMARY */
> --primary0 → --primary950
> --primary1 → --primary900
> --primary2 → --primary800
> --primary3 → --primary700
> --primary4 → --primary600
> --primary5 → --primary500
> --primary6 → --primary400
> --primary7 → --primary300
> --primary8 → --primary200
> --primary9 → --primary100
> --primaryA → --primary050
> --primaryB → --primary000
>
> /* NEUTRAL */
> --neutral  → --neutral990
> --neutral0 → --neutral950
> --neutral1 → --neutral900
> --neutral2 → --neutral800
> --neutral3 → --neutral700
> --neutral4 → --neutral600
> --neutral5 → --neutral500
> --neutral6 → --neutral400
> --neutral7 → --neutral300
> --neutral8 → --neutral200
> --neutral9 → --neutral100
> --neutralA → --neutral050
> --neutralB → --neutral000
>
> /* ALERT */
> --alert0 → --alert950
> --alert1 → --alert900
> --alert2 → --alert800
> --alert3 → --alert700
> --alert4 → --alert600
> --alert5 → --alert500
> --alert6 → --alert400
> --alert7 → --alert300
> --alert8 → --alert200
> --alert9 → --alert100
> --alertA → --alert050
>
> /* SUCCESS */
> --success0 → --success950
> --success1 → --success900
> --success2 → --success800
> --success3 → --success700
> --success4 → --success600
> --success5 → --success500
> --success6 → --success400
> --success7 → --success300
> --success8 → --success200
> --success9 → --success100
> --successA → --success050
>
> /* WARN */
> --warn0 → --warn950
> --warn1 → --warn900
> --warn2 → --warn800
> --warn3 → --warn700
> --warn4 → --warn600
> --warn5 → --warn500
> --warn6 → --warn400
> --warn7 → --warn300
> --warn8 → --warn200
> --warn9 → --warn100
> --warnA → --warn050
> ```

Migration assistance: [migrate-colors.js](https://git.ikilote.net/-/project/58/uploads/4b9ee6e7fc521066c7dbb7ced1561cab/migrate-colors.js)

### 🐞 Fix

- Improve contrast with **light theme**
- **input**:
    - fix alignment class
    - **Input-date**:
        - improve invalide date
        - improve focus
        - fix milli with keyboard
    - **radio/checkbox** :
        - Chromium: fix align (radio/checkbox)
        - **RTL**: fix column mode
- **Focus limit** with a multiple contexts

## 1.3.0 (2026-02-01)

### 🫢 Breaking

- **input-date**: has been completely rewritten based on Firefox.
- **input** : `arrayValue` is remove for **checkbox**. See `typeValue` & `returnValue`

### ✅ New

- **Datetime picker**: new component
    - can be used as a component or a directive
    - is used for **input-date**
- **RTL/LTR**: is now supported without breaking the component rendering
- **input**:
    - for **checkbox**, new parameter :
        - add `typeValue`:
            - `default`: one value (`returnValue`) / multiple values (array of `returnValue`)
            - `value`: one value (`returnValue`) / multiple values (array of `returnValue`)
            - `array`: force array of `returnValue`
        - add `returnValue`:
            - `default`: one value (`boolean`) / multiple values (`value`)
            - `value`: force `value`
            - `boolean`: force `boolean`
- **pipes**
    - `string`: to asset string methods
- **Utils**
    - `getWeek()` : calculate week number (ISO and other)

### 🐞 Fix

- **pipes**
    - `number`: support langage with string pattern

### 🎦 Demo

- add button **RTL/LTR** in menu

## 1.2.0 (2025-12-29)

> Note: replace `styleUrls` by `styleUrl`

### ✅ New

- **New component**:
    - `ellipsis-button` : new component

### 🐞 Fix

- **input-number**: fix number position with arrows

## 1.1.1 (2025-12-24)

### 🐞 Fix

- **tooltip**: fix animation (causes `mouseleave`) and cursor

## 1.1.0 (2025-12-22)

> **Up to Angular 21**

### 🎦 Demo

- ~~Demo with **zoneless**~~
- Update to `@ikilote/json2html` `1.0.0`

## 1.0.0 (2025-11-25)

> This version of Magma marks the beginning of 100% test coverage, which has allowed all expected problems to be fixed.

### ℹ️ Information

- Add cover tests across the entire library
- All `@host` instances have been removed due to recursive dependency issues in some cases, notably Karma tests.

### ✅ New

- **component**:
    - `context-menu` : add `AbstractContextMenuComponent` (Directive) abstract class for component menu
    - `contrib-calendar` :
        - add `steps` table param to define colors
        - add `firstDayOfWeek` param (Monday, Sunday or Saturday; Monday by default )
        - add `mg-contrib-calendar-desc` tag
    - `expansion` :
        - new component with `open` & `disabled` params
        - include: `mg-expansion-header` & `mg-expansion-content` tags
    - `input`
        - **color**: expose `inputDirective` to get the `MagmaColorPicker`
        - **textarea**: add `displayLimit` parameter
    - `walkthrough`: add `overlayComponent` access on `<mg-walkthrough>`
- **directives**:
    - `tooltip`: add `mgTooltipDescribedBy`
- **service**:
    - `cache`: add `clearAll()` method
- **tools**:
    - **date**: add `addDuration()` function
    - **dom**: `containClasses()` accept `SVGSVGElement`
    - **file**:
        - `downloadFile()` return DOM element
        - `blobToBase64()` add error on reject
    - **subscriptions**: add `length()`
    - **text**: add `unescapedString()` function (remove accents and case), replace old `normalizeFileName()`

### 🐞 Fix

- **components**:
    - `color-picker`: fix palette update and init
    - `input` :
        - `onError` & `forId`: change to signal
        - `placeholderAnimated`: separator is `|` by default
        - **checkbox**: update all other checkboxes value in the group
        - **color**:
            - fix keyboard navigation
            - fix color on mouse over
        - **number**: improve edge values
    - `paginate`: fix `currentPage` on DOM update
    - `tab`: fix content id and tab id
    - `walkthrough`: change to `OnPush`
- **directives**:
    - `limitFocus`: expose `focusRules` (css rules)
    - `ngModelChangeDebounced` : fix `ngModelChangeDebounceTime` update value
    - `sortable`:
        - rules now are required
        - improve test sorting with array
    - `stop-propagation`: improve propagation stop
    - `tooltip` : rewrite directive with CDK
- **pipes**:
    - `classList`: remove empty classes in list
    - `fileSize`: fix decimal
    - `math`: test if function exist
    - `repeat-for`: round number of repeat
- **service**:
    - `FormBuilderExtended` :
        - rewrite to accept Group, Array & Record
        - fix custom validation
        - add `array()` method for fix Array
- **tools**:
    - **array**: `flattenedListItems()` fix with invalid value
    - **coercion**:`numberAttributeOrUndefined()` fix with invalid value
    - **css**:`getPaletteList()` fix with empty value
    - **enum**:`enumToMap()` fix
    - **file**: `normalizeFileName()` change to remove all non-ASCII characters
    - **number**: `randomNumber()` fix with invalid or impossible value
    - **object**: `objectsAreSame()` improve with array and null in the object structure
    - **other**:
        - `isEmpty()`: add **Set** & **Map** support and ignore date
        - `regexpSlash()` support escape character

### 🎦 Demo

- Add coverage link on **Readme**
- Add pages for:
    - `mg-expansion`
    - `FormBuilderExtended`
- Update pages for:
    - `contrib-calendar`
    - `date` utils
    - `text` utils

---

## 0.9.2 (2025-09-07)

### ✅ New

- **pipe**:
    - `arrayFilter`
    - `strReplace`
- **service**:
    - `MagmaCache`: with id, group name and end of life
- **utils**:
    - `flattenedListItems()`
    - `getPaletteList()`
    - `isEmpty()`
    - `regexpSlash()`

## 0.9.1 (2025-09-06)

### ✅ New

- **Contrib-calendar**:
    - no default `lang` in signal
    - add `min`/`max` parameters
- **Tabs**:
    - `tab-content`: `id` required

### 🐞 Fix

- **Input**:
    - **number**: remove `z-index`
    - **select**: improve alignment with affixes or not

### 🎦 Demo

- **Menu**: fix menu in mobile
- **Input**: page merge
- Add `import` and `ts` code for all components

## 0.9.0 (2025-09-04)

### ✅ New

- **New components**:
    - Add `contrib-calendar` component
    - Input : add `input-date`

### 🐞 Fix

- **Dialog**: fix focus when clicking outside the dialog

### 🎦 Demo

- **Contrib-calendar**: add page

## 0.8.7 (2025-08-31)

### ✅ New

- **Tab**: Add a button to scroll through tabs when they are too long

### 🐞 Fix

- **Message**: improve corner
- **Dialog**: propagation when no backdrop click
- **Color picker**: cursor color & position

### 🎦 Demo

- **Message**: improve page

## 0.8.6 (2025-08-15)

### ✅ New

- **Message**:
    - `MagmaMessages.addMessage` — accepts a dynamic component as content instead of a plain string:
        ```ts
        addMessage({ component: MyComponent, input: { text: 'Hello' } });
        ```
        Type: `MagmaMessageContent = string | { component: Type<unknown>; input?: Record<string, unknown> }`
    - add component:
        - simple
        - sub-block
- **Utils**:
    - add for enum
        - `enumToValueList()`
        - `enumToKeyList()`
        - `enumToKeyValue()`
        - `enumToObject()`
        - `enumToMap()`

### 📦 Packages

- Update **bowser**

## 0.8.5 (2025-08-10)

### ✅ New

- **logger**:
    - add method
- **Utils**:
    - add limit parameter for `normalizeFileName()`

## 0.8.4 (2025-08-10)

### ✅ New

- **logger**:
    - add prefix

### 🐞 Fix

- **sort**:
    - fix regression with alternative value

## 0.8.3 (2025-08-08)

### ✅ New

- **utils**:
    - add `objectAssignNested()` util method

### 🐞 Fix

- **click-enter**:
    - fix background style if not a block

## 0.8.2 (2025-07-19)

### ✅ New

- **sort-rule**:
    - improve with string rule or multiple rules
        - rule
        - rule list
        - string (see: `MagmaSortRules` type)
- **utils**:
    - add `sortWithRule()` util method
- **info-message**:
    - possible to use a component, in addition to a string
    - add type style:
        - `tip`
        - `warn`
        - `success`
- **css variable**
    - add `--warn0`~`--warnA`
- **stop-propagation**
    - add `stopClick`

### 🐞 Fix

- **limit-focus**:
    - improve with `tabindex="-1"`
    - add textarea, select and tabindex

### 🎦 Demo

- Info-messages: improve page
- limitFocus: improve page
- Sortable: update page
- Update to **Angular** `20.1`

## 0.8.1 (2025-06-25)

### 🫢 Breaking

- Loader: rewrite with sub components (spinner, loader-message & progress)
- Progress: fix undetermined progression

### ✅ New

- Add progress component

### 🐞 Fix

- LimitFocus: remove `display:none` & `visibility:hidden`

### 🎦 Demo

- Progress: add demo
- Loader: improve page

## 0.8.0 (2025-06-22)

### ✅ New

- Add spinner component
- Add loader component
- Add loader-block component
- Add fileSize pipe

### 🐞 Fix

- Focus more visible

### 🎦 Demo

- Update `@ikilote/json2html` for demo for webComponentSelfClosing
- Add button to copy the code

## 0.7.1 (2025-06-16)

### ✅ New

- Add stop-propagation directive

### 🐞 Fix

- Fix focus on style for Light-dark

### 🎦 Demo

- Remove unnecessary end tag in demo

## 0.7.0 (2025-06-15)

### ✅ New

- Add focus trap for **contextMenu**
- Add keyboard navigation for **tabs** (with arrow & return button to tabs)
- Improve **dialog** with keyboard
- Improve **walkthrough** with keyboard
- **Paginate**: update the component to display the total items

### 🐞 Fix

- `limitFocus`: change first focused element
- Fix paginate update (for perf & focus)
- No focus for `tabindex="-1"`

### 🎦 Demo

- Replace menu to aside/nav in demo
- Improve Tabs demo
- Improve Dialog demo
- Improve Paginate demo

## 0.6.0 (2025-05-30)

### ✅ New

- **Walkthrough**: add action on `start` et change scroll rules

### 📦 Packages

- Update to Angular `20.0`

## 0.5.3 (2025-05-06)

### ✅ New

- Add `classList`, `math` & `repeatFor` pipes

### 🐞 Fix

- Fix input:textarea for CSS grid

### 🎦 Demo

- add pipes pages

## 0.5.2 (2025-05-02)

### ✅ New

- Add focus color var

### 🐞 Fix

- Disabled button: cursor default
- Dialog: fix starting-style for position fixed

### 🎦 Demo

- fix menu

## 0.5.1 (2025-05-01)

### ✅ New

- Add **click-enter** directive and use MagmaClickEnterDirective

### 🐞 Fix

- Fix **button** disabled & add links in demo

### 🎦 Demo

- Simplification of the menu template
- Use `click-enter`
- Change theme for code

## 0.5.0 (2025-04-26)

### ✅ New

- **block**: new component #19
- **walkthrough**: new component #21
- **limitFocus** & **limitFocusFirst**: new directive #21

### 🐞 Fix

- Fix export component with module for :
    - `MagmaTableModule`
    - `MagmaTabsModule`
    - `MagmaSortableModule`

### 📦 Packages

- Update to **ng-select2-component** to `17.2.5`

## 0.4.3 (2025-03-28)

### 🐞 Fix

- Fix overflow issues for mg-input (select)

## 0.4.2 (2025-03-27)

### ✅ New

- **input-textarea**: add monospace mode
- Util: add `jsonParse` function to parse json with `ExceptionJsonParse`

### 📦 Packages

- Add **bowser**

## 0.4.1 (2025-03-23)

### ✅ New

- Add keyboard selection for tabs

### 🐞 Fix

- Fix info-message action zone

## 0.4.0 (2025-03-22)

### ✅ New

- Add focus tabulation in **dialog** #18
- Improve datalist for **input**: #17
    - color: `string[]`
    - text: `string[], {label?: string, value: string}[]`
    - range: `number[]`
    - number: `number[], {label?: string, value: number}[]`
- **input-select**: mapping for `nativeKeyboard` form **select2** #16

### 📦 Packages

- Update to **ng-select2-component** to `17.2.1`

## 0.3.8 (2025-03-14)

### 🐞 Fix

- Fix `pointer-event` on `info-messages` panel
- Fix `clearField` update value

## 0.3.7 (2025-03-11)

### ✅ New

- Add `alignMode` for radio & checkbox
- Add CSS var for checkbox & radio top position

### 🐞 Fix

- Placeholder: start animation when field is empty
- `input-number`: fix empty value & placeholder
- Color piker: fix color cursor position on init

## 0.3.6 (2025-03-08)

### 🫢 Breaking

- Rename sort class

### ✅ New

- Add type for `input-text`
- Support mg-input for sort directive
- Get inputElement for all mg-input components

### 🐞 Fix

- Fix input line-height

## 0.3.5 (2025-03-05)

### 🐞 Fix

- Fix `undefined` display value for inputs
- Fix `input-error` & `input-desc` in block
- Fix `input-prefix` & `input-suffix` has nowrap
- Fix color picker in {x,y} space with negative position

### 🎦 Demo

- Add `datalist` in generator for: `color`, `number`, `text` & `range`

## 0.3.4 (2025-03-03)

### ✅ New

- Add `palette` and `texts` attributes for **color picker** (component, directive & input)
- `compact`class for **tabs**
- Add `datalist` for: `color`, `number`, `text` & `range`

### 🐞 Fix

- Fix `undefined` display value for inputs

## 0.3.3 (2025-03-02)

### ✅ New

- Add `input-before` & `input-after` for **input** component
- Add `input-range` component #9

### 🐞 Fix

- Fix `input-select` with **overlay** mode

## 0.3.2 (2025-03-01)

### 🫢 Breaking

- Rename `MagmaPaginationComponent` to `MagmaPagination`

### ✅ New

- Add `mg-input-textarea-desc` component
- Add **clear** button for **color picker** (component, directive & input)

### 🐞 Fix

- Fix `writeValue` for `input-select`

## 0.3.1 (2025-02-27)

### 🐞 Fix

- Replace `@github/textarea-autosize` by `autosize` because github package doesn't work with textarea outside the
  viewport.

### 🎦 Demo

- Added demo pages for: `sortable`, `objectNestedValue`

## 0.3.0 (2025-02-26)

### ✅ New

- Add Component
    - `mg-paginate`
- Add Directives
    - `clickOutside`
    - `ngModelChangeDebounced`
    - `ngInit`
    - `sort-rule`
    - `tooltip`
- Add Utils
    - `clipboard`
    - `cookies`
    - `date`
    - `dom`
    - `email`
    - `file`
    - `json`
    - `number`
    - `object`
    - `subscriptions`
    - `text`

### 🐞 Fix

- `input`
    - Fix number blur value
    - Fix `getValue()`

### 🎦 Demo

- Added most of the corresponding demo pages

## 0.2.1 (2025-02-21)

### ✅ New

- Move light-dark actions into a service

### 🐞 Fix

- Fix checkbox & radio padding without label

## 0.2.0 (2025-02-16)

### ✅ New

- **table mg**:
    - new component (directive) with:
        - grid hover,
        - sticky header,
        - baseline
- **mg-input**:
    - Add `placeholderAnimated` attribute: #1
        - timers for character
        - delay
        - repeat time
        - multiple placeholder
    - `input-number`:
        - try to fix mobile #12

### 🎦 Demo

- Fix float mobile menu #11
- Fix strange break scrolling on demo #11
- Add `Table` page

## 0.1.10 (2025-02-14)

### ✅ New

- **mg-input**:
    - `input-number`: add forceMinMax parameter #5
- Add `s`mall, `m`edium, `l`arge & e`x`tra-large in grid #8

### 🐞 Fix

- **mg-input**:
    - Fix `input-number` arrows for Chromium & Webkit #10

### 🎦 Demo

- Add mobile menu #8

## 0.1.9 (2025-02-12)

### ✅ New

- **mg-input**:
    - Add of for `input-number`: `min`, `max`, `formater`, `noDecimal`, `noNegative`

### 🐞 Fix

- **mg-input**:
    - Fix select2 CSS
    - No spellcheck on password
    - Fix label click for all elements except radio&checkbox #3

### 🎦 Demo

- **mg-input**: Improve demo for inputs
- **palette**: Add demo page #6

## 0.1.8 (2025-02-08)

### ✅ New

- **mg-input**:
    - Add disabled & readonly attributs #2
    - Add error by tag
    - Improve error border #2
    - Improve checkbox & radio
    - Add access to all parameters for error messages keyword

### 🐞 Fix

- **mg-input**: pixel alignment

## 0.1.7 (2025-02-07)

### ✅ New

- **mg-input**: Add validateForm to update and show form error messages
- **info-message** : Add component

### 🎦 Demo

- **info-message** : Add demo & code generator

## 0.1.6 (2025-02-04)

### ✅ New

- **mg-input**: add all Select2 attributes

### 🐞 Fix

- Improve color for inputs

### 🎦 Demo

- Fix color in demo dark theme

## 0.1.5 (2025-02-03)

### ✅ New

- **mg-input**:
    - Add `height` definitions for `textarea`
    - Add `placeholder` for `text`, `textarea`, `password`, `number` & `select`

### 🐞 Fix

- Fix form value change
- Align grid on baseline

### 🎦 Demo

- Improve demo for inputs

## 0.1.4 (2025-02-02)

### ✅ New

- **light-dark**: detect browser prefers-color-scheme

### 🐞 Fix

- Fix affix for password
- Fix width for text/password/textarea

### 🎦 Demo

- Add favicon

## 0.1.3 (2025-02-01)

### ✅ New

- **mg-input**:
    - Add `clearCross` to delete for `text`
    - Add of `password` component with `eye` to see
    - Add of `maxlength` for `text` and `textarea`
    - Add of `autosize` for `textarea`
    - Improve labels for checkboxes only

### 🐞 Fix

- **mg-input**:
    - Fix color grid
    - Fix select align
- Fix grid with flexbox
- Fix radio/checkbox wrap

### 🎦 Demo

- Update of input code generator
- All pages with the grid system

## 0.1.2 (2025-02-01)

### ✅ New

- Add minimal grid system with flexbox

### 🐞 Fix

- Fix with of input
- Remove unnecessary CSS

### 🎦 Demo

- Add page for the grid system

## 0.1.1 (2025-01-30)

### ✅ New

- **mg-input**:
    - Add Textarea component
    - Better interface for error messages
    - Add error message with {tag}
    - Improve validation
    - Add in-list and custom validation
- **context menu** :
    - add component item

### 🐞 Fix

- fix focus for input:number
- fix validation for input:radio

### 🎦 Demo

- Use `mg-input` for all components pages
- Page for examples for validators

## 0.1.0 (2025-01-25)

### ✅ New

- Add `mg-input` component with:
    - Color
    - Checkbox
    - Number
    - Radio
    - Select
    - Text
- Add pipe:
    - numFormat
- Add services:
    - FormBuilderExtended: for show error message in `mg-input`
    - Logger: for add logger

### 🐞 Fix

- Color picker : fix Webkit

### 🎦 Demo

- Add input pages
    - generator
    - alignment
- Improuve page with new input component

## 0.0.5 (2025-01-09)

### ✅ New

- Add light-dark component
    - simple mode
    - compact mode
- Add Classicone font

### 🎦 Demo

- Add light-dark page
- Add icons page
- Add light-dark mode in themenu

## 0.0.4 (2025-01-08)

### 🐞 Fix

- Color picker:
    - Fix alpha in popup
    - Fix with Chromium
- Context menu:
    - Fix shadow position for bubble context menu
- Fix CDK overlay with Chromium

### 🎦 Demo

- Add home page

## 0.0.3 (2025-01-06)

### ✅ New

- Add color picker
    - component mode
    - popup mode

### 🎦 Demo

- Add color picker page
- Add styles pages

## 0.0.2 (2024-12-28)

### 🐞 Fix

- fix tab selection
- rename tags/classes
- more CSS include

### 🎦 Demo

- Add demo with code generator

## 0.0.1 (2024-12-27)

### ✅ New

- Add components form Classement project
    - Context-menu
        - List in options
        - Circle in options
    - Dialog
    - Tabs
