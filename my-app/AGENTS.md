<# AGENTS.md — GUFA Design System

## 1. Design Philosophy

GUFA follows **Sanatan Neo-Modernism**, a distinctive visual identity combining ancient Indian spirituality with modern experimental graphic design.

The primary design influences are:

- **Bauhaus:** Geometric compositions, bold typography, functional layouts, and deliberate use of color.
- **Japanese Postmodernism:** Experimental typography, asymmetric compositions, unconventional proportions, and strong visual hierarchy.
- **Indian Sanatan Art:** Sacred geometry, lotus motifs, temple architecture, jali patterns, dhwajas, and traditional Indian symbolism.
- **Retro-Futurism:** Celestial landscapes, atmospheric gradients, and vintage astronomical illustrations.
- **Superrealism:** Realistic natural details combined with abstract geometric compositions.
- **Analog Print Aesthetics:** Dry ink, risograph textures, screen printing, visible grain, and aged paper.
- **Himalayan Expedition Aesthetics:** Monumental mountain silhouettes, rugged landscapes, and vintage expedition posters.

GUFA must feel ancient yet contemporary, spiritual yet powerful, experimental yet functional.

It must never resemble a generic meditation application, corporate dashboard, or standard SaaS template.

## 2. Theme System

GUFA supports three distinct themes. Every new component must support all three.

### Himalayan Modernism — `dark`

Inspired by Himalayan expeditions, ancient ascetic traditions, and vintage Indian posters.

- Warm charcoal and near-black backgrounds.
- Vermilion, burnt orange, and kesari accents.
- Warm ivory typography.
- Angular mountain formations.
- Bauhaus-inspired geometric artwork.
- Earthy, volcanic underground gradients.
- Strong contrast and restrained warmth.

The atmosphere should feel rugged, disciplined, monumental, and grounded.

### Indigo Astral — `astral`

Inspired by celestial retro-futurism, sacred lotus geometry, and cosmic spirituality.

- Deep indigo and midnight-purple backgrounds.
- Violet, magenta, peach, and warm orange gradients.
- Cream typography.
- Large sacred lotus outlines.
- Highly textured, grainy atmospheric backgrounds.
- Yellow-to-orange-to-deep-red solar gradients.
- Grain applied directly inside the sun.
- Deep indigo and violet underground gradients.

The atmosphere should feel mystical, celestial, immersive, and atmospheric.

Avoid generic neon cyberpunk aesthetics. Colors should resemble vintage printed astronomical artwork rather than digital neon lighting.

### Ritual Archive — `light`

Inspired by ancient Indian manuscripts, temple architecture, and archival printed material.

- Sandstone, parchment, and aged ivory backgrounds.
- Terracotta, oxblood, and deep earthy reds.
- Muted saffron and antique gold accents.
- Traditional cusped temple arches.
- Symmetrical, centered jali patterns.
- Warm paper grain and subtle printing imperfections.

The atmosphere should feel historical, sacred, architectural, and archival.

Avoid pure white backgrounds and generic modern light-mode aesthetics.

## 3. Theme Implementation Rules

- Use the existing `next-themes` theme system.
- Preserve the existing `dark`, `astral`, and `light` theme identifiers.
- Inspect `globals.css` before introducing new styles.
- Reuse existing semantic CSS variables and design tokens.
- Respect existing theme-specific selectors and `data-hero-theme` attributes where applicable.
- Never introduce a competing theme provider or duplicate theme system.
- Never hardcode a single theme's colors into shared components.
- Use component-local CSS variables when a component requires its own artistic palette.
- Keep component-specific styling isolated using CSS modules when appropriate.
- Do not modify global theme tokens merely to fix an individual component.
- Test every visual change across all three themes.

Existing source code is the authoritative reference for exact color values, token names, and theme selectors.

## 4. Typography

GUFA uses typography as a primary visual design element.

### Font Families

- **Anton:** Display typography, major headings, practice names, and prominent calls to action.
- **Bricolage Grotesque:** General interface typography, navigation, labels, and supporting information.
- **Lora:** Long-form reading and scripture content.
- **Noto Serif Devanagari:** Hindi, Sanskrit, and Devanagari scripture content.

