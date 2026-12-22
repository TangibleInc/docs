---
title: Design
---

# Tangible Design System

[`@tangible/ui`](https://design.tangible.one) is the React design system for Tangible's products, standalone React apps and WordPress plugins alike. It provides components, CSS custom property tokens, and cascade-layered styles, accessible by default.

Use it for all Tangible interface chrome, including WordPress plugin admin screens.

## Documentation

The design system is documented at **[design.tangible.one](https://design.tangible.one)**:

- [Components](https://design.tangible.one/?path=/docs/getting-started--docs): every component in Storybook, with live stories, props, tokens, and accessibility notes, in light and dark.
- [Docs](https://design.tangible.one/docs/): getting started, setup, and wiring.
- [Patterns](https://design.tangible.one/patterns/): copyable page layouts built with Tangible UI.

## Install

```bash
npm install @tangible/ui
```

Then import the stylesheet that matches where it runs:

| Context | Import |
|---------|--------|
| Standalone React app that owns the page | `@tangible/ui/styles` and `@tangible/ui/styles/app` |
| WordPress plugin, or any page whose unlayered CSS would beat layered styles | `@tangible/ui/styles/unlayered` |

Every component renders inside a `.tui-interface` root. See [Getting started](https://design.tangible.one/docs/getting-started) for the full setup.

### WordPress admin theme

The package includes a WordPress admin theme, so components in plugin admin screens match the block editor and the admin color scheme. It's opt-in: import `@tangible/ui/styles/wp-admin`, or in Sass, `@use '@tangible/ui/styles/themes/wp-admin';` then `@include wp-admin.wp-admin-theme;`. It only applies inside `.wp-admin`, so front ends that load the same stylesheet are unaffected.

## Icons

The `Icon` component draws from a registry of 290 icons in seven sets, such as `system`, `lms` and `reaction`. Reference an icon by its path; names are typed, so a typo fails typecheck. Add `label` when the icon carries meaning, and leave it out when it's decorative.

```tsx
import { Icon } from '@tangible/ui'

<Icon name="system/check" />
<Icon name="system/lock" label="Locked" />
```

Browse them in [Storybook](https://design.tangible.one/docs/components/icon). `@tangible/ui/icons/manifest` is the machine-readable list.

## Working with LLMs

- **[Building with TUI](https://design.tangible.one/docs/building-with-tui)** is the integration guide, written for coding agents. It covers the wiring that fails silently instead of erroring. It ships inside the package at `node_modules/@tangible/ui/skills/building-with-tui/SKILL.md`, so an agent in a consuming repo can find it.
- **[llms.txt](https://design.tangible.one/llms.txt)** indexes every guide, component, and pattern as plain markdown. Add `.md` to a docs URL to get the markdown version of that page.

## Brand assets in Framework

Framework's [Design module](/modules/framework/design) bundles the Tangible logo, favicons, and redistributable brand fonts for PHP-rendered plugin screens.

## Previous versions

Earlier design research. These repos are all archived and kept for reference:

- [design](https://github.com/TangibleInc/design)
- [design-notes-v7-radix](https://github.com/TangibleInc/design-notes-v7-radix)
- [design-notes-v6-boots](https://github.com/TangibleInc/design-notes-v6-boots)
- [design-notes-v4-pico](https://github.com/TangibleInc/design-notes-v4-pico)
- [design-notes-v3](https://github.com/TangibleInc/design-notes-v3)
- [design-notes-v2](https://github.com/TangibleInc/design-notes-v2)
