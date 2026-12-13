# Resort website redesign
## Design requirements document · v1.0 discovery draft · 11 December 2026

Create a property-specific visual identity with editorial photography, clear reservation actions and a restrained motion system. The [PRD](PRD.md) defines the booking journey, performance targets and release scope.

## Reference sites and design decisions

| Reference | Pattern to adapt |
| --- | --- |
| Amangiri | Lead with a sense of place. Use a full-width property photograph and a concise resort introduction, followed by generous space for the rooms and landscape. [Amangiri](https://www.aman.com/resorts/amangiri) |
| Soneva Fushi | Make individual experiences tangible with their own photography, short descriptions and links. Group activities by the guest’s intent, such as dining or wellness. [Soneva Fushi](https://soneva.com/resorts/soneva-fushi/) |
| Four Seasons Bora Bora | Use the clearest booking model in this shortlist. Put availability in the header and repeat it near accommodation and offer decisions. [Four Seasons Bora Bora](https://www.fourseasons.com/borabora/) |

Use familiar Facebook-inspired interaction patterns in the **resort highlights and amenities section**. Give each card a descriptive title, visible action, legible metadata and predictable layout. Use the property’s own typography, palette and imagery. Consult Meta’s design system for controls and interaction states. [Meta Astryx](https://github.com/meta/astryx)

Use **Liquid Glass-inspired styling** for the booking dock over the hero or one gallery overlay. Keep the booking button opaque and use an opaque fallback for glare, low contrast, low-power devices where appropriate, and unsupported blur. Use solid backgrounds for reading areas and forms. [Apple materials guidance](https://developer.apple.com/design/human-interface-guidelines/materials)

## Page and component requirements

| Area | Design requirements |
| --- | --- |
| Header and booking dock | Logo plus short navigation and a single primary reservation action. Use an opaque header on ordinary pages. On mobile use a compact menu and one sticky booking action with safe-area padding. Keep it clear of focused inputs, open dialogs and other overlays. |
| Hero | Use a static responsive poster as the first rendered image, with an optional inline muted loop. Show the resort name, location or core promise, and one primary action as HTML over a stable scrim or in a solid panel. Art-direct mobile and desktop crops around the subject. |
| Stay and room details | Show a room name, representative photo, occupancy, bed configuration, and a clear detail link. On the detail page put gallery, key inclusions, accessibility details when known, and availability near the top. Keep a vertical room list on phones. |
| Experiences and amenities | Use an editorial lead image and a flexible card grid with visible links and consistent placement of supporting details. Show price, duration or booking conditions when relevant and confirmed. |
| Offers and reviews | Make the offer terms, dates and action readable together. Attribute genuine guest quotes. Use a static list or manually controlled gallery. |
| Gallery | Offer tap, keyboard and button navigation plus optional swipe. Restore focus on close. Use responsive assets and defer full-resolution downloads. Captions explain what guests are looking at when context matters. |
| Getting Here and contact | Show the address, travel context and reservations contact in text. Link out to directions and defer interactive maps. Give the form visible labels and usable error, sending and success states. |
| Booking | Support dates, guests and provider handoff where available, with date-entry alternatives to a calendar. Design empty availability, invalid dates, provider outage and enquiry fallback. Preserve typed values on recoverable errors. |

**Homepage sequence.** Header → hero → verified reasons to book direct → stays → experiences → offers when active → guest proof → location and contact → footer. Use a priority CTA in the hero and after sections where guests make a decision.

## Visual system and brand

- **Provisional palette.** Warm ivory `#F8F5EE` for primary surfaces, ink `#182721` for text, forest `#264438` for primary actions and sand `#C4A783` for accents and dividers. Use ivory on the solid forest CTA. Test all applied pairs, especially over video and translucent surfaces. Revisit the colors when the real logo and property photography arrive.
- **Typography.** Prototype with Instrument Serif for display and Inter for interface and body copy. Use responsive display sizing around 40–72 px, body 16–18 px, and body measure near 60–70 characters. Limit loaded font files and use fallback fonts immediately. Reserve all-caps for occasional short labels.
- **Layout.** Start with a 4-column phone, 8-column tablet and 12-column desktop grid using a 4/8 px spacing scale. Target 16–24 px page gutters on phones and 32–64 px on larger screens, with a roughly 1,280 px content cap. Allow galleries and editorial images to extend wider when the text column remains legible. Review at 320, 390, 768 and 1,440 px and between those sizes.
- **Logo.** Review the existing brand for recognition, legibility, balance and fit with the property. Test a retained or refined wordmark first, then consider a redesign if the evidence supports it. Produce primary and compact lockups, small-format monogram and favicon, dark and light SVGs, PNG fallbacks and usage guidance. Show each at actual header, booking and favicon sizes. Set clear space and minimum legible sizes after artwork review. Derive the logo from the approved identity and deliver source and outlined vector masters.
- **Photography.** Use approved property imagery with separate crops when needed. Establish focal points and preview the full page in portrait and landscape. Include useful alt text for informative media. Carry essential resort or booking information in text.

## Motion and video behavior

- Show the poster and booking CTA immediately. A muted decorative loop may play inline after the page is usable. Keep an accessible pause/play control with clear state and preserve the user’s pause choice for the visit. Stop playback when the hero is offscreen or the page is hidden. Keep the poster for autoplay failure, reduced motion, slow or data-saving conditions when detectable, and video errors. On mobile, default to the poster with an explicit play control unless testing supports conditional autoplay.
- Use one scroll-led sequence in Experiences. Reveal a landscape image and its headline with a subtle opacity and transform transition as the section enters view. Keep normal browser scrolling and all content visible when scripting, motion or the effect is unavailable. Never tie the presentation of essential information to completing an animation.
- Use roughly 120–180 ms for control feedback and 250–450 ms for editorial reveals. Favor transform and opacity. For reduced motion, render stable content and remove nonessential movement. Provide captions for optional clips with speech and a text alternative for material visual information. [WCAG 2.2](https://www.w3.org/TR/WCAG22/)
- Use visible focus, minimum 44 by 44 CSS px project targets for common touch controls, 4.5:1 contrast for regular text and 3:1 for large text and applicable UI components. Check keyboard order, dialog focus, form errors, zoom and glass contrast in a real mobile browser.

## Repository shortlist and implementation plan

This is a project-fit shortlist. In the 11 December Hotfork snapshot, the rolling monthly figures included Hallmark (+18.5K), Meta Astryx (+17.6K) and UI/UX Pro Max (+14.4K). RepoRadar’s 1 December report showed Impeccable gaining about 25K in its preceding 30-day window. The tracker windows differ. [Hotfork monthly](https://hotfork.space/monthly) · [RepoRadar December report](https://reporadar.spreix.com/reports/monthly/2026-12)

| Tool | Job on this project |
| --- | --- |
| UI/UX Pro Max and Awesome Design MD | Use during discovery for navigation, hierarchy, typography and an original property design foundation. [UI/UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) · [Awesome Design MD](https://github.com/VoltAgent/awesome-design-md) |
| Taste Skill, Hallmark and Impeccable | Review art direction, critique generic sections, and audit hierarchy, responsive behavior and polish during prototype and QA. [Taste Skill](https://github.com/Leonxlnx/taste-skill) · [Hallmark](https://github.com/nutlope/hallmark) · [Impeccable](https://github.com/pbakaus/impeccable) |
| Meta Astryx, UI Skills and Emil Kowalski Skills | Reference familiar card and form patterns, accessibility decisions, and restrained micro-interactions. [Astryx](https://github.com/meta/astryx) · [UI Skills](https://www.ui-skills.com/) · [Emil Kowalski Skills](https://github.com/emilkowalski/skills) |
| shadcn/ui, coss UI and Lucide | Start with shadcn/ui for the dialog, sheet, date UI and form primitives when compatible. Use coss UI (formerly Origin UI) as an alternate pattern source and Lucide for consistent icons. [shadcn/ui](https://github.com/shadcn-ui/ui) · [coss UI](https://github.com/cosscom/ui) · [Lucide](https://github.com/lucide-icons/lucide) |
| React Bits, Magic UI, 21st.dev, Aceternity UI, Cult UI and Motion Primitives | Prototype a lightweight image reveal or gallery transition from React Bits and a card detail from Magic UI. Compare equivalent patterns from the other catalogs and retain the design that performs best with the available imagery. [React Bits](https://github.com/DavidHDev/react-bits) · [Magic UI](https://github.com/magicuidesign/magicui) · [21st.dev](https://21st.dev/) · [Aceternity UI](https://ui.aceternity.com/) · [Cult UI](https://www.cult-ui.com/) · [Motion Primitives](https://motion-primitives.com/) |
| Motion, GSAP, Lenis, Three.js, Anime.js and AutoAnimate | Use native CSS for common transitions and prototype further motion with Motion if needed. Evaluate GSAP for a standalone scroll sequence only if the simpler prototype falls short. Keep Lenis and Three.js in reserve for a tested experience that warrants them. Anime.js and AutoAnimate are alternatives where their layout and timing features fit. [Motion](https://motion.dev/) · [GSAP](https://gsap.com/) · [Lenis](https://github.com/darkroomengineering/lenis) · [Three.js](https://github.com/mrdoob/three.js) · [Anime.js](https://github.com/juliangarnier/anime) · [AutoAnimate](https://github.com/formkit/auto-animate) |
| Penpot, Excalidraw, Onlook and Storybook | Use for prototyping, booking-flow mapping, optional visual iteration and documenting component states respectively. [Penpot](https://github.com/penpot/penpot) · [Excalidraw](https://github.com/excalidraw/excalidraw) · [Onlook](https://github.com/onlook-dev/onlook) · [Storybook](https://github.com/storybookjs/storybook) |

Keep MUI, Ant Design and daisyUI as alternatives if the confirmed existing stack already uses them. The brief’s broad labels such as Liquid Glass, Canvas UI and Scroll Craft could refer to multiple implementations. Evaluate the interaction requirements first and record the exact source if a component is selected. Before adopting any snippet, record its version and commercial-use terms, review accessibility, and measure route impact. Use Lighthouse, Playwright, axe-core and manual device checks in QA.

## Design sign-off

Approve mobile and desktop layouts for the homepage, room detail and booking or enquiry flow. Review menu, calendar and validation states, low-connectivity and reduced-motion variants, poster/video crops, and logo at actual use sizes. Confirm photography rights, brand assets, approved contact information and booking-provider constraints with the property before finalizing the visual system.

## International resort and villa benchmark · 12 December 2026

This shortlist was selected for relevance to The Malabar Villas. It covers the public property and booking-entry pages.

| Reference | Pattern | Applied to The Malabar |
| --- | --- | --- |
| [Amangiri](https://www.aman.com/resorts/amangiri) | Landscape imagery introduces the property and its architecture. | Keep the location-led poster and concise hero copy. |
| [Soneva Fushi](https://soneva.com/resorts/soneva-fushi/) | Dining, nature and other experiences each have their own story and links. | Give the sanctuary, waterfall and treehouse their own imagery and text. |
| [Four Seasons Bora Bora](https://www.fourseasons.com/borabora/) | Rates and room details are accessible from the same decision point. | Preserve the prominent booking dock and preselect the villa from its details. |
| [Six Senses Yao Noi](https://www.sixsenses.com/en/hotels-resorts/asia-the-pacific/thailand/yao-noi/) | Villa comparison and arrival information support a remote stay. | Add a three-villa comparison and a dedicated directions section. |
| [One&Only Mandarina](https://www.oneandonlyresorts.com/mandarina) | Accommodation categories communicate how each stay feels. | Call out one distinguishing feature per villa near the room and guest counts. |
| [Rosewood Mayakoba](https://www.rosewoodhotels.com/en/mayakoba-riviera-maya) | Location has a clear place in the property navigation. | Add Plan your visit to the main navigation, with an address and directions. |
| [COMO Maalifushi](https://www.comohotels.com/maldives/como-maalifushi) | Villa previews lead with bedroom count and a tangible feature. | List bedrooms, capacity and a specific reason to choose each villa in the comparison. |
| [The Brando](https://thebrando.com/) | Conservation is part of the property's story. | Keep a dedicated property story and link to OEC’s own sustainability information. |
| [Alila Villas Uluwatu](https://www.hyatt.com/alila-hotels-and-resorts/en-US/dpsav-alila-villas-uluwatu) | Villa-specific photography distinguishes the accommodation options. | Pair each Malabar villa with its own photograph and detail panel. |
| [NIHI](https://nihi.com/) | Destination-specific activities are easy to find from the property overview. | Keep the sanctuary, waterfall and treehouse prominent in the experience section. |

Villa details and pet-friendly status are based on the property’s published information. Guests can contact reservations for policy details and use the existing amã booking journey for rates. [OEC Green Developers](https://oecgreendevelopers.com/) · [The Malabar Villas at amã](https://www.amastaysandtrails.com/en-in/destinations/bungalows-and-villas-in-wayanad/the-malabar-villas)


## Anti-Slop review

Direction from this DRD remains grounded in the property’s photography, timber and stone. Energy 2, layout rhythm 3, and motion 2 on the repository’s three-point dials. The Hibiscus lead image connects the villa collection to the property film. Heliconia and Iris use shorter entries alongside it, with room and guest counts in the same order for comparison.

- **Copy pass.** The hero names the property. Villa descriptions name specific features, and section headings tell guests what they will find.
- **Hierarchy pass.** Property photos carry visual weight. Frosted glass marks the overlaid booking form. Solid surfaces and simple borders define the other controls.
- **Motion pass.** Scroll movement is concentrated on landscape imagery and the property story. The existing reduced-motion treatment offers a stable poster and layout.
- **Interaction pass.** Each villa entry has one detail action. External-link arrows flag booking and other actions that leave the site.

[Anti-Slop rulebook](https://github.com/miqdadbadjuber/anti-slop)
