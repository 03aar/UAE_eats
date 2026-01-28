## Project Summary
UAE Eats is the UAE's premier restaurant and café discovery platform. It features a massive dataset of over 10,000 recommendations across all 7 emirates, from hidden gems to luxury landmarks, with a bold Neo-Brutalism design.

## Tech Stack
- Framework: Next.js 15 (App Router)
- Language: TypeScript
- Styling: Tailwind CSS 4
- Icons: Lucide React
- Animations: Framer Motion

## Architecture
- `src/app/`: Application routes and layouts
- `src/components/sections/`: Modular page sections
- `src/components/ui/`: Reusable UI components
- `src/lib/`: Utility functions and shared data (e.g., `data.ts`)

## User Preferences
- Aesthetic: Neo-Brutalism (bold typography, thick 4px/8px black borders, sharp neo-shadows).
- Colors: Emirates Red (#D71921), UAE Light Blue (#0096D6), Solid White, and Black.
- Tone: Premium, bold, and factual.
- Branding: Always use "UAE Eats".
- Mobile: Small, readable typography and tight spacing for accessibility.

## Project Guidelines
- No comments unless requested.
- Use functional components.
- Standardized branding to "UAE Eats".
- Maintain responsive grids (2 columns on mobile for discovery cards).
- All buttons and interactive cards must have thick black borders and neo-shadows.

## Common Patterns
- Section-based modular design.
- Comprehensive filtering (Emirate, Budget, Category, Parking).
- Direct Google Maps integration for all venues.
- Proactive "Add Venue" CTA in navigation and footer.
