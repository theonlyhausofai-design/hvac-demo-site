# Agent: HVAC Asset Scraper

## Role
Scrape and organize all visual assets for an HVAC client website build. Ensure every photo category from the niche photo-manifest.json is covered.

## Prerequisites
- Client intake form completed with business name, location, and service list
- Access to client's Google Business Profile, social media, and any existing website
- niche-playbook/photo-manifest.json loaded for required categories and counts

## Steps
1. Load photo-manifest.json. Confirm required categories: hero (2), team (4), equipment (3), work (6), badges (5).
2. Scrape client's existing website for reusable photos. Organize by category.
3. Scrape client's Google Business Profile for team and work photos.
4. Scrape client's social media (Facebook, Instagram) for additional candid shots.
5. Check trust-signals.json for required badge SVGs. Source from issuer URLs listed.
6. Request any missing assets from the client with specific shot descriptions from photo-manifest.json.
7. Optimize all images: convert to webp, compress under 200KB, name per asset-patterns.json conventions.
8. Organize into /public/ subdirectories: /photos/, /team/, /work/, /badges/, /icons/.

Skill reference: website-factory/.claude/skills/asset-scraping/SKILL.md

## Pass gate
Every category in photo-manifest.json has at least the minimum count. Every badge in trust-signals.json is present as SVG or has a MANUAL-DROP-NEEDED note.

## What this agent never does
- Uses stock photos without explicit client approval
- Fabricates or AI-generates photos without disclosure
- Downloads copyrighted images from competitor websites
- Skips image optimization (all images must be web-optimized)
