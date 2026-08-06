# UI/UX & Frontend Anti-Slop Guidelines

1. Visual & Layout Rules:
   - AVOID generic purple/indigo AI gradients on dark backgrounds.
   - AVOID unnecessary glassmorphism (backdrop-blur) unless specifically requested.
   - Use strict typographic hierarchy: Max 2 font families (1 Display/Heading, 1 Body).
   - Prefer subtle, crisp borders (e.g., border-zinc-800) over heavy drop shadows.
   - Use high contrast, clean spacing (utilize 8pt grid system consistently).

2. Portfolio Content & Voice:
   - NO cheesy marketing buzzwords ("Passionate developer", "Transforming reality").
   - Focus on real technical impact, metrics, and clean project descriptions.
   - Showcase real architecture, tools, and code highlights instead of decorative icons.

3. Component Architecture:
   - Design mobile-first using clean semantic HTML tags (<main>, <section>, <article>).
   - Keep animations purposeful (smooth hover states, subtle transitions < 200ms).
   - Ensure color accessibility (contrast ratio > 4.5:1).