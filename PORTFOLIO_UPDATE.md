# Portfolio update

The existing React/Vite editorial portfolio is preserved. Added persistent light/dark themes, Copy Email with clipboard and manual fallback, a keyboard command palette, a developer terminal, Konami achievement, footer note, skip link and responsive layout refinements. Resume details and download use Harsh_SharmaCvv.pdf.

Theme is initialized in index.html before React renders, using saved preference or system preference. The header and command palette toggle the root theme attribute and persist it when storage is available. Copy Email uses the Clipboard API, then legacy copy, then shows the address for manual copying. Toasts announce results to assistive technology.

Responsive work uses existing grids with fluid type, wrapping actions, a growing hero panel, mobile navigation and 44px controls. WebP images reduce the four photo assets from about 7.3 MB to 370 KB; originals remain available.

Key files: src/components/DeveloperDetails.tsx, src/lib/interactions.ts, CommandPalette.tsx, Navigation.tsx, ContactSection.tsx, Footer.tsx, HeroSection.tsx, AboutSection.tsx, EditorialPortfolio.tsx, ui/command.tsx, src/styles/globals.css, index.html, vite.config.ts and package manifests. The separate avefold/index.html contains all its CSS and JavaScript and opens directly from disk.

Run locally: npm install, then npm run dev. Production: npm run build. Deploy the build directory through the existing Netlify or Vercel configuration. For the assignment, submit avefold/index.html separately. No deployment was performed.

Validation: production build passed. Chrome automation checked widths 320, 375, 430, 768, 1024, 1440 and 1920 without document overflow; theme persistence; keyboard palette and Copy Email; six terminal commands; mobile menu navigation; Konami and footer messages; clipboard fallback; and standalone file layout/theme/copy. No page exceptions appeared in the main interaction run. Desktop and mobile screenshots were reviewed, and clipped hero content was corrected. Both theme hero bounds subsequently passed.

Debugging also fixed missing Tailwind compilation, invalid palette navigation targets, dialog title placement, and fixed-position elements overridden by a broad CSS rule.

Limitations: no Lighthouse scores or comprehensive cross-browser/accessibility audit were run. External destinations were preserved rather than exhaustively verified. npm reported seven dependency advisories (six high, one critical); dependency upgrades require separate compatibility review.
