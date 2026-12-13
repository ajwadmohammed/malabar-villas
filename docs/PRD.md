# Resort website redesign
## Product requirements document · v1.0 discovery draft · 11 December 2026

**Objective.** Increase direct reservations and revenue by helping guests understand the property, choose a stay, and check availability quickly on mobile and desktop. Where online booking is unavailable, give guests a clear path to the reservations team.

**Known from the brief.** The client reports slow loading and a YouTube embed on the current site. Treat the embed as a likely contributor and verify its cost alongside scripts, assets, hosting, and the booking handoff. The client URL, source media, booking provider, and baseline metrics are pending.

## Guests and conversion journeys

| Guest intent | Primary path | Completion |
| --- | --- | --- |
| Ready to reserve | Home, room, or offer → Check availability → dates and guests → live rates → provider checkout | Confirmed direct reservation |
| Comparing stays | Stay listing → room detail → occupancy, bed configuration and inclusions → check dates for that room | Availability results or relevant alternative |
| Planning an experience | Experience or offer → details, eligibility and terms → applicable room or reservation enquiry | Confirmed reservation or qualified enquiry |
| Needs help | Contact, phone, or approved WhatsApp link → reservations team | Successful form receipt or staffed follow-up |

Use **Check availability** as the primary action where live booking exists and **Enquire about your stay** where the property handles requests manually. Provide the primary action in the header, on room and offer pages, and in a mobile booking bar. Keep labels aligned with the action guests will take.

## Launch requirements

| ID | Requirement | Acceptance criteria |
| --- | --- | --- |
| P1 | Homepage, Stay and room details, Experiences, Offers when available, Gallery, Getting Here, and Contact. Fit the final navigation and URLs to the existing site inventory. | Each published detail page is reachable from navigation or its listing. Guests can find location, contact details, and the reservation action without searching. |
| P2 | Integrate the booking provider. Preserve dates, party size, room and offer context where the provider accepts them. Use the property time zone for stay-date validation. | Check-out follows check-in, unavailable dates return actionable alternatives, and closed or failed provider journeys offer a staffed contact option. Verify mobile handoff and complete a test reservation in a provider test environment when available. |
| P3 | Provide an enquiry form with name, one contact method, optional stay details, and message. Support phone and WhatsApp when staffed and approved. | Server-confirmed success, inline validation, retry with entered details preserved, and duplicate prevention. The reservations team verifies delivery and owns the response process. |
| P4 | Build trust near booking decisions. Publish accurate room capacity, inclusions, taxes and terms where known, verified reviews with attribution, and offer eligibility and expiry. | Never display invented rates, reviews, availability or savings. Show a clear path to current rates if live pricing is available only in the provider. |
| P5 | Replace the YouTube hero with a directly hosted rendition of the client’s master. The poster, heading and CTA load independently. | No YouTube requests on launch templates. With slow loading, blocked autoplay, a failed file, or disabled optional motion, the poster and booking controls remain usable. See the [DRD](DRD.md) for playback behavior. |
| P6 | Preserve discovery and URLs during migration. Define the content editor workflow for rooms, offers, experiences and contact information. | Confirm redirect mappings for changed URLs, crawl key pages, verify canonicals and sitemap, and validate structured data against actual published information. Expired offers leave active listings automatically or through an assigned editorial workflow. |

A new reservation engine, loyalty program, 3D tour and personalization are outside the initial release. Confirm languages, currencies, event enquiries and CMS changes after reviewing the property and its current platform.

## Media delivery and performance

- Inspect the original file for resolution, frame rate, color, grain and motion. Select a short decorative loop and extract a representative poster. Produce quality-based FFmpeg encodes in WebM and H.264 MP4 with progressive playback. Start at 480–720p for mobile and up to 1080p for wider screens where the source warrants it. Strip audio from decorative loops and assess each crop at its actual display size.
- Serve responsive AVIF/WebP posters and cache versioned video assets on a CDN with correct MIME types and byte-range support. Deliver the poster as the prioritized hero image and reserve its dimensions. Choose one suitable video rendition and attach its source after critical content renders. Limit below-fold image and script loading to what each section needs. [Web video loading guidance](https://web.dev/articles/lazy-loading-video)
- Proposed mobile cold-load budgets through LCP are 500 KB transferred total, 160 KB compressed first-party JavaScript, and a 150 KB hero poster. These are provisional targets for the homepage measured against the source assets and prototype. Video transfers begin after the critical path. Validate foliage, water, sky gradients and dark areas on phone and desktop at normal viewing size. Re-cut or keep the poster-led experience if a high-quality loop exceeds the delivery budget.

| Measure | Target and verification |
| --- | --- |
| Field Core Web Vitals | LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.10 at the 75th percentile, reported separately for mobile and desktop as data becomes available. [Core Web Vitals thresholds](https://web.dev/articles/defining-core-web-vitals-thresholds) |
| Lighthouse launch targets | Median of three cold runs per template on a consistent profile. Performance ≥ 90 mobile and ≥ 95 desktop, and accessibility and SEO ≥ 95. Record date, tool version and test conditions. Use browser interaction checks at launch and field data for INP after release. |
| Accessibility | WCAG 2.2 AA target. Verify keyboard and screen reader flows, zoom, contrast and motion controls manually, alongside automated checks. [WCAG 2.2](https://www.w3.org/TR/WCAG22/) |

## Measurement

- **Primary KPI** is confirmed direct reservations per eligible session. Track direct revenue alongside it when the provider can send confirmed transaction value and currency. Use the provider as the confirmation source and deduplicate by transaction ID. Compare a prelaunch baseline with a matched postlaunch period by device and channel, accounting for seasonality, promotions and traffic mix. Set a numerical uplift goal after baseline review.
- Capture `booking_cta_click`, `availability_search`, `booking_handoff`, `booking_confirmed`, `enquiry_success` and `contact_click`. Track the template, CTA location and device class where supported. Measure form success only after server acknowledgement. Booking handoffs and contact clicks measure intent. Keep names, email addresses, phone numbers and free text out of analytics.
- Confirm cross-domain tracking or use provider reporting and reconcile totals. Where confirmation cannot be attributed, report the available funnel metrics and confirmed totals separately. Report enquiries and their qualified outcomes separately from confirmed stays. Defer nonessential tracking according to the approved consent setup.

## Delivery and dependencies

| Milestone | Exit criteria |
| --- | --- |
| Audit and baseline | Client URL, priority journeys, page inventory, mobile waterfall, current booking flow, local competitors, and baseline data if available. Identify the biggest delays before committing to implementation. |
| Prototype | Approve brand direction, responsive homepage and booking flow, and representative poster and video encodes. Test the booking path on a phone. |
| Build | Confirm hosting, CMS and booking constraints. Next.js, TypeScript and Tailwind are the proposed stack if the current platform can support or be migrated to it. Wire analytics, templates, redirects, and fallback states. |
| Release and review | Check iOS Safari, Android Chrome, and desktop Chrome, Safari, Firefox and Edge as available. Run end-to-end booking and enquiry tests, accessibility checks, and prelaunch performance checks. Verify contacts, events and redirects on launch and review field performance and conversions once sufficient data accrues. |

**Client inputs.** The current public URL is the first dependency. The source video and its usage rights, original logo and brand files, booking provider and contact routing, analytics access or exports, and approved property content are needed for later milestones.