# SOP: HVAC Website Build

## Purpose
Build the client website from the HVAC niche template plus filled brand-dna.js.

## Prerequisites
- brand-dna.js fully filled (zero sentinels)
- All assets in /public/ per photo-manifest.json
- Copy deck approved by client

## Section composition order (homepage)
1. TopBar 2. Navbar 3. Hero 4. TrustStrip 5. Services 6. WhyChooseUs 7. Reviews 8. Process 9. ServiceAreas 10. Cta 11. Footer

## Per-section build checklist
For each section: verify brand-dna paths resolve, verify copy renders, verify images load, verify responsive at 375px/768px/1024px/1440px, verify accessible (keyboard nav, focus rings, heading hierarchy), verify no em-dashes in rendered output.

## Technical requirements
- Tailwind utilities reference CSS variables from index.css
- All animations honour prefers-reduced-motion
- Vite build must succeed (npm run build)
- ESLint must pass (npm run lint)
- Lighthouse performance: 90+ on mobile

## Quality gate
Run validate-brand-dna.mjs in strict mode. Then visual QA against wireframe at 09-wireframe.md.

## Skills referenced
- frontend-design/SKILL.md for anti-AI-aesthetic guardrails
- impeccable/CLAUDE.md for 5-dimension audit
- ui-ux-pro-max/SKILL.md for responsive patterns