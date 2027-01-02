# Global Mix brand guidelines

Working draft 01 · Network and Travel

**Global Mix Network is the parent brand.** It brings media, travel and cultural experiences together. Global Mix Travel is a commercial sector where visitors can explore itineraries and make inquiries. A visitor who starts at the homepage should understand the wider business before choosing a destination.

## Brand architecture

| Name | Job | Primary visitor action |
| --- | --- | --- |
| Global Mix Network | Introduce the business at `/` using `index.html` | Explore the network or propose a partnership |
| Global Mix Travel | Sell travel planning and experiences through `/travel.html` | Explore an itinerary or inquire |
| Media & partnerships | Describe production, editorial work and campaigns | Send a project brief |
| Global Mix Club | Introduce the community and events | Ask about membership |
| MIAMIX | Explain the Miami roots of the business | Visit MIAMIX |
| Independent companies | Explain the roles of QILOMBO and ON AIR TV | Identify the right team |
| Foundation | Explain the education work in Entre Ríos | Learn about the work |

Media and Club are proposed navigation categories drawn from the existing homepage. Only Travel has been confirmed here as a revenue sector. A link to a company or a hosted page does not establish ownership, endorsement or membership in the Network.

Personal portfolios, client sites and independent businesses retain their own typography, imagery, language, contacts and identity. Apply the Network design only to Network-owned experiences or by explicit request.

## Name and wordmark

Use **Global Mix Network** on first mention, then **the Network**. Use **Global Mix Travel** for the travel business. Preserve **MIAMIX** as one word. The working wordmark follows the Travel page’s existing treatment, with **GLOBAL** in navy, **MIX** in gold and a separate spaced descriptor beneath. Use **NETWORK** on the parent and **TRAVEL** on the sector. Keep the two words separate in accessible names and prose. Existing domain names, slugs and file names keep their original spelling.

Leave clear space at least the height of the capital G around the lockup. Use a white field or a quiet dark field with white lettering and light gold. Avoid stretching a logo, adding effects or baking text into a photograph.

## Page hierarchy

**Network** opens with the name, a plain-language promise and a path into the business. Follow with a concrete example of the work, the media and travel sections, Club, MIAMIX origins, independent companies, foundation and a partnership invitation. Keep Travel visible in the top navigation. A destination grid belongs on Travel.

**Travel** leads with a sense of place. Follow with the travel proposition, regions, journeys and an itinerary inquiry. Keep a visible way back to the Network. The sector can have its own editorial rhythm while sharing the type, color and photography standards below.

**A new sector** needs a visitor need, an offer, an owner for inquiries and a working destination. Until those are known, describe it within the Network page. Use an anchored section before creating another standalone page.

## Art direction

Start with the visual language of Travel. Pair a full-width photograph with a restrained headline, then alternate bright editorial spreads and deep navy sections. Let the subject determine the image. A working studio suits a media story. A landscape suits a journey. Show the people doing the work when introducing a company.

| Role | Value | Application |
| --- | --- | --- |
| Ink | `#0A0F18` | Dark feature sections and photo overlays |
| Navy | `#0F172A` | Headlines, navigation and primary buttons |
| Slate | `#475569` | Body copy on white |
| Paper | `#FFFFFF` | Main canvas and type on dark backgrounds |
| Travel gold | `#B89149` | Wordmark accent, rules and decorative details |
| Light gold | `#E5C98F` | Italics and small labels on dark sections |
| Bronze | `#795925` | Small accent text on white |

Use Playfair Display for editorial headings and Inter for navigation, labels and body copy. Fallbacks are Georgia and Arial. On dark backgrounds, set headings explicitly in white with light gold italic accents. Keep navy headings on light backgrounds. Use one italic phrase for emphasis. Reserve tracked uppercase for short labels. Keep paragraphs in sentence case.

| Element | Desktop | Small screens |
| --- | --- | --- |
| Main title | 68–150 px, line height 1.04 | 55–100 px, allow a deliberate break before Network |
| Section headings | 40–72 px, line height 1.1 | 40 px with natural wrapping |
| Body | 16–22 px, line height 1.6–1.75 | At least 16 px |
| Labels | 11 px, tracking 0.16–0.26 em | 10–11 px, reduce tracking |
| Content | 1180 px maximum, 6% side margins | One column with 6% side margins |
| Section spacing | 8vw up to 120 px | At least 64 px |

Keep body copy near 55–65 characters per line. Use rounded image corners up to 24 px within a spread. Full-width images run to the edge. Favor one pill-shaped primary action and simple underlined secondary links. Use original photography or cleared assets. Check crops at both breakpoints, especially faces and horizon lines.

## Editorial voice

Write like a host who knows the place. Name a person, a location or an activity before reaching for an adjective. Keep the tone warm, specific and confident. Use a concrete verb for each action.

| Instead of | Write |
| --- | --- |
| Join the global vision | Partner with us |
| Unlock unparalleled luxury | Plan a rail journey through Europe |
| Discover our ecosystem | Meet the companies |
| Secure exclusive access | Ask about the Club |

Distinguish examples from completed work. Verify names, events, dates, partnerships and access before publishing. Avoid promising availability, a reservation or a response time without confirmation. Review dated campaigns when an event ends.

## Implementation and review

- Preserve the root entry points and existing public fragments. Keep dedicated assets under their site slug. Read the repository README for the travel generator and paths.
- The Network reference implementation is `index.html` and `css/network.css`. Review changes alongside `travel.html`. Keep these styles scoped to their respective pages.
- General Network and Travel inquiries currently go to **support@miamix.io**. Use distinct, encoded subjects. Preserve personal and client addresses unless the owner requests a change. Email drafts require the visitor to send them. Sheet delivery requires a matching row.
- Use one clear H1, meaningful headings, visible keyboard focus and descriptive link names. Aim for 4.5:1 text contrast, 3:1 for large text, 44 px touch targets and reduced-motion support. Use empty alt text for purely decorative images.
- Review at 390, 768 and 1440 px, plus keyboard-only navigation. Check sticky header offsets, menu dismissal, image loading, long text and the return path from Travel. Check links and mail destinations before release.
- Treat the three-section navigation, wordmark styling and hero copy as draft decisions until approved. Record future decisions here so the next edit starts from the same brief.