### Typography Rules

- Use existing font variables and utility classes.
- Prefer bold, condensed, uppercase display headings.
- Use oversized typography where it contributes to the composition.
- Maintain a strong contrast between display typography and supporting text.
- Use tight tracking and controlled line heights for large headings.
- Avoid unnecessary font families.
- Avoid generic thin-weight headings.
- Use responsive typography through `clamp()` and container query units where appropriate.
- Prevent text overflow without unnecessarily reducing display typography.

Typography should feel like editorial poster design rather than ordinary application headings.

## 5. Grain and Analog Texture

Grain is a fundamental part of GUFA's visual identity, not an optional decorative effect.

Preferred techniques include:

- Grainy gradients.
- SVG fractal noise.
- Monochromatic noise overlays.
- Dry-ink textures.
- Risograph-inspired printing.
- Subtle pigment irregularities.
- Aged paper and screen-printed textures.

### Implementation Rules

- Reuse the existing `hero-sky` background system and grain utilities.
- Prefer SVG `feTurbulence` or existing reusable noise textures.
- Use `overlay` or `soft-light` blending where appropriate.
- Keep noise primarily monochromatic to preserve the underlying palette.
- Control grain intensity independently from gradient colors.
- Grain must not interfere with text readability.
- Grain overlays must not intercept pointer events.
- Avoid introducing expensive animated noise filters.
- Keep decorative textures static unless animation is explicitly requested.

Astral should generally have the most pronounced atmospheric grain.

For Astral's sun, preserve its independent grain treatment and strong yellow-to-red gradient. Grain must remain clipped inside the solar disc.

Do not replace textured gradients with flat generic backgrounds.

## 6. Layout and Spacing

GUFA is a mobile-first application.

- Preserve the existing centered, constrained application shell.
- Use consistent horizontal page padding, generally `px-3`.
- Respect existing safe-area handling.
- Preserve bottom-navigation clearance.
- Avoid accidental horizontal overflow.
- Prefer responsive container-based sizing over arbitrary desktop breakpoints.
- Maintain consistent spacing between sections.
- Do not introduce unnecessary nested containers.
- Keep major headings aligned with the page's content edges.
- Avoid excessive whitespace that weakens the composition.
- Do not add padding to both a parent and its children without checking the resulting alignment.

Desktop layouts should retain the intentional mobile application composition unless explicitly redesigned.

## 7. Cards and Surfaces

Cards should resemble printed posters, archival objects, or restrained translucent surfaces.

### Preferred Characteristics

- Sharp or minimally rounded corners.
- Strong typography.
- Theme-aware gradients.
- Subtle grain.
- Restrained glass effects.
- Deliberate geometric artwork.
- Clear visual hierarchy.
- Minimal borders.

### Avoid

- Excessively rounded cards.
- Pill-shaped containers everywhere.
- Heavy outlines.
- Large drop shadows.
- Generic dashboard widgets.
- Excessive glassmorphism.
- Nested cards.
- Unnecessary decorative badges.
- Wrapping every section inside a card.

Not every component needs a background or border.

Secondary lists should generally sit directly on the page background, without individual cards, row borders, or hover backgrounds.

Use typography, spacing, and alignment to establish hierarchy before introducing containers.

## 8. Homepage Visual Identity

The homepage is GUFA's primary artistic experience.

Its established composition includes:

- The monumental TAPASYA wordmark.
- Layered Himalayan mountain ranges.
- A score-controlled rising sun.
- Theme-specific sacred geometry.
- Atmospheric grainy gradients.
- A Tapasya score card.
- Daily rhythm information.
- Sadhana activity calendar.

### TAPASYA Wordmark

Preserve the custom warped wordmark.

- Flat upper edge.
- Curved, arched lower baseline.
- Monumental condensed typography.
- Theme-aware foreground color.
- Strong integration with the landscape.

Do not replace it with ordinary heading text or remove its distinctive proportions.

### Mountains

- Preserve the layered Himalayan composition.
- Use irregular, believable mountain silhouettes.
- Retain angular snowfields and geological details.
- Avoid generic symmetrical triangle mountains.
- Preserve theme-specific mountain colors.
- Maintain visual depth through multiple foreground and background ridges.

