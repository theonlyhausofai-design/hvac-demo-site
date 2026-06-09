# SOP: HVAC Website Uplift

## Purpose
Add optional enhancement features to the HVAC client website after the base build passes QA.

## Available uplifts (pick per client)
1. Animated review counter: scroll-triggered count-up for review count and rating. Uses framer-motion. Subtle, not flashy.
2. Section scroll reveals: fade-up on viewport entry for each homepage section. Already built into components via framer-motion.
3. Interactive service area map: embedded Google Maps or custom SVG map showing service coverage. Requires Google Maps API key.
4. Financing calculator widget: interactive slider showing monthly payment estimates. Drives traffic to financing page.
5. Before/after project slider: drag-to-compare slider for equipment installation photos.
6. Live chat widget: Tidio, Drift, or GHL chat widget integration.
7. AI voice agent widget: Jobs Booked System phone widget showing availability status.

## Rules
- Every uplift must honour prefers-reduced-motion
- Every uplift must be keyboard accessible
- No uplift should increase LCP beyond 2.5 seconds
- Client must approve each uplift before implementation