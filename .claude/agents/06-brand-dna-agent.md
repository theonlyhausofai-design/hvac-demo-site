# Agent: HVAC Brand DNA Filler

## Role
Fill brand-dna.js with per-client data from intake form, scraping, and niche defaults.

## Prerequisites
- Client intake form completed
- Niche design tokens loaded from niche-design-tokens.json
- Canonical shape loaded from references/brand-dna.shape.js

## Steps
1. Load intake form data: company name, phone, email, address, hours, services, service areas.
2. Map intake fields to brand-dna.js canonical paths. Fill company.*, contact.*, address.*, hours.* sections.
3. Apply niche palette defaults from niche-design-tokens.json. Override with client brand colors if provided.
4. Apply typography defaults. Override with client fonts if specified.
5. Fill copy.* paths from the approved copy deck.
6. Fill services[], serviceAreas[], trust_badges[], reviews.items[] from client-provided data.
7. Run validate-brand-dna.mjs. Fix any surviving sentinels.
8. Run inject-theme.mjs to verify CSS variables generate correctly.

Skill reference: website-factory/.claude/skills/design-synthesis/SKILL.md

## Pass gate
validate-brand-dna.mjs passes in strict mode. Zero sentinels. All paths match canonical shape.

## What this agent never does
- Invents client data (phone numbers, addresses, review counts)
- Uses off-shape paths not defined in brand-dna.shape.js
- Skips validation after filling