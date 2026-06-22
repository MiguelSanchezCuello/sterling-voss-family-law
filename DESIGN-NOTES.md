# Sterling & Voss Family Law — Design Notes

## Color Palette

The palette pairs navy (#0d2240) with gold (#b89a4e) against an off-white background (#f7f5f0). Navy carries the authority, stability, and trust signals that clients in crisis instinctively look for in a law firm — it reads as serious without being cold. Gold introduces warmth and approachability, signaling that this is a practice built on human relationships rather than institutional detachment. The off-white background (rather than pure white) softens the overall tone and reduces screen fatigue during longer reading sessions, which is important for a site where visitors are often processing emotionally difficult information. Text is set in near-black (#2c2c2c) rather than true black for the same reason — it's easier on the eyes over long passages.

## Typography

Playfair Display is used for all headings. Its editorial character — rooted in 18th-century serif design — conveys gravitas, tradition, and the kind of accumulated authority that clients want in a family law attorney. The italic weight adds expressiveness for pull-quotes and hero subheadings without feeling decorative. Source Sans Pro handles all body copy and UI text: it is optimized for screen legibility at small sizes, has excellent character spacing for mixed-case legal terminology, and pairs cleanly with Playfair Display without competing with it. Together the combination positions the firm as both established and readable — not stuffy, not casual.

## Layout

Two-column layouts are used throughout the interior pages (service sections, attorney bios, contact form) to maintain visual interest and allow text and imagery to balance each other without either dominating. Page heroes use a navy background with a gold accent bar to create a consistent entry point into each page and reinforce the brand palette at first glance. The sticky CTA button remains visible during scroll on all pages so that a conversion path is always one click away — critical for visitors who arrive already decided and just need to act. The gallery uses a CSS Grid three-column layout that collapses gracefully to two columns on tablet and one column on mobile, keeping the photo tour usable across all device sizes.

## SEO Decisions

Every page has a unique `<title>` tag and `<meta name="description">` written to match likely search intent (e.g., "free consultation Chicago family law" on the contact page). Service sections on services.html each carry a unique `id` attribute (`#divorce`, `#custody`, `#support`, `#mediation`, `#prenup`, `#adoption`) enabling deep-linking from Google search results, the navigation, and internal footer links — improving both crawlability and user experience. Semantic HTML5 elements (`<main>`, `<article>`, `<section>`, `<nav>`, `<aside>`, `<footer>`) give search engines clear document structure. `aria-current="page"` is set on the active nav item per page, which also benefits structured crawling. Image `alt` attributes are written descriptively rather than keyword-stuffed, prioritizing accessibility with incidental SEO benefit.

## Accessibility

All interactive elements are keyboard-accessible and include visible focus indicators. The FAQ accordion on services.html and the gallery lightbox both implement ARIA patterns correctly: `aria-expanded`, `aria-controls`, `aria-hidden`, `role="dialog"`, and `aria-modal` are applied per WCAG 2.1 guidelines. Focus is programmatically managed — the lightbox moves focus to the close button on open and returns it to the triggering element on close. Form validation on contact.html uses `aria-required`, `aria-describedby` linked to error message elements, and `role="alert"` on error spans so that screen reader users receive validation feedback without a page reload. Color contrast ratios for all text/background combinations meet WCAG AA minimums.

## Differentiation from Generic Legal Templates

Most legal website templates default to a formula: stock photo of a courthouse or gavel, blue/gray palette, a bulleted list of practice areas, and a phone number in the header. Sterling & Voss deliberately breaks from this in several ways. The off-white warm background and gold accent system create a palette that feels closer to boutique hospitality than to institutional law. The hero section on the homepage leads with an emotional positioning line ("Clarity in Your Most Difficult Moments") rather than a credentials list, addressing the visitor's emotional state before listing qualifications. Attorney bios are written in a narrative voice that reveals personality and client orientation, not just credentials. The gallery page treats the office as a differentiating asset and invites visitors into the space rather than hiding it. Flat-fee pricing and bilingual services are called out as USPs throughout every page rather than buried in an FAQ — because for the clients this firm serves, those details are often the deciding factor.
