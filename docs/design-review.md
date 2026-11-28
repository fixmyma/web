# FixMyMA: earlier design review

Historical review from 22 November 2026, following [Unslop by Damir Sokolovsky (@heydamir)](https://github.com/heydamir/unslop/blob/main/skills/unslop/SKILL.md), CC BY 4.0. The public skill and its `references/signs.md` and `references/tokens.md` were read. No images or videos were generated.

## Scope

Reviewed `src/App.tsx`, `src/App.css`, and `src/index.css` after the second implementation stage. Browser access was unavailable, so these findings came from markup, styles, and interaction code. Desktop and 390 px screenshots were not reviewed at that time.

## Findings

- Preview: lengthy routing guidance and source information placed the copy action too far down the page.
- Report text: a nested scroll area obscured parts of longer descriptions.
- Form: a long category label and example text used too much horizontal space.
- Validation: the 2,000-character limit was hidden, errors lacked a summary, and radio errors were associated only with the fieldset.
- Typography: headings and field labels needed clearer weight differences.
- No gradients, glows, emoji, badges, decorative cards, or unnecessary animation were found. The review recommended focused refinement.

## Design direction at the time

A practical tool for people reporting damage in Mannheim: readable outdoors, direct, and reliable. Navy text and lime marked the primary action and selected category. The report itself was the relevant visual content.

## Changes recorded

1. **Spacing:** reduced header, mobile content, and heading spacing while retaining 52 px primary targets and at least 48 px secondary targets.
2. **Color:** kept navy and lime, with semantic red for errors.
3. **Icons:** retained native radio indicators; no icons were needed for this refinement.
4. **Copy:** shortened the category to “Straße / Weg,” reduced example text, and made source details expandable. Unconfirmed maintenance responsibility remained visible.
5. **Typography:** reduced heading weight to 500. Inputs and primary content remained at least 1 rem; hints used 0.875 rem. The system font required no external request.
6. **Layout:** replaced the nested scrolling preview with wrapping text. Copying came before the external form link; editing remained available.
7. **Feedback:** added a character counter, an alert summary, and radio-level error associations. Clipboard failure focused and selected the report text for manual copying. Source dates came from contact data.
8. **Visuals:** kept the actual report central, without images, maps, illustrations, or hero sections.
9. **Motion:** retained a static layout with visible hover and keyboard focus.

## Verification recorded

Lint, the production build, and seven logic tests passed. The local preview served HTML and both production assets with HTTP 200. Calculated text contrasts met at least 4.5:1.

Visual review, real clipboard integration, the full browser flow, and a mobile keyboard remained unverified because browser access was unavailable. Later work and browser checks are documented in [the website design notes](website-design.md).
