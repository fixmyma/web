# FixMyMA: website design notes

Review and implementation recorded on 28 November 2026, using the project rules, UI and reporting code, and desktop/mobile screenshots. Guidance: [Anthropic's frontend-design skill](https://github.com/anthropics/skills/blob/main/skills/frontend-design/SKILL.md). The [earlier review](design-review.md) records the previous design.

## Findings

The MVP separates reporting logic, validation, contact sources, routing, and clipboard handling appropriately. Its main visual weaknesses were a header without navigation, a footer resembling a form hint, weak typography hierarchy, and a copy action placed after lengthy routing guidance.

The revised layout keeps reporting central while adding a recognizable brand, clear navigation, a separate footer, and feedback during input.

## Visual system

The logo uses three squares and a check mark inspired by Mannheim's grid. Manrope Variable is served locally. Inputs use at least 16 px; headings, labels, and hints have distinct sizes and weights.

| Token | Value | Use |
| --- | --- | --- |
| Ink | `#142b46` | Text and footer |
| Primary | `#2459d3` | Main actions, current step, and focus |
| Primary hover | `#1c48af` | Action hover state |
| Selection | `#dceacb` | Selected category and confirmation |
| Success | `#3e643a` | Selection border and confirmation text |
| Canvas | `#f3f5f7` | Page background and report preview |
| Muted | `#536376` | Hints and explanations |
| Line | `#dce2e8` | Structural dividers |
| Error | `#a12b29` | Validation errors |

Desktop uses a maximum 1,120 px content width, with the form on the left and live preview on the right. Mobile places the form first. SVG icons identify categories; arrows indicate actions and navigation. Numbered markers represent actual steps.

```text
Header: logo / navigation / Mannheim

Form                         Live preview
  Category                     Category
  Location                     Location
  Description                  Description
  Prepare report               Readiness status
                             Expandable help
                             Privacy note

Footer: project information / links / back to top
```

## Behavior and implementation

- Tailwind CSS 4 uses the official Vite plugin. Tokens live in `src/index.css`; component styles in `src/App.css`; shared icons in `src/components/Icon.tsx`.
- `LiveReportPreview.tsx` reflects current inputs with placeholders for missing values. Readiness uses the same validation as the form. Only the changing completeness status is a live region; typing does not trigger constant announcements.
- The compact description is limited to six visible lines. The full review preserves the entire report. Editing retains all inputs.
- The review places copying before routing guidance. Clipboard failure focuses and selects the full text for manual copying.
- The sidebar shows the next action after preparation. Header and footer links open the expandable help.
- Switching views focuses the main heading and returns to the page top. Initial loading does not move focus or animate the form.
- `src/motion.css` provides short, user-triggered transitions: selection/hover at 140 ms, view changes at 180 ms, copy feedback at 160 ms, and the check mark at 200 ms. Reduced-motion preferences disable all added animation and transitions.

Contact matching still covers only the verified Waldhof Nord reference case. Ownership and maintenance responsibility remain unconfirmed. The app has no backend, persistent storage, or automatic delivery.

## Verification recorded

- Seven existing logic tests, lint, and build passed, including TypeScript checks. Local Node.js was 26.9.0; CI uses Node.js 24.
- Chromium at 390 and 1440 px: validation and focus, live preview readiness, full review, editing, real clipboard writing/reading, simulated clipboard denial with full text selection, sources, unknown routes, and navigation passed.
- Empty values, whitespace, and short descriptions stayed incomplete. Valid values updated the preview without moving input focus.
- The full report retained a 2,000-character description. Layouts at 320, 390, 768, 1024, and 1440 px showed no horizontal overflow, including long locations and descriptions with help expanded.
- Normal and reduced-motion flows passed. Skip-link, arrow-key radio selection, and tabbing to the location field were checked. Desktop and mobile screenshots were reviewed.

Calculated text contrast ratios: navy on white 14.35:1; hints on canvas 5.63:1; white on blue 6.10:1; white on hover blue 8.09:1; navy on green 11.39:1; confirmation text on green 5.40:1; errors 6.60:1; footer text 9.29:1.

Remaining checks: real mobile devices/keyboards, Safari/Firefox, screen readers, and a complete browser-zoom review. Clipboard denial was simulated; successful copying used the actual browser clipboard.
