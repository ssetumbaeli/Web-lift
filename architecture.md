# WebLift Architecture & Design

## Product architecture
WebLift is a React + TypeScript/Vite web application with the starter's Express/tRPC/Drizzle backend and managed MySQL database capability. The public landing/discovery experience is the home route, with stable directory, submission, and analytics routes where useful. The app keeps website listings, feedback dimensions, and engagement events in relational storage when backend persistence is available. Browser interactions are designed as a polished demo and should label seeded sample content transparently until live records exist.

## Design direction
Three initial directions considered: **Chrome Signal** (0.07 probability): electric-blue accents and metallic detail against a deep graphite canvas; **Bright Studio** (0.06 probability): white editorial pages with restrained cyan accent; **Night Shift** (0.04 probability): high-contrast neon dark dashboard. Chosen: **Chrome Signal**, grounded in the user's supplied black-background, silver-and-blue WebLift wordmark.

- **Design Movement:** contemporary digital product editorial, with subtle hardware-inspired metallic details.
- **Core Principles:** discoverability first; credible feedback; bold but controlled contrast; usable responsive density.
- **Color Philosophy:** near-black graphite anchors the supplied logo; cyan suggests discovery and signal; electric blue highlights action; off-white and soft silver create chrome-like contrast.
- **Layout Paradigm:** a broad editorial hero opening into an asymmetric content rail, with filters as a compact sidebar and listings as horizontal discovery cards; dashboard insights use a confident split layout.
- **Signature Elements:** cyan orbit/swoosh motif; silver edge treatments; tiny uppercase blue micro-labels.
- **Interaction Philosophy:** fast, clear, reversible interactions; filter/search results respond immediately; dialogs/forms give explicit confirmation; external site links open in a new tab.
- **Animation:** restrained entrance fade/slide, subtle hover lift, cyan focus/active glow, and reduced-motion support.
- **Typography System:** Inter or system sans for clear UI; oversized tight display headline; uppercase tracked micro-labels.
- **Brand Essence:** the discovery-and-feedback network helping independent sites earn genuine attention; confident, curious, credible.
- **Brand Voice:** direct, optimistic, practical. Examples: “Good websites deserve to be found.” “Get seen. Get honest feedback. Keep growing.”
- **Wordmark & Logo:** use the exact user-supplied WebLift chrome/cyan/electric-blue logo asset.
- **Signature Brand Color:** electric signal blue, paired with bright cyan.

## Technical boundaries
- Use Wouter client routes and keep public routes stable.
- Use the prepared Webdev runtime and platform managed resources; do not add dependencies unnecessarily.
- Keep the supplied logo in the project public assets.
- Do not represent sample numbers as live analytics; show the dashboard as sample/demo content when appropriate.
