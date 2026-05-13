---
name: Xora
description: Modern UI/UX SaaS landing page
colors:
  electric-cyan: "#2EF2FF"
  laser-indigo: "#3C52D9"
  neon-lime: "#C8EA80"
  moonlit-lilac: "#EAEDFF"
  mist-lilac: "#C4CBF5"
  deep-space-navy: "#080D27"
  night-navy: "#0C1838"
  slate-nebula: "#334679"
  ion-blue: "#1959AD"
  midnight-indigo: "#263466"
  true-black: "#000000"
  ink-black: "#05091D"
typography:
  display:
    fontFamily: "Poppins, sans-serif"
    fontSize: "clamp(3.5rem, 8vw, 7rem)"
    fontWeight: 900
    lineHeight: 0.95
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Poppins, sans-serif"
    fontSize: "clamp(2.75rem, 6vw, 5rem)"
    fontWeight: 900
    lineHeight: 1
  title:
    fontFamily: "Poppins, sans-serif"
    fontSize: "clamp(1.75rem, 3.2vw, 2.75rem)"
    fontWeight: 600
    lineHeight: 1.15
  body:
    fontFamily: "Poppins, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: "28px"
    letterSpacing: "-0.03em"
  label:
    fontFamily: "Poppins, sans-serif"
    fontSize: "12px"
    fontWeight: 700
    lineHeight: "16px"
    letterSpacing: "0.3em"
rounded:
  sm: "14px"
  md: "20px"
  lg: "40px"
  full: "50%"
spacing:
  22: "88px"
  100: "100px"
  330: "330px"
  388: "388px"
  400: "400px"
  440: "440px"
  512: "512px"
  640: "640px"
  960: "960px"
  1230: "1230px"
---

# Design System: Xora

## 1. Overview

**Creative North Star: "Neon Night Lab"**

Xora feels like a calm, futuristic control room, neon energy contained inside dark, polished surfaces. The experience should be pleasant and confident, with a clear focus that avoids dumping too much information in one place. It balances spectacle with clarity so the download path stays obvious.

Key Characteristics:

- Dark, cinematic surfaces with electric edge highlights.
- Focused content blocks, no visual overload.
- Crisp typography with tight tracking and bold weights.
- Glowing accents used with intent, not everywhere.

## 2. Colors

The palette is night-first with bright neon accents and soft lilac neutrals for legibility.

### Primary

- **Electric Cyan** (#2EF2FF): Primary accent for key calls to action and small glow lines.
- **Laser Indigo** (#3C52D9): Core brand energy for gradients and focused emphasis.

### Secondary

- **Ion Blue** (#1959AD): Supporting highlight for overlays and depth layers.

### Tertiary

- **Neon Lime** (#C8EA80): Rare highlight for badges, nav state, and micro accents.

### Neutral

- **Deep Space Navy** (#080D27): Page background base.
- **Night Navy** (#0C1838): Section and container layering.
- **Slate Nebula** (#334679): Dividers and muted fills.
- **Midnight Indigo** (#263466): Secondary borders and quiet panels.
- **Moonlit Lilac** (#EAEDFF): High-contrast text on dark surfaces.
- **Mist Lilac** (#C4CBF5): Supporting text and quiet labels.

## 3. Typography

**Display Font:** Poppins (with sans-serif fallback)  
**Body Font:** Poppins (with sans-serif fallback)  
**Numeric Accent:** Inter for oversized numerals when needed

**Character:** Dense, futuristic, and clean, with strong weight contrast and tight tracking.

### Hierarchy

- **Display** (900, 84px, 1): Hero headlines and major section statements.
- **Headline** (900, 64px, 1): Section headers.
- **Title** (600, 40px, 52px): Card titles and feature headings.
- **Body** (400, 16px, 28px): Primary paragraph text, keep line length near 65–75ch.
- **Label** (700, 12px, 16px, 0.3em, uppercase): Nav, tags, and micro UI.

## 4. Elevation

This system uses ambient, glowy depth with soft outer shadows and subtle inset highlights to keep dark surfaces dimensional.

### Shadow Vocabulary

- **Glow 100** (`0px 4px 4px rgba(0, 0, 0, 0.25), 0px 16px 24px rgba(0, 0, 0, 0.25), inset 0px 3px 6px #1959AD`): Default lift for floating UI.
- **Glow 200** (`0px 4px 4px rgba(0, 0, 0, 0.25), 0px 16px 24px rgba(0, 0, 0, 0.25), inset 0px 4px 10px #3391FF`): Emphasized panels or selected states.
- **Glow 300** (`0px 4px 4px rgba(0, 0, 0, 0.25), 0px 16px 24px rgba(0, 0, 0, 0.25), inset 0px 3px 6px #1959AD`): Alternate lift for layered stacks.
- **Glow 400** (`inset 0px 2px 4px 0 rgba(255, 255, 255, 0.05)`): Quiet inset for controls.
- **Glow 500** (`0px 16px 24px rgba(0, 0, 0, 0.25), 0px -14px 48px rgba(40, 51, 111, 0.7)`): Hero accents and main CTAs.

## 5. Components

### Buttons

- **Shape:** Rounded 20px with a double-layer gradient shell.
- **Primary:** Outer shell gradient with inner panel gradient, uppercase label in Electric Cyan, minimum height 60px, horizontal padding 16px.
- **Hover / Focus:** Subtle glow lines and increased gradient visibility, no harsh outlines.

### Cards / Containers

- **Corner Style:** Rounded corners, typically 14–20px.
- **Background:** Dark navy surfaces with gradient overlays for emphasis.
- **Shadow Strategy:** Ambient glow for premium sections, flat for low-priority containers.
- **Internal Padding:** Generous spacing, avoid crowding.

### Inputs / Fields

- **Style:** Clean, dark surfaces with subtle borders or inset glows.
- **Focus:** Soft glow and slight border brightening to avoid sharp rings.

## 6. Do's and Don'ts

- **Do** keep content focused, avoid dense blocks that compete for attention.
- **Do** use neon accents sparingly to preserve their impact.
- **Do** keep typography bold and confident, with clear hierarchy.
- **Don't** stack too many gradients in one section.
- **Don't** present large, multi-column copy without visual breaks.
