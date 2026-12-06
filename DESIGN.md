---
name: BetterPalo
description: White Portal, the visual system for BetterPalo's unofficial, cited service guides for Palo, Leyte.
colors:
  flag: "#0038a8"
  flag-dark: "#002b82"
  flag-deep: "#00226e"
  flag-bright: "#0096ff"
  sun: "#fcd116"
  sun-light: "#ffe066"
  ink: "#0a0a0a"
  ink-raised: "#161718"
  ink-alt: "#111214"
  ink-line: "#2a2b2e"
  paper: "#ffffff"
  wash: "#f4f7fc"
  mist: "#e8f1ff"
  line: "#d1d8e6"
  muted: "#5a5a58"
  stone: "#b4b4b0"
  sky-ink: "#dbe6ff"
typography:
  display:
    fontFamily: "Inter Tight, system-ui, -apple-system, Segoe UI, Roboto, Noto Sans, sans-serif"
    fontSize: "clamp(2.75rem, 6.2vw, 5.25rem)"
    fontWeight: 800
    lineHeight: 0.93
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Inter Tight, system-ui, sans-serif"
    fontSize: "clamp(2rem, 4.6vw, 3.75rem)"
    fontWeight: 800
    lineHeight: 0.98
    letterSpacing: "-0.035em"
  title:
    fontFamily: "Inter Tight, system-ui, sans-serif"
    fontSize: "1.35rem"
    fontWeight: 800
    lineHeight: 1.1
    letterSpacing: "-0.025em"
  number:
    fontFamily: "Inter Tight, system-ui, sans-serif"
    fontSize: "clamp(2.2rem, 3.4vw, 2.9rem)"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.04em"
    fontFeature: "tnum"
  body:
    fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, Noto Sans, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.55
  lede:
    fontFamily: "system-ui, sans-serif"
    fontSize: "clamp(1.05rem, 1.5vw, 1.3rem)"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: "0.12em"
rounded:
  none: "0px"
spacing:
  xs: "0.5rem"
  sm: "0.75rem"
  md: "1rem"
  lg: "1.5rem"
  xl: "2.5rem"
  gutter: "clamp(1rem, 5vw, 5.375rem)"
  section: "clamp(3.5rem, 7vw, 5.5rem)"
components:
  button-sun:
    backgroundColor: "{colors.sun}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "0 1.5rem"
    height: "3.25rem"
  button-sun-hover:
    backgroundColor: "{colors.sun-light}"
  button-flag:
    backgroundColor: "{colors.flag}"
    textColor: "{colors.paper}"
    rounded: "{rounded.none}"
    padding: "0 1.5rem"
    height: "3.25rem"
  button-flag-hover:
    backgroundColor: "{colors.flag-deep}"
  button-line:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "0 1.5rem"
    height: "3.25rem"
  button-line-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  button-compact:
    padding: "0 1rem"
    height: "2.5rem"
  chip:
    backgroundColor: "{colors.mist}"
    textColor: "{colors.flag-deep}"
    rounded: "{rounded.none}"
    padding: "0.4rem 0.75rem"
  chip-hover:
    backgroundColor: "{colors.flag}"
    textColor: "{colors.paper}"
  search-input:
    backgroundColor: "{colors.wash}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "0.9rem 1rem"
  search-submit:
    backgroundColor: "{colors.flag}"
    textColor: "{colors.paper}"
    width: "3.4rem"
  card:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "1.5rem"
  tile-featured:
    backgroundColor: "{colors.flag}"
    textColor: "{colors.paper}"
    padding: "1.4rem 1.5rem"
  icon-well:
    backgroundColor: "{colors.mist}"
    textColor: "{colors.flag}"
    size: "3.25rem"
  notice-bar:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.stone}"
    padding: "0.45rem 0"
  nav:
    backgroundColor: "{colors.flag-deep}"
    textColor: "{colors.paper}"
    height: "4.25rem"
  infobar:
    backgroundColor: "{colors.flag}"
    textColor: "{colors.sky-ink}"
  footer:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.stone}"
---

<!-- Generated map (impeccable design-compact); its format is the tool's. -->
<!-- markdownlint-disable MD025 MD032 -->

# Design System: BetterPalo

<!-- impeccable:design-map -->
Name: BetterPalo
Colors: primary: flag #0038a8; secondary: sun #fcd116; neutral: ink #0a0a0a; primary: flag-deep #00226e; primary: flag-dark #002b82; primary: flag-bright #0096ff; secondary: sun-light #ffe066 (+10 more in the sidecar)
Fonts: Inter Tight (display, headline, title, number); system-ui (body, lede, label)
Spacing: xs 0.5rem, sm 0.75rem, md 1rem, lg 1.5rem, xl 2.5rem, gutter clamp(1rem, 5vw, 5.375rem), section clamp(3.5rem, 7vw, 5.5rem)
Radius: none 0px
North Star: "The Posted Charter"
Rules:
- The One Sun Rule. At most one sun-yellow button per viewport.
- The Role-Not-Hex Rule. Components read theme roles (`bg-canvas`,
- The Ink-On-Bright Rule. Text on a `flag-bright` fill is ink, never white
- The Tracking Floor Rule. Display tracking never goes below -0.04em.
- The Two-Tone Rule. A headline's second half (`<span class="hi">`) takes the
- The Display-Only Font Rule. Inter Tight is for `h1` to `h3`, wordmarks,
- The Hover-Lifts Rule. A card you can click is flat at rest.
Elevation:
- Lift: 0 18px 40px -26px rgb(0 34 110 / 0.35)
- Paper: 0 30px 60px -30px rgb(0 0 0 / 0.5)
Don't:
- Don't round corners, use pill buttons, or add gradients to text.
- Don't put white text on `flag-bright`, or gray text on a blue panel (use
- Don't use more than one sun-yellow button in a viewport.
- Don't track display type tighter than -0.04em.
- Don't add photos, stock illustrations, office ratings, or badges.
- Don't add hard offset "brutalist" shadows, glass panels, or colored
- Don't reuse the hero's "Unofficial service guide · Palo, Leyte" line as a
- Don't load another font weight or family without a new ADR (see ADR 0013).
Do:
- Do cite the source under every figure (the stat card's `src` line, the
- Do end two-tone headlines with a period, and keep them short enough to
- Do use the theme roles and the `inv` class so a section works in light,
- Do use tabular numerals for counts, fees, page numbers, and census
- Do check every new pairing at or above 4.5:1 for body text (3:1 for
- Do keep the notice bar and the "Report a wrong detail" link on every
Map: src/assets/seal.png
Full: .impeccable/design-full.md (read a section when you need its detail)
Tracked copy: docs/design/DESIGN.md is the full system in git; edit it first, then refresh this map.
