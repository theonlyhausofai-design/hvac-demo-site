# HVAC SOP Compliance Checklist

## Per-section checks

### TopBar
- [ ] Reads hours.emergencyBadge, contact.phone, hours.display, copy.topBar.cta from brand-dna
- [ ] Emergency badge renders with correct text
- [ ] Phone number is click-to-call (tel: link)
- [ ] No hardcoded copy
- [ ] No em-dashes
- [ ] No blocklist terms

### Navbar
- [ ] Reads company.name, copy.buttonText, contact.phoneTelLink from brand-dna
- [ ] Logo links to home
- [ ] CTA button uses locked phrase from copy-locks.json
- [ ] Mobile hamburger menu functional
- [ ] Sticky on scroll
- [ ] No hardcoded copy

### Hero
- [ ] Reads copy.hero.*, copy.heroTrustChips, copy.formHeader, copy.formSubtext, copy.submitButton from brand-dna
- [ ] Eyebrow, headline, subheadline all render from brand-dna
- [ ] Trust chips render from heroTrustChips array
- [ ] Form has 3 fields (name, phone, service)
- [ ] Submit button uses locked phrase
- [ ] Privacy line uses locked phrase
- [ ] Click-to-call link works
- [ ] Split-screen layout on desktop, stacked on mobile

### TrustStrip
- [ ] Reads reviews.rating, reviews.googleCount, trust_badges, copy.trustClaims from brand-dna
- [ ] Correct number of trust claims per trust-signals.json trustStripCount
- [ ] Star rating displays correctly
- [ ] Badges render with alt text

### Services
- [ ] Reads copy.services.*, services[] from brand-dna
- [ ] All client services render as cards
- [ ] Each card has name, body, and link
- [ ] Grid layout: 2x3 desktop, single column mobile

### WhyChooseUs
- [ ] Reads copy.whyChoose.*, why_choose_us[] from brand-dna
- [ ] All differentiators render
- [ ] Cards are visually distinct

### Reviews
- [ ] Reads copy.reviews.*, reviews.rating, reviews.items[] from brand-dna
- [ ] Aggregate rating displays correctly
- [ ] Review cards show: stars, author, text, source
- [ ] Carousel or grid layout functional

### Process
- [ ] Reads copy.process.*, process_steps[] from brand-dna
- [ ] Correct step count per process.json (3 steps)
- [ ] Steps are numbered
- [ ] Badge element renders if present

### ServiceAreas
- [ ] Reads copy.serviceAreas.*, serviceAreas[] from brand-dna
- [ ] All cities render as links
- [ ] Grid layout: 3-4 columns desktop, 2 columns mobile

### Cta
- [ ] Reads copy.cta.*, contact.phone, copy.buttonText from brand-dna
- [ ] Dual CTA: schedule button + phone link
- [ ] Phone is click-to-call

### Footer
- [ ] Reads company.*, contact.*, hours.*, services[], copy.copyright, copy.footerCta from brand-dna
- [ ] 4-column grid on desktop, single column mobile
- [ ] Copyright line renders
- [ ] All links work

## Global checks
- [ ] Zero em-dashes in any rendered text
- [ ] Zero blocklist terms in any rendered text
- [ ] All locked phrases from copy-locks.json present where specified
- [ ] All brand-dna paths are canonical (match brand-dna.shape.js)
- [ ] No hardcoded copy strings in any component
