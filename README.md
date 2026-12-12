# Alex & Jamie Wedding Invitation

A responsive, single-page wedding invitation built with plain HTML, CSS, and JavaScript. GitHub Actions deploys the site to GitHub Pages whenever changes are pushed to `main`.

## Personalize before sharing

Edit `index.html`, `styles.css`, and `script.js` to make the invitation yours:

- Replace **Alex & Jamie**, the date, venue, schedule, dress code, and RSVP deadline.
- Change the `data-wedding-date` value on `<body>` to your ceremony date and time in ISO 8601 format, including its timezone (for example `2027-07-18T16:00:00-04:00`). The countdown and calendar download use this value.
- Replace `rsvp@example.com` with the email address that should receive replies.
- Update the event summary and location in `script.js` to match your details.
- Replace the photo URLs in `styles.css` if you prefer different imagery.

The RSVP button opens an email draft; this static site does not collect or store guest responses.

## Publish with GitHub Pages

1. In the repository, open **Settings → Pages** and set the build and deployment source to **GitHub Actions**.
2. The workflow at `.github/workflows/pages.yml` deploys the site on the next push to `main` (or when manually run from the Actions tab).
3. Find the live URL under **Settings → Pages** or in the completed workflow's deployment environment.

Once published, share the live URL with your guests. The “Copy invitation link” button copies the current page address.
