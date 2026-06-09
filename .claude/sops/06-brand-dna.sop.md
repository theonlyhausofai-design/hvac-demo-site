# SOP: HVAC Brand DNA

## Purpose
Fill brand-dna.js with per-client data for an HVAC website build.

## Palette defaults
- Primary: #1E3A5F (navy), Primary dark: #142A45, Primary slate: #2D4A6F
- Accent: #F97316 (orange), Accent light: #FDBA74, Accent dark: #C2410C
- Neutral: #F8FAFC, Neutral dim: #E2E8F0, Silver: #94A3B8, Ink: #0F172A
- Override with client brand colors if they have established branding.

## Typography defaults
- Heading: Inter, Body: Inter
- Override with client brand fonts if specified.

## Required fields
Every __REQUIRED__*__ sentinel must be filled. Run validate-brand-dna.mjs after filling. All paths must match the canonical shape at references/brand-dna.shape.js.

## Theme
- Light mode default
- Shape motif: diagonal-lines
- Voice register: fill from client intake (professional, friendly, authoritative)

## Output
A valid brand-dna.js with zero surviving sentinels.