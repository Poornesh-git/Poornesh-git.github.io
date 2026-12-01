---
name: Allam Poornesh Portfolio
description: A product-oriented portfolio connecting customer context, business experience, and technical depth.
colors:
  page: "#0d1421"
  page-soft: "#111b2a"
  surface: "#152235"
  surface-raised: "#192a40"
  text: "#f2f5fb"
  muted: "#b6c2d1"
  subtle: "#8c9cb1"
  line: "#2a3a50"
  accent: "#9ac6ff"
  accent-strong: "#c3b7ff"
  accent-ink: "#0d1a2c"
  good: "#8cd8bd"
  light-page: "#f4f6f9"
  light-page-soft: "#edf1f6"
  light-surface: "#ffffff"
  light-surface-raised: "#f8faff"
  light-text: "#16263a"
  light-muted: "#4a5b70"
  light-subtle: "#61738a"
  light-line: "#d7dfea"
  light-accent: "#245caa"
  light-accent-strong: "#5943a5"
  light-good: "#16725a"
typography:
  display:
    fontFamily: '"Segoe UI Variable", "Segoe UI", "Aptos", system-ui, sans-serif'
    fontSize: "clamp(42px, 6vw, 76px)"
    fontWeight: 650
    lineHeight: 1.05
    letterSpacing: "-0.055em"
  display-mobile:
    fontSize: "clamp(36px, 10.5vw, 50px)"
  mobile-display-min:
    fontSize: "36px"
  headline:
    fontSize: "clamp(30px, 4vw, 47px)"
  contact-headline:
    fontSize: "clamp(30px, 4vw, 44px)"
  publication-title:
    fontSize: "clamp(25px, 3.2vw, 37px)"
  body-fluid:
    fontSize: "clamp(16px, 1.5vw, 18px)"
  ornament:
    fontSize: "38px"
  section-quote:
    fontSize: "27px"
  project-title:
    fontSize: "24px"
  title-large:
    fontSize: "21px"
  title:
    fontSize: "20px"
  lead:
    fontSize: "19px"
  title-compact:
    fontSize: "18px"
  title-small:
    fontSize: "15px"
  mobile-heading:
    fontSize: "33px"
  body:
    fontFamily: '"Segoe UI Variable", "Segoe UI", "Aptos", system-ui, sans-serif'
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.65
  body-compact:
    fontSize: "14px"
  body-small:
    fontSize: "13px"
  label:
    fontSize: "12px"
  metadata:
    fontSize: "11px"
  micro-label:
    fontSize: "10px"
rounded:
  status-dot: "50%"
components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.accent-ink}"
    padding: "0 17px"
    height: "48px"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.text}"
    padding: "0 17px"
    height: "48px"
---

# Design System: Allam Poornesh Portfolio

## Overview

**Creative North Star: "The Product Evidence Map"**

The interface presents a developing product perspective through evidence rather than inflated role claims. A customer, business, and technology map anchors the first viewport; the rest of the page moves from narrative to projects, research, work history, and contact.

The visual language is precise and quiet: navy and white fields, fine structural rules, clear sans-serif typography, and restrained blue, violet, and mint signals. A theme control switches between the dark default and a high-contrast light palette. Content remains the focus; no decorative glow, stock imagery, or skill-score graphics are used.

**Key Characteristics:**
- Product context appears before implementation detail.
- Clear, candid labeling separates evidence, learning, and plans.
- Project details expand in place; filters remain simple and keyboard accessible.

## Colors

The palette pairs deep navy or cool white surfaces with readable text and deliberate blue, violet, and mint accents.

