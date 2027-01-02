# Global Mix brand guidelines

Working draft 04 · Network, Travel and Club

**Global Mix Network is the parent brand.** It brings media, travel and cultural experiences together. GlobalMix Travel is a commercial sector where visitors can explore itineraries and make inquiries. A visitor who starts at the homepage should understand the wider business before choosing a destination.

## Brand architecture

| Name | Job | Primary visitor action |
| --- | --- | --- |
| Global Mix Network | Introduce the business at `/` using `index.html` | Explore the network or propose a partnership |
| GlobalMix Travel | Sell travel planning and experiences through `/travel.html` | Explore an itinerary or inquire |
| Media & partnerships | Describe production, editorial work and campaigns | Send a project brief |
| GlobalMix Club | Introduce the community and events | Ask about membership |
| MIAMIX | Explain the Miami roots of the business | Visit MIAMIX |
| Independent companies | Explain the roles of QILOMBO and ON AIR TV | Identify the right team |
| Foundation | Explain the education work in Entre Ríos | Learn about the work |

Media and Club are proposed navigation categories drawn from the existing homepage. Only Travel has been confirmed here as a revenue sector. A link to a company or a hosted page does not establish ownership, endorsement or membership in the Network.

Personal portfolios, client sites and independent businesses retain their own typography, imagery, language, contacts and identity. Apply the Network design only to Network-owned experiences or by explicit request.

## Name and wordmark

Use **GLOBAL MIX NETWORK** as the parent display name and Global Mix Network in prose. Use **GlobalMix Travel** and **GlobalMix Club** for sector names. Preserve **MIAMIX** as one word. Existing domain names, page anchors, slugs and file names keep their original spelling.

### Network wordmark

Use the Adobe Fonts Nexa family from `https://use.typekit.net/hwh5uoc.css`. Set **GLOBAL** in Nexa Heavy in navy #0F172A and **MIX** in Nexa Thin in bronze gold #795925 on the same line. Center **NETWORK** below in navy Nexa Book at 76% of the top line size with −0.025em tracking and a −0.07em top margin. Use the same stack in the masthead and hero. Place it on white or a lightened photograph. Keep the gold specific to the mark. Travel and Club retain their own signatures.

Leave clear space at least the height of the capital G around the lockup. Avoid stretching a logo, adding effects or baking text into a photograph.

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

### Signature typography

On the Network homepage use Commissioner Variable for P1 paragraphs (400), P2 eyebrow labels (600–700) and “Behind the story” (750). Use Nexa Regular for navigation and link buttons. The Adobe web kit maps Nexa Thin to 100, Book to 400, Regular to 500 and Heavy to 800.

| Identity | Display treatment | Working fonts |
| --- | --- | --- |
| GLOBAL MIX NETWORK | Bold, upright sans serif. Use uppercase for the hero and wordmark. Keep parent headings, company names and media titles entirely sans serif. | Nexa Heavy, Thin and Book for the wordmark, Inter 800 for other editorial headings |
| GlobalMix Travel | Elegant serif with a playful italic flourish on Travel. Keep the supporting words upright and allow room for sweeping letterforms. | Playfair Display regular and italic with Georgia fallback |
| GlobalMix Club | Pair a strong sans serif name with a slightly larger italic serif Club on the same baseline. | Inter 700 and Playfair Display italic |

Apply the sector styling inside its own feature on the Network homepage. Reserve tracked uppercase for short labels. Keep headings white on navy and use champagne for emphasis. On white, use dark ink for headings and bronze for small accents.

Keep the independent companies section on opaque white. Use ink names at 23–35 px and 800 weight. Use #1E293B descriptions at 17–20 px and 500 weight. Stack each name above its description on small screens.

Nexa is the selected Network wordmark family. The sector fonts remain provisional. In css/network.css use the variables `--network-type`, `--travel-type`, `--club-type` and `--club-accent`. Keep `--travel-type` in travel.html aligned. Confirm that the chosen web project serves the required weights and true italics before changing the font links.

| Element | Desktop | Small screens |
| --- | --- | --- |
| Network wordmark | 11.5vw up to 132 px | 11.5vw down to 39 px, always two lines |
| Section headings | 33–67 px, line height 1.08 | 33 px with natural wrapping |
| Body | 15–21 px, line height 1.6–1.7 | At least 15 px |
| Labels | 10 px, tracking 0.16–0.26 em | 10 px, reduce tracking |
| Content | 1180 px maximum, 6% side margins | One column with 6% side margins |
| Section spacing | 8vw up to 120 px | At least 64 px |

Keep body copy near 55–65 characters per line. Use square image corners. Extend Media and MIAMIX photographs to the left edge and Travel to the right. Stack photographs at full screen width on phones. Italicize “One place”, “Behind the story” and “It began”. Favor one pill-shaped primary action and simple underlined secondary links. Use a shallow raised edge on primary buttons, lift on hover and compress on press. Secondary links use a lighter shadow. Allow one 8 ms pulse for supported touch clicks. Respect reduced motion by disabling transforms and vibration. Use original photography or cleared assets. Check crops at both breakpoints, especially faces and horizon lines.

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
- Treat the three-section navigation and hero copy as draft decisions until approved. Record future decisions here so the next edit starts from the same brief.
