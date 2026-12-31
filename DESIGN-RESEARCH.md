# USUAL — research and direction

## Why the previous design was replaced
Five independent research roles evaluated award benchmarks, motion, art direction, content, and usability. The former pastel scrapbook was a textbook split hero with overlapping decorative stock imagery. Its animations did not express the site's personal archive concept, and the mobile collage obscured links. The new direction is a personal anthology, with a cinematic contact sheet as a genuinely functional chapter selector.

## Benchmarks (inspiration, not reproduction)
- [Surya Aditya](https://www.awwwards.com/sites/surya-aditya-2), Site of the Day 7.42, Dec 24 2026. The live portfolio's spectacular type hierarchy and sparse black-and-white composition establish identity immediately.
- [Mosby's Files](https://www.awwwards.com/sites/mosbys-files), Site of the Day 7.23. The live archive organizes real architectural content through a tactile folder metaphor.
- [The Boat](https://www.awwwards.com/sites/the-boat), Site of the Day 7.63. A unified visual and motion language supports its story; [creator case study](https://distil.im/projects/the-boat).
- [Bruno Simon's portfolio](https://www.awwwards.com/sites/bruno-simon-portfolio). Its interaction is navigation rather than decoration.
- [Gionatan Nese](https://cssdesignawards.com/sites/gionatan-nese-26/50086/), CSS Design Awards Website of the Day 8.61. Compositional rhythm and strong imagery.
- [Consumed Today](https://consumed.today/) and [One Minute Park](https://oneminutepark.tv/), [Tiny Awards](https://tinyawards.net/): specific authentic content and a singular consistent premise.
- [Joffrey Spitzer case study](https://tympanus.net/codrops/2026/02/18/joffrey-spitzer-portfolio-a-minimalist-astro-gsap-build-with-reveals-flip-transitions-and-subtle-motion/) and [Maria Vasilyeva case study](https://tympanus.net/codrops/2026/10/20/maria-vasilyeva-portfolio/): consistent movement language, context-sensitive transitions.
- [The Lookback](https://tlb.betteroff.studio/) and [Kai Tamaki](https://kaitamaki.com/en): ongoing curated archive rather than brochure.

## Principles
1. One expressive publication identity, not a repeated marketing hero.
2. Meaningful imagery: cinema, racing, software, writing and curated images each have a distinct frame with a real source.
3. User-controlled motion: film-frame transitions and responsive contact sheet, ordinary links, touch/keyboard controls, reduced motion.
4. Editorial rhythm: large cinematic image, burgundy statement, asymmetrical feature spread, powder-blue index, curated external destinations.
5. Authentic content: sample drafts are explicitly identified; borrowed artworks and photographs have sources, and must not be presented as the author's photographs.
6. Accessibility and performance: semantic navigation, skip link, one initially prioritized hero image, no automatic slideshow or forced scrolling; verify 320–1440px and real interaction before award submission.

Awwwards official published evaluation weights (observed on Surya Aditya's actual award page): design 40%, usability 30%, creativity 20%, content 10%. Genuine winners may score 7–8, so internal ratings are not predictions of a jury result. Remaining gate: authentic diary entries and original avatar/photographs, comprehensive browser interaction, accessibility and field performance measurement.

## Local Chromium verification
Production build and TypeScript validation passed. Runtime tests covered the chapter selector, next/previous controls, arrow-key navigation, destination links, browser history, browse menu and Escape, gallery paging and focus restoration, reduced motion, and no horizontal document/masthead overflow at 320, 390, 768, 1024 and 1440 px. No uncaught page errors were reported in this test. This is not a Lighthouse/axe audit or an actual award-jury evaluation.