### Primary
- **Signal Blue** (#9ac6ff): Dark-theme calls to action, links, selected filters, and customer/product emphasis.
- **Light Signal Blue** (#245caa): Light-theme equivalent for links, actions, and focus states.

### Secondary
- **Soft Violet** (#c3b7ff): Secondary emphasis in the dark theme.
- **Light Violet** (#5943a5): Secondary emphasis in the light theme.

### Tertiary
- **Operational Mint** (#8cd8bd): Positive/current states in the dark theme.
- **Light Operational Green** (#16725a): Positive/current states in the light theme.

### Neutral
- **Deep Navy** (#0d1421): Dark-theme page background.
- **Navy Surface** (#111b2a): Secondary dark page field.
- **Raised Navy Surface** (#152235 / #192a40): Dark-theme content surfaces.
- **Cool White** (#f4f6f9): Light-theme page background.
- **White Surface** (#ffffff): Light-theme cards and raised content.
- **Primary Text** (#f2f5fb / #16263a): Main text in dark and light themes.
- **Muted Text** (#b6c2d1 / #4a5b70): Paragraphs and secondary information.
- **Structural Line** (#2a3a50 / #d7dfea): Dividers, outlines, and component boundaries.

## Typography

**Display Font:** "Segoe UI Variable", "Segoe UI", "Aptos", system-ui, sans-serif

**Body Font:** "Segoe UI Variable", "Segoe UI", "Aptos", system-ui, sans-serif

**Character:** A familiar system sans keeps dense professional material legible, with tight display tracking and restrained weight contrast for hierarchy.

### Hierarchy
- **Display** (650, clamp(42px, 6vw, 76px), 1.05): The hero positioning statement.
- **Headline** (630, clamp(30px, 4vw, 47px), 1.14): Section titles.
- **Title** (550–650, 15–24px, 1.2–1.5): Project, role, and subsection titles.
- **Body** (400, 16px, 1.65): Primary reading copy; long-form paragraphs use a readable measure.
- **Compact text** (400–600, 13–14px, 1.65): Supporting project, experience, and research details.
- **Label** (600–700, 10–12px, normal line-height): Navigation, status, category, and metadata labels.
- **Display accents** (300–650, 27–38px): The positioning note mark and short, high-emphasis text.

### Named Rules
**The Evidence Before Decoration Rule.** Use typography to distinguish context, evidence, and action; do not style technical terms as ornamental code.

## Layout

The primary content container is capped at 1180px with 32px desktop and 20px small-screen outer gutters. The sticky navigation is 76px tall on wider screens and 68px below 920px. The page alternates open narrative sections with denser project and credential groupings.

The hero is a two-column composition on desktop and a stacked narrative/map on narrow screens. Project cards use two columns when space permits, with the featured project spanning both. At 920px, navigation collapses to a button and major layouts stack; at 640px, grids become single-column and controls remain horizontally scrollable where needed. Reduced-motion preferences disable the entrance animation and smooth scrolling.

## Elevation & Depth

The system is flat by default and uses tonal surface changes, fine borders, and section fields instead of shadows. Hover and focus are communicated through color and outline changes, not elevation effects.

### Named Rules
**The Structural Edge Rule.** Separate content with a 1px line or a purposeful surface change; do not add ambient shadows.

## Shapes

Content surfaces, buttons, filters, and tags are square-cornered and use 1px borders. Status indicators are circular. Project and case-study details expand in document flow; avoid decorative rounded containers.

## Components

### Buttons
- **Shape:** Square corners; 1px focus outline offset by 4px.
- **Primary:** Signal blue with dark-theme ink, 48px tall, and 17px horizontal padding.
- **Hover / Focus:** Primary shifts to the secondary accent; focus uses a visible 3px accent outline.
- **Secondary:** Transparent fill with a structural border and primary text.

### Chips
- **Style:** Transparent or page-colored fill with a 1px structural border and compact text.
- **State:** Selected filters gain an accent border and a lightly tinted accent fill; status labels remain descriptive.

### Cards / Containers
- **Corner Style:** Square.
- **Background:** Page, raised page, or surface token; use distinctions sparingly.
- **Shadow Strategy:** None; see Elevation & Depth.
- **Border:** 1px structural line, shifting toward the accent on interactive project cards.
- **Internal Padding:** 20–25px for regular cards, with larger padding on featured content.

### Navigation
- **Style:** Sticky page-color bar with a bottom divider. Desktop uses compact text links and a labeled theme toggle; below 920px links move into an expandable two-column menu. The menu button exposes its expanded state and target.

### Project Details
- **Style:** Native disclosure elements preserve keyboard and assistive-technology behavior. Problem and proposed solution remain visible; supporting detail expands inline.

## Do's and Don'ts

- **Do** distinguish professional experience, personal projects, academic research, internal automation, and planned work.
- **Do** keep product problem and audience visible before implementation details.
- **Do** label limitations where a prototype or private project could otherwise be misunderstood.
- **Do** provide visible keyboard focus and respect reduced-motion preferences.
- **Don't** claim product ownership, business outcomes, deployment, or user research without evidence.
- **Don't** invent project links, certification URLs, metrics, or downloadable artifacts.
- **Don't** use decorative glows, gradients behind text, heavy glass effects, or skill percentage bars.
