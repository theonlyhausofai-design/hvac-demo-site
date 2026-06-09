# HVAC Design Fidelity Checklist

## Region weights (from wireframe)

| Section | Weight | Priority |
|---|---|---|
| Hero | 0.25 | Critical |
| TrustStrip | 0.10 | High |
| Services | 0.10 | High |
| Reviews | 0.12 | High |
| WhyChooseUs | 0.08 | Medium |
| Process | 0.08 | Medium |
| ServiceAreas | 0.05 | Low |
| Cta | 0.07 | Medium |
| TopBar | 0.05 | Low |
| Navbar | 0.05 | Low |
| Footer | 0.05 | Low |

## Per-section fidelity checks

### Hero (weight: 0.25, CRITICAL)
- [ ] Split-screen layout: 60% content / 40% form on desktop
- [ ] Stacked on mobile: content first, form second
- [ ] Dark gradient background (primary-dark to primary)
- [ ] Orange accent on CTA buttons
- [ ] Trust chips visible below headline
- [ ] Form has white background with shadow
- [ ] Responsive at 375px, 768px, 1024px, 1440px

### TrustStrip (weight: 0.10)
- [ ] Horizontal bar layout on desktop
- [ ] Light background (neutral)
- [ ] Stars in accent color
- [ ] Badges properly sized
- [ ] 2x2 grid on mobile

### Services (weight: 0.10)
- [ ] 2x3 card grid on desktop
- [ ] Cards have border, padding, hover shadow
- [ ] Section label in accent color, uppercase
- [ ] Single column on mobile

### Reviews (weight: 0.12)
- [ ] Aggregate rating prominent
- [ ] Card grid (3 columns desktop)
- [ ] Stars in accent color
- [ ] Author and source visible

### Process (weight: 0.08)
- [ ] Dark background (primary)
- [ ] 3 step cards in row on desktop
- [ ] Number circles in accent color
- [ ] White text on dark background

## Color palette checks
- [ ] Primary (#1E3A5F) used for authority sections (navbar, process, CTA)
- [ ] Accent (#F97316) used for CTAs, badges, highlights
- [ ] Neutral (#F8FAFC) used for light section backgrounds
- [ ] Ink (#0F172A) used for body text
- [ ] No off-palette colors

## Typography checks
- [ ] Headings use font-heading (Inter) at weight 700-900
- [ ] Body uses font-body (Inter) at weight 400-500
- [ ] Font sizes follow modular scale from tailwind config
- [ ] Line heights appropriate for readability

## Spacing checks
- [ ] Sections use section-gap (4rem) or section-gap-lg (6rem) vertical padding
- [ ] Cards use card-pad (1.5rem) internal padding
- [ ] Consistent 8pt grid alignment

## Responsive checks
- [ ] 375px: single column, thumb-reachable CTAs, readable text
- [ ] 768px: 2-column where appropriate
- [ ] 1024px: full layout begins
- [ ] 1440px: max-w-7xl centered, no horizontal scroll