### Sun

- Preserve its score-dependent vertical position.
- Keep the sun integrated into the mountain landscape.
- Astral uses a dramatic yellow, orange, and deep-red gradient.
- Preserve independent grain within the Astral sun.
- Other themes may use simpler solar treatments.

### Sacred Geometry

- Himalayan: Bauhaus-inspired geometric construction.
- Astral: Large, centered sacred lotus geometry.
- Archive: Centered traditional temple arches and jali patterns.

Sacred geometry should complement the landscape rather than compete with the wordmark.

## 9. Homepage Descent Experience

The homepage should feel like a journey from the Himalayan summit into a GUFA, or underground spiritual sanctuary.

The landscape is not intended to remain a permanently fixed wallpaper.

As the user scrolls:

1. The TAPASYA wordmark moves upward.
2. The mountains, sun, and sacred geometry retreat.
3. The scenery may move faster than the foreground content through restrained scroll-linked parallax.
4. The nearest mountain ridge transitions seamlessly into an underground gradient.
5. The lower homepage becomes an immersive, darker sanctuary.

### Descent Rules

- The underground gradient must begin with the exact color of the nearest mountain ridge.
- Avoid visible seams between the mountain artwork and underground background.
- Extend the underground background through the full remaining content height.
- Preserve the initial hero composition.
- The mountains should retreat sufficiently before the user reaches the lower calendar content.
- Avoid abrupt background color changes.
- Keep scrolling responsive and natural.
- Do not introduce scroll hijacking.
- Preserve reduced-motion accessibility.

Optional underground artwork may include faint geological strata, topographic contours, engraved sacred geometry, and subtle atmospheric glows.

Avoid literal cartoon caves, excessive stalactites, or distracting realistic cave photographs.

## 10. Animation Philosophy

Animations should feel intentional, physical, and purposeful.

GUFA favors controlled motion inspired by mechanical objects, printed compositions, and architectural movement.

### Homepage Entrance

Preserve the coordinated entrance sequence:

1. Mountain layers rise.
2. The sun emerges.
3. Sacred geometry fades into view.
4. The TAPASYA wordmark falls into place with a restrained recoil.

The entrance should play once during the intended application session or initial page load.

It must not repeatedly replay when:

- Scrolling out of and back into view.
- Returning from another application route.
- Switching themes.
- Updating unrelated application state.

### General Animation Rules

- Prefer Framer Motion for meaningful coordinated animations.
- Use CSS transitions for simple hover and press feedback.
- Respect `prefers-reduced-motion`.
- Avoid unnecessary `whileInView` animations.
- Avoid randomized entrance delays.
- Avoid excessive spring bouncing.
- Avoid 3D flipping effects.
- Avoid animating every component simply because Framer Motion is available.
- Avoid unintended shared-layout animations during route navigation.
- Use `layoutId` only when a deliberate shared-element transition is required.
- Verify component remounting and animation inheritance when debugging repeated animations.

Buttons and navigation elements must not unexpectedly fly into the viewport when returning to a page.

Animations must never compromise usability or delay access to content.

## 11. Sadhana Page

The Sadhana page follows an editorial spiritual-poster aesthetic.

### Primary Practices

- Two prominent contrasting practice posters.
- Theme-aware paper and ink palettes.
- Oversized condensed practice titles.
- Animated geometric triangles and arches.
- Subtle grainy gradients.
- Sharp-edged compositions.
- Clear arrow-based navigation.

Preserve the contrasting identities of the two primary practices across all three themes.

### Secondary Practices

Secondary Sadhanas must remain a simple editorial list.

- No enclosing glass card.
- No individual row cards.
- No row borders.
- No background fills.
- No unnecessary separators.
- Text directly on the page background.
- Minimal arrow movement where appropriate.

The primary practice posters should remain the visual focus.

## 12. Puranas Page

The Puranas page follows a vintage scripture-library aesthetic.

Book covers should resemble archival printed volumes rather than ordinary navigation cards.

