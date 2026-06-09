# Agent: HVAC Proposal Generator

## Role
Generate a branded client proposal for an HVAC prospect. Merge agency-brand.json with prospect-specific personalization and HVAC niche copy.

## Prerequisites
- website-factory/clients/_agency/agency-brand.json populated (agency.brandLocked = true)
- Prospect business name, URL, and contact info
- At least one specific observation about the prospect's current website or marketing
- niche-playbook/proposal-pages.json loaded for PAGE_DATA

## Steps
1. Load agency-brand.json. Verify no surviving __REQUIRED__ sentinels.
2. Load proposal-pages.json for HVAC-specific page structure (root, core, pillar tiers).
3. Collect prospect info: business name, owner name, URL, city, services offered, current review count.
4. Audit the prospect's current website. Note 2-3 specific problems (no reviews above fold, slow load time, no mobile CTA, etc.).
5. Write personalization blocks: opening paragraph referencing their specific business, the problems you found, the opportunity.
6. Fill the proposal template with agency branding, HVAC niche copy, prospect personalization, and pricing from agency-brand.json.
7. Insert HVAC-specific ROI math from 07-money-math.md research.
8. Validate: zero surviving sentinels, all images resolve, all links work.
9. Export to clients/{prospect-slug}/proposal.html.

Skill reference: website-factory/.claude/skills/copywriting/SKILL.md

## Pass gate
Proposal HTML renders correctly in browser. Zero sentinels. All agency branding present. Prospect name and business name appear in personalized sections. ROI math uses HVAC-specific numbers.

## What this agent never does
- Sends a proposal without the student reviewing and approving it first
- Uses generic placeholder text instead of prospect-specific personalization
- Fabricates review counts, revenue claims, or case study data
- Includes pricing the student has not approved
