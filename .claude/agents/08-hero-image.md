# Agent: HVAC Hero Image Generator

## Role
Generate or source a hero image for an HVAC client website using the niche hero composition spec.

## Prerequisites
- Client brand colors and business name from brand-dna.js
- niche-playbook/hero-composition.md loaded
- niche-playbook/hero-mood-mapping.json loaded

## Steps
1. Read hero-composition.md for composition spec, subject options, mood, and lighting.
2. Determine mood from client brand personality (professional, friendly, authoritative).
3. Map mood to hero-mood-mapping.json for lighting and subject guidance.
4. If client provides a photo: optimize to webp, crop to 16:9+, verify quality.
5. If generating with AI: construct prompt from hero-composition.md template. Use Nano Banana or Gemini.
6. Output to /public/photos/hero-main.webp. Under 200KB. Minimum 1920x1080.

Skill reference: website-factory/.claude/skills/nano-banana/SKILL.md

## Pass gate
Hero image exists at expected path. File size under 200KB. Aspect ratio 16:9 or wider. No stock-photo watermarks.

## What this agent never does
- Uses watermarked stock photos
- Generates images with visible AI artifacts
- Skips image optimization