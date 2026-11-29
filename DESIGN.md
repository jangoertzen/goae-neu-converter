---
name: GOÄ → GOÄneu Umsatzvergleich
description: A lab report for practice revenue. White findings paper, petrol-blue header band, every billing code a measured value with a deviation bar and a flag.
colors:
  petrol: "#0b5c7a"
  petrol-deep: "#094a63"
  paper: "#ffffff"
  ink: "#12303b"
  muted-ink: "#4f6b77"
  hairline: "#d3e0e6"
  wash-blue: "#e6eff3"
  wash-pale: "#f3f8fa"
  loss-red: "#b3261e"
  gain-green: "#16704c"
  focus-amber: "#f0a500"
  band-subtitle: "#d5eaf2"
  zero-line: "#7c99a5"
  row-rule: "#e3edf1"
  error-wash: "#fdeceb"
  error-ink: "#8c1d18"
  error-edge: "#f1b9b5"
typography:
  title:
    fontFamily: "'Public Sans Variable', 'Public Sans', system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.01em"
  measure:
    fontFamily: "'Public Sans Variable', 'Public Sans', system-ui, sans-serif"
    fontSize: "1.625rem"
    fontWeight: 700
    lineHeight: 1.2
    fontFeature: "'tnum'"
  heading:
    fontFamily: "'Public Sans Variable', 'Public Sans', system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 700
    lineHeight: 1.5
  body:
    fontFamily: "'Public Sans Variable', 'Public Sans', system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.5
    fontFeature: "'tnum'"
  table:
    fontFamily: "'Public Sans Variable', 'Public Sans', system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.5
    fontFeature: "'tnum'"
  caption:
    fontFamily: "'Public Sans Variable', 'Public Sans', system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "'Public Sans Variable', 'Public Sans', system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 600
    lineHeight: 1.5
    letterSpacing: "0.06em"
  mono:
    fontFamily: "ui-monospace, Consolas, monospace"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 1.45
rounded:
  sm: "4px"
  md: "6px"
  pill: "10px"
spacing:
  xs: "6px"
  sm: "9px"
  md: "14px"
  lg: "24px"
  xl: "40px"
components:
  header-band:
    backgroundColor: "{colors.petrol}"
    textColor: "{colors.paper}"
    typography: "{typography.title}"
    padding: "18px 40px"
  file-button:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.petrol-deep}"
    rounded: "{rounded.md}"
    padding: "9px 18px"
  file-button-hover:
    backgroundColor: "{colors.wash-blue}"
  tab:
    backgroundColor: "{colors.wash-blue}"
    textColor: "{colors.muted-ink}"
    rounded: "{rounded.md}"
    padding: "9px 16px"
  tab-active:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.petrol}"
    rounded: "{rounded.md}"
    padding: "9px 16px"
  befund-cell:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.measure}"
    padding: "14px 18px"
  table-head:
    backgroundColor: "{colors.wash-blue}"
    textColor: "{colors.muted-ink}"
    typography: "{typography.label}"
    padding: "9px 12px"
  table-group-row:
    backgroundColor: "{colors.wash-pale}"
    textColor: "{colors.ink}"
    typography: "{typography.table}"
    padding: "9px 12px"
  button-primary:
    backgroundColor: "{colors.petrol}"
    textColor: "{colors.paper}"
    rounded: "{rounded.md}"
    padding: "8px 14px"
  button-primary-hover:
    backgroundColor: "{colors.petrol-deep}"
  button-secondary:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "8px 14px"
  button-secondary-hover:
    backgroundColor: "{colors.wash-pale}"
  input:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "7px 10px"
  tag:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.muted-ink}"
    rounded: "{rounded.pill}"
    padding: "1px 8px"
  tag-uncertain:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.loss-red}"
    rounded: "{rounded.pill}"
    padding: "1px 8px"
  alert:
    backgroundColor: "{colors.error-wash}"
    textColor: "{colors.error-ink}"
    rounded: "{rounded.md}"
    padding: "10px 14px"
---

# Design System: GOÄ → GOÄneu Umsatzvergleich

## Overview

**Creative North Star: "Der Laborbefund"**

The interface is a lab report, not a dashboard. White findings paper carries a header band in petrol blue, a strip of pale-blue tabs, and then a ruled sheet of measured values. Every billing code is a reading: old amount, new amount, a signed deviation, a bar drawn against a zero line, and a flag for how certain the mapping is. The owner reads it the way a doctor reads a blood panel, scanning for the flagged lines.

Density is calm and tabular. Figures use tabular numerals and sit right-aligned in columns. Structure comes from hairlines and tinted wash bands, never from shadows or cards. Colour is almost entirely blue-grey ink on white; red and green appear only as flags on a deviation (loss and gain), so the eye lands on them first.

