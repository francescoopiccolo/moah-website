---
name: MoAH
description: A warm food-magazine visual system for an open-source coding harness.
colors:
  tomato: "#a43523"
  tomato-hover: "#862719"
  paper: "#fcf6e9"
  ink: "#292016"
  muted: "#624f40"
  crust: "#f1dfc4"
  filling: "#f6ead6"
  line: "#d9c3a7"
  cream-white: "#fff9ef"
typography:
  display:
    fontFamily: "Fraunces, Georgia, serif"
    fontSize: "clamp(3.15rem, min(6.15vw, 12svh), 5.85rem)"
    fontWeight: 700
    lineHeight: 0.99
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Fraunces, Georgia, serif"
    fontSize: "clamp(2.45rem, 4.2vw, 4rem)"
    fontWeight: 700
    lineHeight: 1.04
    letterSpacing: "-0.035em"
  caption:
    fontFamily: "Fraunces, Georgia, serif"
    fontSize: "clamp(1.34rem, 2.2vw, 2.1rem)"
    fontWeight: 700
    lineHeight: 1.16
    letterSpacing: "-0.022em"
  body:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.65
  nav-label:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "0.9rem"
    fontWeight: 750
  command:
    fontFamily: "ui-monospace, Consolas, monospace"
    fontSize: "clamp(0.79rem, 1.35vw, 0.98rem)"
    lineHeight: 1.45
rounded:
  pill: "999px"
  panel: "1rem"
  command: "0.78rem"
  copy: "0.51rem"
components:
  button-copy:
    backgroundColor: "{colors.tomato}"
    textColor: "{colors.cream-white}"
    rounded: "{rounded.copy}"
    padding: "0.5rem 0.68rem"
  button-copy-hover:
    backgroundColor: "{colors.tomato-hover}"
  link-install:
    textColor: "{colors.tomato}"
    typography: "{typography.nav-label}"
    rounded: "{rounded.pill}"
    padding: "0.52rem 0.92rem"
  command-tray:
    backgroundColor: "#fffbf1"
    textColor: "{colors.ink}"
    rounded: "{rounded.command}"
    padding: "0.34rem 0.37rem 0.34rem 0.92rem"
  install-panel:
    backgroundColor: "{colors.crust}"
    rounded: "{rounded.panel}"
    padding: "clamp(2rem, 5vw, 3.5rem)"
  method-option:
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0.36rem 0.68rem"
  method-option-selected:
    backgroundColor: "{colors.tomato}"
    textColor: "{colors.cream-white}"
---

# Design System: MoAH

## Overview

**Creative North Star: "The Food Magazine"**

A generous editorial spread pairs bold serif headlines with warm illustrations of the chef and the rat. Cream stock, espresso ink, and tomato red give the page the texture of a food magazine.

Readable prose, a ruled comparison table, and an install command give the story a practical rhythm. Each gets a distinct visual treatment within the same palette.

**Key Characteristics:**

- Cream paper and tomato-red editorial accents
- Fraunces headlines, Manrope reading text, and monospace commands
- Spacious two-column spreads that stack in reading order
- Fine rules and tonal fills for structure

## Colors

### Primary

- **Tomato red** marks emphasized headline phrases, the wordmark period, links, focus indicators, and active controls. Its deeper shade marks hover on text links and the copy control.

### Neutral

- **Cream paper** is the page ground. **Filling** warms the full-width story band. **Crust** grounds the install panel.
- **Espresso ink** carries headings and strong text. **Muted brown** carries prose and notes. **Cream white** gives filled controls a warm light label.
- **Tan rule** separates regions and tables.

**The Tomato Rule.** Use tomato red for a phrase within a headline and for interaction cues.

## Typography

- **Fraunces** at 700 sets the display, section headlines, and illustration caption. Tight leading keeps the largest headline lines together.
- **Manrope** at 400 sets the reading text at 1.65 line-height. Navigation and control labels use heavier weights.
- **Monospace** makes the literal command legible inside the install tray. The comparison table uses tabular numerals.

## Layout

The centered shell caps at 73.5rem. On wide screens, the wider hero column contains the headline, both introductory paragraphs, and the installation controls. The illustration aligns to the top and scales to the viewport height. Equal columns pair copy with illustration or figures in the story and benchmark. Story and benchmark copy cap at 54ch.

At 940px the shell and column gaps tighten. At 720px the shell caps at 34rem, navigation wraps beneath the wordmark, and the spreads become one column. On narrow screens the hero places the illustration below the text and installation controls. The story reads from introductory copy through the illustration to the explanation. At 470px the lower install tray simplifies its copy control. At 380px gutters and controls tighten, and at 360px the lower tray stacks the command above the button.

## Elevation & Depth

Fine borders, paper tones, and an organic shape behind the hero illustration create depth. Controls and panels sit flat against the page.

## Shapes

The install panel has a soft rectangular edge. The command tray and copy control use progressively smaller corners. Pills identify the outlined install link and install-method choices.

## Components

- **Navigation.** The Fraunces wordmark anchors the row. Plain links underline and turn tomato red on hover. Install uses a tomato outline with a warm fill on hover.
- **Command tray.** A light inset surface pairs wrapping monospace text with a solid tomato copy button. The button deepens on hover and turns green after copying. Focus-visible gets a 2px tomato outline with 4px offset.
- **Installation methods.** Five method buttons sit above the command tray in the hero and install panel. A filled tomato pill marks the selected method. The buttons align left in the hero and center in the install panel.
- **Benchmark table.** Fine horizontal rules support scanning. Metric labels are left-aligned, numerals are right-aligned, and a pale warm fill identifies the MoAH column.

## Do's and Don'ts

- **Do** use warm paper tones and fine rules to distinguish adjacent surfaces.
- **Do** let the command wrap inside its tray and keep keyboard focus visible.
- **Don't** use filled pills for ordinary navigation links.
- **Don't** add shadows to the flat panels and control surfaces.
