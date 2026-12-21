# Learn from the actual code

Use this guide alongside the public project files. Each section illustrates a concept already present in the code, then gives a small practice task you can perform in a separate local copy without changing the portfolio site. The examples are shortened or reformatted for explanation; use the linked files for the full implementation.

## 1. HTML: structure before styling

Read [`index.html`](../index.html). A page is divided into a header, main sections, forms and dialogs. The quick booking form provides labels for movie, cinema and date, which JavaScript populates from the sample catalogue.

**Practice:** locate the quick booking form, explain what its three select elements do, then create a simple HTML form of your own.

## 2. CSS: build a coherent visual system

Read [`styles.css`](../styles.css). Colour and typography are defined as reusable custom properties:

```css
:root {
  --bg: #090a0d;
  --surface: #15171b;
  --red: #d71941;
  --white: #f5f5f6;
  --font: Manrope, Arial, sans-serif;
}
```

**Practice:** change the red accent in a local experimental copy and observe which controls inherit the change. Inspect the media queries and explain how the desktop layout becomes mobile-friendly.

## 3. JavaScript: represent a movie as an object

Read [`demo-data.js`](../demo-data.js). Data is separated from the visual markup. Example of the shape of a fictional record:

```js
const film = {
  id: 'nightfall',
  title: 'Nightfall: Afterlight',
  genre: 'Action · Sci-fi',
  lang: 'English',
  now: true,
  poster: 'assets/poster-nightfall.jpg'
};
```

Read [`app.js`](../app.js) to see how the movie array is filtered and transformed into cards. The method `movies.filter(m => m.now)` selects only movies marked as currently showing.

**Practice:** inspect a record for an upcoming film and predict which section will show it. Add a new fictional record in a local copy using an original asset, then verify the result visually.

## 4. JavaScript: events, state and rendering

The app tracks the current city, selected filters, selected hero slide and booking state. Buttons, forms and other controls listen for events; when the state changes, the relevant section renders again.

**Practice:** find `renderNow`, `renderCinemaSelect`, `setHero` and the event listeners in `app.js`. Draw the journey from a button click to an updated DOM element. Try a filter and explain why other items disappear.

## 5. Automation: use rules instead of repeating entries

Read [`demo-booking.js`](../demo-booking.js). Four example times are turned into show records using an array mapping function. The code generates seat names using the number of rows and columns:

```js
const seatsFor = show => Array.from(
  { length: show.rows * show.cols },
  (_, i) => String.fromCharCode(65 + Math.floor(i / show.cols))
    + (i % show.cols + 1)
);
```

For 5 rows and 8 columns, this creates 40 seat labels, from A1 through E8. A reservation total uses `show.price * selected.length`. The booking module checks that the chosen seats exist, are unique, do not exceed the allowed count and are not already allocated within the sample session.

**Practice:** predict the number of seats for different dimensions. Change a sample show price in your local experimental copy and verify the totals. Try selecting an occupied seat and explain why it is unavailable. Cancel a demo reservation and observe the state update.

## 6. Storage and separation

The public example stores a fictional ticket record in `sessionStorage`. This is browser-local, session-scoped storage, not a secure or shared server database. It is sufficient for the demo interface and does not require an account, personal details or payment data.

**Practice:** inspect only your local demo session in browser developer tools. Refresh the page, open My tickets, cancel a demo ticket and view the change. Explain why a multi-user cinema business needs a real database and server-side verification rather than relying on browser state.

## 7. Automated checks

Run the following commands from the repository root with Node.js installed:

```sh
node --check app.js
node tests/demo.test.mjs
```

[`tests/demo.test.mjs`](../tests/demo.test.mjs) evaluates the local modules with a simulated storage implementation and confirms expected results. For instance, the test checks there are four generated shows and that a seat already reserved is rejected. The [`checks.yml`](../.github/workflows/checks.yml) workflow automates repeatable syntax and logic checks on changes using read-only repository permissions.

**Practice:** write a new assertion for a sensible booking edge case, run the tests and explain the result. On GitHub, open the Actions tab after uploading if workflows are enabled. A passing test does not establish that all application security or visual behaviour is correct.

## 8. Explain this project confidently

A concise portfolio or interview explanation:

> CineVanta is a student learning project exploring the design and development of a premium cinema booking experience. I defined the design direction and revised the interface through multiple iterations, using AI-assisted coding to build and study an interactive prototype. The public edition demonstrates HTML, CSS, JavaScript, data-driven interfaces, seat-selection rules, local reservation state and automated checks. I kept real operational code and sensitive system details separate, so the public repository is an independent demo rather than a live ticketing system.

Use these questions to check your understanding, not as a script to memorize:

1. Why is the movie catalogue separate from the UI?
2. How does responsive CSS adapt the website to smaller screens?
3. What triggers the showtime generator and total calculation?
4. Why is browser session storage unsuitable for real reservations across customers?
5. What do the automated tests verify, and what do they not verify?
6. Why should secrets, customer records and operational access stay outside public source control?

## 9. Publishing checklist

- [ ] Preview the public website locally on desktop and mobile.
- [ ] Try the search, filters, map selection, booking and cancellation.
- [ ] Review the README and confirm the description reflects your own experience.
- [ ] Upload only the public repository files, keeping the private full-stack archive separate.
- [ ] Review the published files, then enable GitHub Pages using the [setup guide](GITHUB-SETUP.md).
- [ ] If GitHub Actions is enabled, review the check result after the first push.
- [ ] Share the repository link and public Pages link, clearly identifying it as a learning prototype.
