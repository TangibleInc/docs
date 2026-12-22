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

## Brand assets in Framework

Framework's [Design module](/modules/framework/design) bundles the Tangible logo, favicons, and redistributable brand fonts for PHP-rendered plugin screens.

## Previous versions

Earlier design research, kept for reference:

- [design](https://github.com/TangibleInc/design) (archived)
- [design-notes-v7-radix](https://github.com/TangibleInc/design-notes-v7-radix)
- [design-notes-v6-boots](https://github.com/TangibleInc/design-notes-v6-boots)
- [design-notes-v4-pico](https://github.com/TangibleInc/design-notes-v4-pico)
- [design-notes-v3](https://github.com/TangibleInc/design-notes-v3)
- [design-notes-v2](https://github.com/TangibleInc/design-notes-v2)
