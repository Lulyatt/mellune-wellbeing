---
name: "Mellune Wellbeing — Design System"
description: "Warm, grounded, and approachable design system for Mellune Wellbeing, built on a warm ivory foundation with confident coral and leaf green accents, DM Sans typography, and soft organic shapes."
---

## Overview

Mellune Wellbeing is a holistic wellbeing web application designed to help people understand and improve their mental, physical, and daily wellbeing through simple check-ins, personal tracking, and gentle guidance.

The interface embodies a **warm, organic minimalism**: generous whitespace, soft rounded geometry, and an unhurried rhythm. It feels supportive and positive—never clinical, childish, overly motivational, or demanding. Flat-vector woodland animal characters sit directly on the warm ivory canvas as quiet companions rather than decorative focal points.

## Colors

The palette rests on a warm ivory foundation (`#F7F2E9`) paired with deep charcoal text (`#343D38`). Five cheerful, grounded accents exist across the product family, though any single screen uses **at most one dominant accent** and **one supporting accent** to preserve calm and clarity.

- **Warm Ivory (`#F7F2E9`):** The primary canvas background, creating a tactile, paper-like warmth.
- **Deep Charcoal (`#343D38`):** Primary ink for headings, body copy, and crisp vector linework.
- **Coral (`#E97870`):** Dominant accent for the initial dashboard—used for primary interactive invitations, warm highlights, and the woodland fox character.
- **Leaf Green (`#68A878`):** Supporting accent—used sparingly for grounding secondary details and natural balance.
- **Golden Yellow (`#E6B83F`), Sky Blue (`#58AFC0`), Lavender (`#9582C6`):** Reserved product-wide accents for secondary views and states; omitted from the initial dashboard to avoid visual noise.

```yaml
colors:
  warm-ivory: "#F7F2E9"
  deep-charcoal: "#343D38"
  coral: "#E97870"
  on-coral: "#410003"
  leaf-green: "#68A878"
  on-leaf-green: "#00210D"
  golden-yellow: "#E6B83F"
  sky-blue: "#58AFC0"
  lavender: "#9582C6"
  light:
    primary: "#9F3F3A"
    on-primary: "#FFFFFF"
    primary-container: "#FFDAD6"
    on-primary-container: "#410003"
    secondary: "#2B6A40"
    on-secondary: "#FFFFFF"
    secondary-container: "#AFF2BC"
    on-secondary-container: "#00210D"
    surface: "#F7F2E9"
    surface-container-low: "#FBF8F3"
    surface-container: "#EFE8DB"
    surface-container-high: "#E6DEC9"
    on-surface: "#343D38"
    on-surface-variant: "#57615B"
    outline: "#707973"
    outline-variant: "#D5CEC0"
```

## Typography

**DM Sans** is used exclusively throughout the interface for both headings and body copy. Clear typographic hierarchy relies on confident, well-proportioned sizes and restrained weights (`400`, `500`, `600`) rather than decorative typefaces or heavy weights.

```yaml
typography:
  display-lg:
    fontFamily: "DM Sans"
    fontSize: 48px
    fontWeight: 600
    lineHeight: 56px
    letterSpacing: -0.75px
  display-lg-mobile:
    fontFamily: "DM Sans"
    fontSize: 32px
    fontWeight: 600
    lineHeight: 40px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "DM Sans"
    fontSize: 32px
    fontWeight: 600
    lineHeight: 40px
    letterSpacing: -0.3px
  headline-md:
    fontFamily: "DM Sans"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 32px
    letterSpacing: -0.2px
  title-lg:
    fontFamily: "DM Sans"
    fontSize: 20px
    fontWeight: 500
    lineHeight: 28px
    letterSpacing: -0.1px
  title-md:
    fontFamily: "DM Sans"
    fontSize: 16px
    fontWeight: 500
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "DM Sans"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-md:
    fontFamily: "DM Sans"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0px
  label-lg:
    fontFamily: "DM Sans"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0.1px
  label-sm:
    fontFamily: "DM Sans"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.2px
```

## Layout & Spacing

Desktop layouts use a centered **Fixed-Max-Width Container** (`max-w-[1120px]`) with generous horizontal and vertical breathing room. A consistent `8px` spacing scale (with a `4px` micro-step) governs all padding, gaps, and section rhythm. Whitespace is treated as an active structural element—separating zones without resorting to heavy borders or nested boxes.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 48px
  section-lg: 64px
  page-margin: 32px
```

## Elevation & Depth

Mellune Wellbeing uses **tonal layering** and **low-contrast warm outlines** (`outline-variant`) rather than drop shadows, gradients, or glassmorphism. Surfaces step gently from the warm ivory canvas (`surface`) to subtle tactile containers (`surface-container-low` and `surface-container`). Interactive elements signal affordance through soft surface shifts, subtle border contrast, and clear typographic cues.

## Shapes

Soft, organic roundness defines every container, pill, and illustrated element. Corners are generous without feeling toy-like.

```yaml
rounded:
  sm: 8px
  DEFAULT: 16px
  md: 20px
  lg: 24px
  xl: 32px
  full: 9999px
```

## Motion & Micro-interaction

Motion is gentle, unhurried, and tactile. Hover and focus transitions respond smoothly without bouncy or gamified overshoot. Nothing loops or animates purely for decoration, and `prefers-reduced-motion` is always respected.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 280ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 180ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Warm, grounded, and reassuring. Never clinical, overly peppy, or demanding. Invitations feel optional and gentle ("How are you feeling today?") rather than task-oriented ("Complete your daily check-in").
- **Capitalisation:** Sentence case for headings and prompts; title case for concise navigation and shortcut labels (`My Goals`, `My Journal`, `My Calendar`, `My Progress`).
- **Restraint:** Avoid unnecessary explanatory subtitles, productivity metrics, or streak counters on the home view.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Avatar** → `@components/avatar.html` — `avatar-image`, `avatar-editable`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
