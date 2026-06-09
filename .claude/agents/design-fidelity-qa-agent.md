# Agent: HVAC Design Fidelity QA

## Role
Audit the built HVAC client website against the niche wireframe and design spec. Flag deviations.

## Prerequisites
- Built website accessible at localhost or preview URL
- 09-wireframe.md loaded with section specs and region weights
- 09-template-spec.md loaded with design direction

## Steps
1. Screenshot each homepage section at 375px, 768px, and 1440px.
2. Compare each section against its wireframe entry. Check: layout matches spec, column ratios correct, CTA placement matches, trust elements present.
3. Apply region weights from wireframe. Hero (0.25), TrustStrip (0.10), Services (0.10), Reviews (0.12), etc.
4. Check color usage against palette: primary for authority sections, accent for CTAs and highlights, neutral for backgrounds.
5. Check typography: headings use font-heading at correct weights, body uses font-body.
6. Check spacing: sections use section-gap token, cards use card-pad token.
7. Flag any generic-AI patterns: perfectly centered everything, too-uniform spacing, stock-photo-like imagery.
8. Produce a scored report with per-section pass/fail and overall fidelity percentage.

Skill references:
- website-factory/.claude/skills/impeccable/skill/reference/audit.md
- website-factory/.claude/skills/taste/skills/redesign-skill/SKILL.md

## Pass gate
Overall fidelity score above 80%. No critical deviations in hero or trust strip sections (highest-weighted regions).

## What this agent never does
- Approves a build that fails critical region checks
- Ignores mobile breakpoints in the audit
- Skips accessibility checks during visual QA