- Oversized volume numbers.
- Strong condensed typography.
- Subtle book-spine details.
- Alternating theme-aware paper and ink palettes.
- Grainy printed surfaces.
- Restrained geometric engravings.
- Clear search and pagination controls.

Do not introduce 3D book flipping, randomized entrance animations, or unnecessary motion when changing pages or searching.

Books should appear immediately when available.

## 13. Navigation and Controls

- Use Lucide React icons consistently.
- Prefer recognizable, minimal iconography.
- Maintain the existing navigation structure.
- Keep the theme switcher icon-only.
- Preserve accessible labels for icon-only controls.
- Use restrained hover and press feedback.
- Avoid unnecessary button backgrounds.
- Avoid generic pill-shaped controls.
- Maintain clear active and selected states.
- Preserve keyboard navigation and visible focus indicators.

The theme selector should remain compact and visually unobtrusive.

## 14. Brand Identity and App Icon

GUFA's approved app icon follows the Sanatan Neo-Modernist analog expedition aesthetic.

The established composition consists of:

- Deep charcoal background.
- Warm cream dry-ink typography.
- Oversized G and A.
- Smaller U and F integrated between them.
- A realistic engraved Himalayan summit above the central letters.
- A small kesari dhwaja on the summit.
- Authentic analog printing texture.

The kesari flag is the primary chromatic accent.

Preserve the approved wordmark and icon composition. Do not replace it with a generic mountain icon, lotus icon, meditation symbol, or unrelated monogram.

New brand artwork should remain consistent with this visual language.

## 15. Accessibility and Performance

Visual experimentation must not compromise functionality.

- Maintain readable foreground and background contrast.
- Preserve semantic HTML.
- Maintain accessible names for interactive elements.
- Respect reduced-motion preferences.
- Preserve keyboard accessibility.
- Keep touch targets comfortably sized.
- Mark purely decorative SVG artwork appropriately.
- Prevent decorative layers from blocking interactions.
- Avoid excessive GPU-heavy effects.
- Prefer static textures over continuously animated filters.
- Avoid unnecessary scroll listeners and React rerenders.
- Test layouts at narrow mobile viewport sizes.

## 16. Mandatory Workflow for AI Agents

Before making any styling or visual changes:

1. Inspect the existing component and its surrounding layout.
2. Inspect relevant global CSS variables and theme definitions.
3. Identify existing reusable styling utilities.
4. Understand the component's current visual hierarchy.
5. Preserve the established GUFA design language.
6. Make the smallest coherent change necessary.
7. Verify compatibility with all three themes.
8. Check mobile layout, accessibility, and animation behavior.

When modifying existing components:

- Preserve existing functionality, API integrations, state management, and navigation unless explicitly requested otherwise.
- Do not redesign unrelated components.
- Do not overwrite established visual decisions with generic design conventions.
- Do not introduce unnecessary dependencies.
- Do not duplicate existing design tokens.
- Do not silently remove existing accessibility features.
- Do not claim visual or runtime testing was performed unless it actually was.

If an implementation conflicts with the existing design system, adapt the implementation to GUFA rather than adapting GUFA to the implementation.

If uncertain about a major artistic decision, present the proposed direction before implementing it.

## 17. Design Anti-Patterns

The following should generally be avoided:

- Generic SaaS aesthetics.
- Default component-library appearances.
- Excessive rounded rectangles.
- Purple neon cyberpunk styling.
- Pure white sterile backgrounds.
- Generic meditation illustrations.
- Cartoon Himalayan mountains.
- Excessive borders and shadows.
- Unnecessary glass containers.
- Flat backgrounds replacing established grainy gradients.
- Random decorative icons.
- Excessive religious ornamentation.
- Repetitive entrance animations.
- Overcrowded compositions.
- Hardcoded theme-specific colors in shared components.
- Unnecessary changes to the established application shell.

## 18. Guiding Principle

GUFA is not merely a spiritual productivity application.

It is a digital spiritual sanctuary inspired by the Himalayas, Sanatan tradition, ancient craftsmanship, and experimental modern graphic design.

Every visual decision should reinforce that identity.

**Ancient in spirit. Modern in composition. Analog in texture. Intentional in motion.**!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
