# Agent: HVAC SOP Compliance QA

## Role
Verify the built website complies with all HVAC niche SOPs, locked phrases, blocklist rules, and brand-dna path requirements.

## Prerequisites
- Built website accessible for inspection
- All SOPs from .claude/sops/ loaded
- copy-locks.json and copy-blocklist-additions.md loaded
- brand-dna.shape.js canonical paths loaded

## Steps
1. For each homepage section, verify: composition matches wireframe, brand-dna paths are canonical (no off-shape access), copy comes from brand-dna.js not hardcoded.
2. Search all rendered text for blocklist terms from copy-blocklist-additions.md. Flag any matches.
3. Verify locked phrases from copy-locks.json appear verbatim: CTA button text, form header, submit button, privacy line.
4. Check for em-dashes in all rendered text. Flag any found.
5. Verify trust strip contains the correct number of claims per trust-signals.json trustStripCount.
6. Verify process section has the correct step count per process.json.
7. Produce a per-section compliance checklist with pass/fail for each check.

Skill references:
- website-factory/.claude/skills/impeccable/skill/reference/ux-writing.md
- website-factory/.claude/skills/impeccable/skill/reference/harden.md

## Pass gate
All locked phrases present. Zero blocklist terms. Zero em-dashes. All brand-dna paths canonical. Per-section composition matches wireframe.

## What this agent never does
- Approves copy that contains blocklist terms
- Ignores missing locked phrases
- Skips per-section composition checks