The one large type moment is the Befund head: four measured values in one ruled row. Large KPI tiles and card dashboards are deliberately absent. A confirmed refusal from the direction contract: no card dashboard with big metric tiles.

**Key Characteristics:**
- White paper, petrol header band, pale-blue tab strip; one typeface (Public Sans) throughout.
- Tabular numerals on the whole page (set on body), so money columns align without per-cell rules.
- Hairline 1px borders and wash fills carry all structure; there are no shadows.
- Red and green are flags for loss and gain only, and always paired with an arrow glyph and a signed value (never colour alone).
- Deviation bars run left (loss) or right (gain) from a centred zero line.

## Colors

A cool, clinical palette: petrol blue as the single brand voice, blue-grey inks and washes for structure, and two darkened flag colours for loss and gain.

### Primary
- **Petrol Band** (#0b5c7a): header band, primary buttons, active tab label, table-head underline (2px). The only brand colour.
- **Deep Petrol** (#094a63): hover state for primary buttons, text on the white file button, tab hover.

### Secondary
- **Loss Red** (#b3261e): negative deviations (text, bar fill, arrow) and low-certainty tags. Darkened from the original sketch to reach WCAG AA contrast on white.
- **Gain Green** (#16704c): positive deviations (text, bar fill, arrow). Darkened from the sketch for the same reason.

### Tertiary
- **Focus Amber** (#f0a500): keyboard focus ring only (3px, 2px offset). Never used as decoration.

### Neutral
- **Findings Paper** (#ffffff): page and table background.
- **Lab Ink** (#12303b): body text and primary figures; a blue-black, not neutral black.
- **Muted Ink** (#4f6b77): labels, captions, sub-lines, table headings, notes.
- **Wash Blue** (#e6eff3): tab strip, table head, bar track, inline code.
- **Wash Pale** (#f3f8fa): group rows and secondary-button hover.
- **Hairline** (#d3e0e6): container and tab borders. **Row Rule** (#e3edf1): the lighter rule between table rows.
- **Zero Line** (#7c99a5): the 1px centre mark on every deviation bar.
- **Band Subtitle** (#d5eaf2): subtitle text on the petrol band.
- **Alert Wash / Ink / Edge** (#fdeceb / #8c1d18 / #f1b9b5): the error message strip only.

### Named Rules
**The Flag Rule.** Red and green mean a deviation from the old amount and nothing else. A flag colour always travels with a direction arrow and a signed number, so meaning survives without colour.

**The One Brand Voice Rule.** Petrol is the only chromatic colour besides the flags. New surfaces get petrol or wash blues, not a second accent.

## Typography

**Display Font:** Public Sans Variable (with Public Sans, system-ui, sans-serif), self-hosted
**Body Font:** Public Sans Variable (same family)
**Label/Mono Font:** the same sans for labels; ui-monospace (with Consolas) only inside the rules JSON editor

**Character:** One humane, plain grotesque used at a narrow range of sizes. Hierarchy comes from weight, case and size steps, not from a second family. Tabular numerals are on for the entire page.

### Hierarchy
- **Measure** (700, 1.625rem, 1.2): the four values in the Befund head. The largest text on the page.
- **Title** (700, 1.25rem, 1.2, -0.01em): the product name in the header band; also the empty-state heading.
- **Heading** (700, 1rem): section headings such as "Größte Abweichungen" (32px above, 10px below).
- **Body** (400, 0.9375rem / 15px, 1.5): running text and the page default.
- **Table** (400, 0.875rem, 1.5): cell text; notes and band subtitle share this size.
- **Caption** (400, 0.8125rem): sub-lines under codes, small print, field labels on controls, footer, group member rows.
- **Label** (600, 0.75rem): table column heads, and the small caps-style field names above Befund values (uppercase, 0.06em tracking, muted ink).

### Named Rules
**The Tabular Figures Rule.** Money and counts are always tabular numerals and right-aligned in their column. A number that does not align is a bug.

**The Muted Sub-line Rule.** Explanation (what a code means, why a rule fires) sits in muted ink at caption size under the figure it explains, and never competes with the figure.

## Layout

A single full-width column with a responsive gutter: `max(clamp(16px, 4vw, 40px), (100vw - 1280px) / 2)`, so content tops out at 1280px and centres on wide screens. Header band, tab strip, main and footer all share the gutter. Main padding is 24px top, 40px bottom.

Spacing is a small hand-set rhythm: 6, 9, 14, 18, 24, 40px. Table cells are 9px by 12px; Befund cells 14px by 18px; control groups gap 12 to 14px rows and 16 to 24px columns. Prose is capped (60 to 72ch).

The Befund head is a four-column grid inside one hairline border. Under 900px it becomes two columns, the header band stacks, and the deviation-bar column is hidden. Under 560px it is one column and the Ziffern table drops its Neu, Anz., Alt, Neu € and Sicherheit columns, moving the key facts into a muted second line under the code (the `mob` line). Tables scroll within their own container and keep sticky heads.

## Elevation & Depth

Flat. There are no shadows anywhere. Depth is conveyed by tonal bands (wash blue head and tab strip, wash pale group rows), 1px hairlines, and the active tab merging into the paper below (it overlaps the strip's bottom border by 1px). The 2px petrol rule under table heads is the only heavy line.

### Named Rules
**The Hairline Rule.** Separate with a 1px hairline or a wash fill. Never with a shadow, and never with a card.

## Shapes

Restrained and rectilinear. Containers, buttons, inputs, the file button and alerts share a 6px corner (tables and Befund head included). Tabs are rounded on the top corners only (6px 6px 0 0). Inline code uses 4px; tags are pill-shaped (10px). Deviation bars are square-ended 10px tracks with no radius, because they are measurements. Icons are small stroked SVG paths (arrows 14px, chevron 12px, round caps) in the current text colour.

## Components

### Header Band
Petrol band with the title and a one-line subtitle on the left and the primary action on the right. White "Datei wählen" button (6px corner, deep petrol bold text), pale-blue hover; the hidden file input fills the button so the whole surface is clickable. Focus shows the amber ring on the label.

### Tabs
Wash-blue strip with a hairline underline. Inactive tabs are muted ink with no border; hover turns deep petrol. The active tab is paper-white, hairline-bordered on three sides, petrol and bold, and sits 1px over the strip's border so it joins the page.

### Befund Head
One bordered grid of four cells separated by hairlines. Each cell stacks a small uppercase muted label, a 1.625rem bold value with a direction arrow (coloured by flag), and a muted caption. Deltas in the caption inherit the flag colour.

### Ziffern Table
The signature component. Sticky wash-blue head with a 2px petrol bottom rule; muted 12px semibold headings; sortable columns are buttons inside the head with an arrow showing direction (and `aria-sort`). Rows are separated by row-rule lines. Each row: bold code with a muted sub-line, new code, count, old and new amounts, a signed delta with arrow in flag colour, a deviation bar, and a certainty tag. Group rows (several old codes folding into one new code) get the wash-pale fill and a bold toggle with a chevron that rotates 90 degrees over 0.18s (disabled under reduced motion); expanded member rows are smaller, muted, and indented to 36px.

### Deviation Bar
A 10px wash-blue track with a 1px zero-line mark at 50%. A fill extends from the centre to the left in loss red, or to the right in gain green, scaled to the largest absolute deviation on screen (capped at half the track). Exposed as an image with an aria-label giving the signed amount.

### Tags
Pill outline in hairline with muted text (0.75rem). Low-certainty values (niedrig, ungemappt) switch to loss-red text and a rose edge. The tag states certainty, not outcome.

### Buttons
6px corner, 8px by 14px, 1px edge. Secondary: paper fill, ink text, wash-pale hover. Primary (one per form): petrol fill, white text, deep-petrol hover. Table toggles and sort buttons are borderless text buttons.

### Inputs
6px corner, paper fill, 1px edge, 7px by 10px padding; number inputs are 90px wide with the label stacked above in muted caption type. The rules editor is a full-width monospace textarea at 0.8125rem. Focus is the global amber ring.

### Alert
A single-line strip (error wash, error ink, rose edge, 6px corner) above the tab content, with `role="alert"`.

## Do's and Don'ts

### Do:
- **Do** express every comparison as value, signed delta with arrow, and (where there is room) a bar against a zero line.
- **Do** use tabular numerals and right-align all figures; format euros in German locale (e.g. 1.234,56 €) and use a true minus (−) for negatives.
- **Do** use hairlines (1px) and wash fills (#e6eff3, #f3f8fa) for structure.
- **Do** keep red and green for deviation flags only, and keep them at the darkened values (#b3261e, #16704c) so text passes AA on white.
- **Do** keep the amber focus ring (3px, 2px offset) on every interactive element.

### Don't:
- **Don't** build big KPI tiles or a card dashboard; summary values live in the single ruled Befund row.
- **Don't** add shadows, glows or gradients.
- **Don't** use red or green as decoration, or convey a flag with colour alone.
- **Don't** introduce a second brand colour or a second typeface.
