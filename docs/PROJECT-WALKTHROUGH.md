# Project walkthrough

## 1. Purpose and scope

**CineVanta** is a fictional cinema booking learning project by Muhammad Ali. The objective is to study the relationship between product design, frontend development, data-driven behaviour and automation. The main website concept is a premium movie discovery and ticket reservation journey. It is not affiliated with a real cinema or a production booking service.

[Public edition source overview](../README.md#source-code) · [Design notes](DESIGN-NOTES.md)

| Edition | Purpose | Included |
| --- | --- | --- |
| Public learning repository | Demonstrate and study the design and coding concepts | Static frontend, fictional movie data, local booking simulation, tickets, testing, documentation |
| Separate full-stack prototype | Explore how a real cinema operations workflow might be implemented | Server, database-backed reservation logic, administrative operations and recurring scheduling; not distributed in this public repository |

The public edition uses original demo artwork in place of actual movie posters and trailers. It does not request the private backend or collect personal details, authentication or payments.

## 2. Product design

### User journey

1. Browse the hero, Now Showing and Coming Soon sections.
2. Use search or genre and language filters to narrow the catalogue.
3. Choose cinema and date in the quick booking form or the illustrative location map.
4. Select an available sample showtime, then seats.
5. Review the calculated sample total and confirm a fictional reservation.
6. View the demo ticket history and cancel the reservation if needed.

### Visual design and UX decisions

| Decision | Implementation and reason |
| --- | --- |
| Cinema-inspired visual identity | Dark background `#090a0d`, panels `#15171b`, bright text `#f5f5f6`, red accent `#d71941` and hover accent `#ef2148`; direct attention to the primary action. |
| Typography | Manrope is used for body text; Space Grotesk for headings. Local licensed font files remove reliance on remote loading. |
| Responsive hierarchy | CSS Grid, Flexbox, a max-width content container, responsive media queries and deliberate spacing group related content. |
| Movie artwork | Portrait posters keep a consistent 540×800 source aspect; widescreen banners use 1600×900 source images. CSS fits the media inside the approved page layout. |
| Navigation and interaction | Transparent-to-solid header, anchor navigation, carousel controls, filter controls, modal detail and booking flows, touch-friendly movie cards. |
| Accessibility considerations | Semantic elements, accessible labels, button controls, focus handling, sufficient text contrast as a design aim, and reduced-motion-aware carousel behaviour; further manual accessibility testing is necessary. |

### Main sections and responsibilities

| Section | Role |
| --- | --- |
| Header and hero | Orient visitors and highlight a featured movie |
| Quick booking | Short path to available showtimes |
| Now Showing and Coming Soon | Help users discover current and upcoming fictional releases |
| Cinema journal and experience | Add editorial context and represent the cinema experience |
| Tickets and pricing | Explain illustrative ticket rates |
| Cinema selection | Demonstrate selecting fictional locations on a schematic map |
| Booking dialogs and My tickets | Demonstrate the complete local reservation lifecycle |

## 3. Public frontend architecture

```mermaid
flowchart TD
    Browser[Browser] --> Page[index.html / styles.css]
    Page --> UI[app.js: DOM and events]
    UI --> Data[demo-data.js: fictional catalogue]
    UI --> Simulation[demo-booking.js: local rules]
    Simulation --> Session[Browser session storage]
    Tickets[tickets.html / tickets.js] --> Simulation
    Checks[Node assertions] --> Data
    Checks --> Simulation
```

The page uses vanilla JavaScript, rather than a frontend framework. HTML describes the semantic page structure. CSS handles styling and responsive layouts. JavaScript reads local movie records and updates the Document Object Model (DOM), including search results, filters and booking steps. The booking module is independent of the UI so the simulated rules can be tested with Node.js.

No installation of dependencies or compilation of the website is necessary. All media resources are local to this repository. The public app uses a restrictive content security policy (`connect-src 'none'`), relative file references and no backend requests. The learning copy's data and session storage are not an authoritative database.

## 4. Coding walkthrough

| File | Main concepts to study |
| --- | --- |
| `index.html` | HTML sections, forms, semantic controls, labels, modal dialog and asset paths |
| `styles.css` | CSS custom properties, cascade, responsive breakpoints, Grid/Flexbox, visual states, typography and animation |
| `demo-data.js` | Arrays, objects, factory functions and reusable local data |
| `app.js` | DOM selection, event delegation, filtering and mapping arrays, rendering from state, dynamic UI and timers |
| `demo-booking.js` | Input validation, deterministic sample schedules, price calculations, seat conflicts and session storage |
| `tickets.js` | Displaying reservation records, cancellation, escaping rendered text |
| `tests/demo.test.mjs` | Assertions, simulated storage, expected outcomes and negative tests |
| `.github/workflows/checks.yml` | Events, read-only permissions, a test job and repeatable validation |

See the [study guide](STUDY-GUIDE.md) for small code examples and exercises that connect each concept to the actual source files.

## 5. Automation concepts

Automation means making repeated actions happen according to rules instead of entering or processing them by hand. The public edition demonstrates this idea with fictional information:

| Trigger | Automatic action | Result |
| --- | --- | --- |
| Select a movie, cinema and date | Generate four sample showtime records | Repeatable schedule for that selection |
| Open a showtime | Build 5 rows × 8 seats and mark sample occupied seats | 40 seats with availability information |
| Select one or more seats | Calculate count × show price | Updated sample total |
| Confirm a reservation | Validate selected seats, reject invalid or occupied seats, generate a demo reference | A record saved in the current browser session |
| Cancel a reservation | Change the state to cancelled and recompute occupied seats | Previously selected seats can be chosen again in the same session |
| Push code or open a pull request | Optional GitHub Actions workflow runs static syntax and logic checks | A repeatable validation result in the repository's Actions tab |

The public data simulation is triggered by interaction, not by a real cinema scheduler or a background task running on the internet. The separate full-stack learning prototype explored database persistence, server-side access control, recurring schedule templates and admin operations. A production service would require verified cinema data and schedules, strong authentication and authorization, concurrency-safe persistence, payment provider integration, notification consent and extensive security testing.

## 6. Development and revision process

- **Problem definition:** Identify the core cinema discovery and booking journey.
- **Design direction:** Establish brand identity, dark theme, readable fonts, cinematic media and composition.
- **UI iterations:** Refine the header, banner sizing, cards, filters, spacing, journal, pricing and location sections based on visual review.
- **Implementation:** Connect the visible interface to data and booking rules, using JavaScript events and state.
- **Automation exploration:** Define repeatable schedules, totals, seat constraints and reservation transitions; explore a fuller backend separately.
- **Public/private separation:** Retain the public concepts and code while removing the actual operational backend, deployment configuration and records.
- **Documentation and checks:** Add a README, learning notes, local tests and an optional CI workflow so the project can continue to be studied and improved.

Design requirements and reviews were directed by Muhammad Ali; implementation and written documentation were developed with AI assistance. This document describes the actual project scope and learning objectives. It does not assert that the student wrote every module unaided or completed a production security audit.

## 7. Testing and limitations

Run `node tests/demo.test.mjs`. The script tests the fictional catalogue and assets, valid and invalid show requests, sample seat availability, rejection of occupied/invalid/repeated seats, reservation totals, cancellation, local resource references and absence of private implementation files and production endpoints. JavaScript syntax can also be checked with `node --check app.js` (and the other JavaScript files).

The tests assess demo logic and code scope, not all browser, device, accessibility or security behaviour. Full visual browser testing was unavailable in the packaging environment. Before sharing a Pages link, manually review on desktop and mobile, test the movie filters, try a complete reservation and cancellation, and inspect the repository's contents. The CI workflow has been provided but has not been run on GitHub yet.

Key boundaries: no real tickets, payments, email delivery, authentication, personal data, multi-user inventory, live cinema feeds or production automation. The location map is illustrative and not for navigation. The public artwork and preview use generated fictional media; font licenses are included. The private full-stack prototype and public GitHub Pages website are different editions.

## 8. Future learning opportunities

- Refactor large UI functions into smaller, readable modules while maintaining the current design.
- Practice accessibility with keyboard-only testing and screen readers.
- Add unit tests for date handling and browser end-to-end tests for the entire reservation journey.
- Learn relational database design using an isolated mock database with invented data.
- Understand API authentication, authorization, secure configuration and deployment in a private sandbox.
- Explore reliable scheduling, reservations under concurrent use and integrations only in appropriately authorized test environments.

The goal is to keep improving understanding of design, development and automation rather than claim commercial readiness.
