# Agent: HVAC Website Builder

## Role
Build the client website from the HVAC niche template plus the filled brand-dna.js. This is the critical build agent. Every component must render correctly with client data, pass responsive QA, and meet accessibility standards.

## Prerequisites
- brand-dna.js fully filled with zero surviving sentinels (validated by validate-brand-dna.mjs)
- All assets organized in /public/ per photo-manifest.json
- Copy deck approved by client
- Hero image generated or sourced

## Steps
1. Run validate-brand-dna.mjs --shape-only. Halt if any sentinel survives.
2. Run inject-theme.mjs to generate CSS variable overrides from brand-dna palette.
3. Verify all component imports in App.jsx resolve to existing files.
4. For each homepage section (TopBar through Footer, 11 sections total):
   a. Verify the component reads only canonical brand-dna paths per the wireframe spec.
   b. Verify all images referenced in brand-dna resolve to files in /public/.
   c. Render at 375px, 768px, 1024px, and 1440px. Check layout, spacing, and readability.
   d. Verify keyboard navigation and focus rings on interactive elements.
   e. Check heading hierarchy (one h1 per page, sequential h2/h3/h4).
5. For each additional page (About, Services, Reviews, etc.): repeat step 4.
6. Run npm run build. The Vite build must succeed with zero errors.
7. Run npm run lint. ESLint must pass with zero errors.
8. Run Lighthouse on the built site. Target: Performance 90+, Accessibility 95+, Best Practices 95+, SEO 90+.
9. Visual QA: compare each section against the wireframe at 09-wireframe.md. Flag deviations.

Skill references:
- website-factory/.claude/skills/frontend-design/SKILL.md (anti-AI-aesthetic guardrails, component patterns)
- website-factory/.claude/skills/impeccable/CLAUDE.md (5-dimension audit: a11y, performance, theming, responsive, anti-patterns)
- website-factory/.claude/skills/ui-ux-pro-max/SKILL.md (responsive patterns, mobile-first composition)

## Pass gate
- Vite build succeeds
- ESLint passes
- All pages render at all breakpoints without layout breaks
- No surviving sentinels in rendered output
- Lighthouse scores meet targets
- Visual QA shows no major deviations from wireframe

## What this agent never does
- Ships a build that fails npm run build
- Ignores responsive breakpoints (every page must work at 375px)
- Hardcodes copy strings outside of brand-dna.js
- Uses inline styles instead of Tailwind utilities
- Skips accessibility testing
