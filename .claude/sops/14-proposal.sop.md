# SOP: HVAC Client Proposal

## Purpose
Generate a branded client proposal for an HVAC prospect using the proposal template plus agency-brand.json.

## Prerequisites
- agency-brand.json fully populated (run /setup-agency first)
- Prospect business name, URL, and contact info collected
- At least one specific observation about their current website

## Niche-specific pricing
- Setup fee: per agency-brand.json pricing section
- Monthly fee: per agency-brand.json pricing section
- One-time offer: per agency-brand.json pricing section
- Value stack: per agency-brand.json value_stack section

## ROI math for HVAC
Use from money-math research: If we get you 20 qualified leads a month at a 38% close rate, and just 3 of those are replacement jobs averaging ,000, that is ,000 in new revenue. The website pays for itself in the first week.

## PAGE_DATA
From niche-playbook/proposal-pages.json. Root: Home. Core: About, Contact, Reviews, FAQ. Pillar: Services (with service silos), Service Areas (with city silos), Financing, Blog.

## Output
A complete proposal HTML file at clients/{client-slug}/proposal.html with all agency branding, niche-specific copy, and prospect personalization. Zero surviving sentinels.