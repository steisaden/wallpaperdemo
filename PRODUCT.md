# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Design-conscious homeowners, hospitality clients, and interior specifiers evaluating the work of a fictional interior designer through a cinematic portfolio demonstration. They care about material confidence, pattern scale, room character, and whether the designer can carry a bold idea through to a resolved interior.

## Product Purpose

Demonstrate how an interior designer can use a single wallpaper collection as the narrative and material anchor for an immersive room. Success means the visitor understands the designer’s point of view, explores the collection story, and starts a project inquiry or requests material samples.

## Positioning

Unquiet Walls treats wallpaper as world-building rather than surface decoration: the printed grain, illustrated repeat, installation craft, and completed room are presented as one continuous design decision.

## Operating Context

The experience is a public-facing portfolio demo. It is designed for direct visits, client presentations, touch and keyboard navigation, installable PWA use, and resilient offline viewing after a first visit. The film is explored by scroll or a guided 20-second tour.

## Capabilities and Constraints

- Server-rendered Fastify and Nunjucks documents with HTMX-enhanced navigation, chapter detail, and inquiry submission.
- Native video playback is controlled locally by scroll; HTMX never owns continuous animation or seeking.
- The supplied film is a 10.03-second, 1920×1080, 60 fps H.264 master even though the creative treatment describes a 14-second sequence.
- Primary routes are `/`, `/prompt/`, `/offline`, and `/manifest.webmanifest`.
- The application must remain meaningful without JavaScript and resilient when offline once cached.
- This is a fictional demo portfolio. It must not imply completed client work, awards, testimonials, or commercial metrics that were not supplied.

## Brand Commitments

- Fictional brand: Unquiet Walls.
- Campaign line: “Rooms should have something to say.”
- Core voice: assured, observant, tactile, and specific; never ornamental for its own sake.
- Creative world: cellulose fiber, absorbed coral pigment, engraved linework, cranes, spotted winged cats, tropical foliage, celestial emblems, emerald lacquer, ivory ceramic, aged brass, and crystal light.
- Primary palette roles: coral, emerald, paper ivory, magenta, charcoal linework, and restrained gold.
- Binding campaign statement: “Don’t decorate the room. Change its character.”

## Evidence on Hand

- Supplied master film: `public/media/unquiet-walls-master.mp4`.
- Seek-optimized web derivative: `public/media/unquiet-walls-film.mp4` (1080p/60 fps, 0.2-second keyframe interval).
- Source master: `/Volumes/toshiba/downloads/website_videos/wallpaper_video_website_60fps.mp4`.
- Detailed creative and technical reconstruction brief supplied by the user.
- No real client identity, address, pricing, testimonials, awards, sample inventory, or completed-project claims are available; the experience must label itself as a demo.

## Product Principles

1. Let material become narrative: grain, illustration, repeat, installation, then room.
2. Demonstrate the design point of view before asking for contact details.
3. Keep the supplied film the visual hero while retaining a complete textual path without motion or JavaScript.
4. Use only honest proof from the film and brief; label fictional or illustrative content clearly.
5. End in a commercially useful choice: explore the collection, request samples, or start a design conversation.

## Accessibility & Inclusion

Target WCAG 2.2 AA. Preserve semantic chapter order, keyboard access, visible focus, readable textual equivalents for the film, form status announcements, reduced-motion behavior, and a complete no-JavaScript route. Smooth scrolling and the guided tour disable or simplify when reduced motion is preferred.
