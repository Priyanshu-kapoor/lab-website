# Lab website brief

## Deadline and milestones
The site must be LIVE on its custom domain before 1 January 2027 (brief written 18 December 2026).
- Dec 19-20: full site built with placeholder content, preview link shared
- Dec 21-23: real content filled in
- Dec 24-27: testing, security hardening, fixes
- Dec 28-29: custom domain connected, site live, handover guide written

## About the lab
- Lab name: [NEW LAB NAME]. Domain: [NEW DOMAIN].
- Health optics lab at the Centre for Biomedical Engineering (CBME), IIT Delhi. PI: [PI NAME].
- Flagship area: the eye (optical coherence tomography, polarization-sensitive imaging, microscopy, computational imaging, light-tissue interaction, clinical translation with eye hospitals).
- Growing into broader health optics: [GROWTH AREAS, e.g. point-of-care / wearable optics].
- Old site (content source only, do not copy its design): https://www.biophotonica-lab.com/
- Structural reference only: https://iitd.healthcareengineeringlab.com

## Design (approved, follow closely)
Overall look: warm off-white background #F4F1EA, near-black text #17191C, single accent deep red #B5122B (accent on dark backgrounds: #F2B9A0). Headings in Archivo (weights 700-800); small labels and navigation in IBM Plex Mono, uppercase with slight letter spacing. Square corners, thin 1-2px dark rules between sections, generous whitespace. No gradients except the hero overlay, no emoji, no rounded "SaaS" cards.

Homepage, top to bottom:
1. Hero, full width, about 680px tall. A photo of a side-lit brown eye fills it (object-position about 70% 45%), with a dark left-to-right overlay so white text on the left is readable. Navigation in white over the photo. Small label "HEALTH OPTICS · CBME · IIT DELHI". Headline: "Light that looks inside the body, starting with the eye." Intro: "We build optical imaging tools (OCT, polarization and computational imaging) and take them from the lab bench to the clinic." Buttons: "Our research" (white, solid) and "Join the lab" (white outline).
2. "What we work on": two large cards side by side, each with a 16:9 photo on top, a white card body, a mono label in red ("01 · The eye", "02 · The signal"), a bold title and a two-line description. Card 1: Eye imaging & OCT (amber iris photo). Card 2: Computational imaging (light refracting through a lens). Below them, three text-only items under a 2px rule: 03 Light-tissue interaction, 04 Beyond the eye (growth area), 05 Clinical translation.
3. "Why we do this" band: dark #17191C block, photo of a child at an eye test on the left, text on the right. Headline: "Every instrument we build ends with a patient."
4. "Who's in the lab": grid of portrait photos (4:5), name, role in mono.
5. "Latest" news list, plus a bordered "Want to join?" box with a dark button.
6. Footer: address, email, Google Scholar, ORCID, LinkedIn, and a small "Photos: Unsplash" credit.
All other pages use the same type, colours and spacing.

Mobile: every multi-column row must stack on phones (use auto-fit grids, never fixed column counts). Headings, side margins and the hero height scale with screen width, and the team grid shows two photos per row on a phone. Test every page at 390px wide: no squeezed columns, no text running off screen.

## Photos (free under the Unsplash licence)
- Hero, side-lit brown eye: https://images.unsplash.com/photo-1530695440407-21fef47230b1?w=2400&q=80
- Eye imaging card, amber iris: https://images.unsplash.com/photo-1617339860632-f53c5b5dce4d?w=1600&q=80
- Computational imaging card, lens refraction: https://images.unsplash.com/photo-1761675642364-b86eefa39af8?w=1600&q=80
- Why we do this, child at eye test: https://images.unsplash.com/photo-1539036776273-021ec1d78bec?w=1600&q=80

Spare options for inner pages:
- Polarization (photoelastic stress patterns): https://images.unsplash.com/photo-1761414500842-394f8ee6ae9c?w=1600&q=80
- Tissue micrograph: https://images.unsplash.com/photo-1647083701183-6f66d6b48174?w=1600&q=80
- Fibre-optic bundle: https://images.unsplash.com/photo-1606814540563-5c02d62fd409?w=1600&q=80
- Laser diode on optical breadboard: https://images.unsplash.com/photo-1574232889174-1a6051231cf6?w=1600&q=80
- Green laser between mirror mounts: https://images.unsplash.com/photo-1571131551165-8a81db403a9a?w=1600&q=80
- Prism splitting light: https://images.unsplash.com/photo-1742400517284-14a4ec01560a?w=1600&q=80
- Silhouette at microscope (Join us page): https://images.unsplash.com/photo-1630959305606-3123a081dada?w=1600&q=80

Real lab photos replace stock photos wherever they fit better. Serve images as WebP/AVIF with JPEG fallback, lazy-load everything below the hero, and give every image real alt text.

## Pages
Home · Research (one section per area) · People (PI, postdocs, PhD scholars, MTech/BTech, interns, alumni; photo, role, short bio, optional links) · Publications (journals, conferences, patents; filter by year and type; DOI/PDF links) · News · Teaching · Join us / Openings · Contact (address, email, embedded map, profile links) · 404 page.

## Technical requirements
- Static site only (no server, database or login). Astro unless there is a strong reason not to.
- All content in simple, commented data files (people.yaml, publications.yaml or .bib, news/*.md, research.yaml) so a non-coder can add a person or paper by copying an entry. Nothing content-related hard-coded in templates.
- Missing photos or fields fall back gracefully (initials avatar, hidden empty fields), never a broken layout.
- Responsive at 375px, 768px and 1440px; accessible (WCAG AA contrast, keyboard navigation, alt text); fast (Lighthouse 90+ in every category); SEO basics (titles, descriptions, Open Graph image, sitemap, robots.txt).
- Contact uses a mailto link and a map embed, no form backend.

## Security and reliability
- No secrets or API keys in the repo. Minimal dependencies; run npm audit and fix high/critical issues.
- Security headers via a _headers file: Content-Security-Policy, X-Content-Type-Options, Referrer-Policy, Permissions-Policy, frame-ancestors; HTTPS enforced.
- A GitHub Actions check on every push: build must pass, broken-link check, HTML validation.
- A short test report after testing: what was checked, what passed, what was fixed.

## Deployment
- Code in the lab's GitHub repository; hosting on Cloudflare Pages (free plan), connected to the repo so every push deploys automatically.
- Click-by-click steps only for what the owner must do: connecting Cloudflare to GitHub, adding the custom domain.
- Redirect the old domain to the new one if the PI wants it.

## Handover
A one-page plain-English guide in the repo (HOW-TO-UPDATE.md): adding a person, a publication, a news item; changing a photo; checking that a deploy worked; what to do if something breaks.
