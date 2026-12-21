# Publish CineVanta on GitHub — beginner guide

No Git commands, terminal, API key or paid ChatGPT subscription are needed for the public website.

## 1. Create your repository

1. Sign in at https://github.com.
2. Open https://github.com/new.
3. Repository name: `CineVanta`.
4. Description: A student learning project exploring product design, web coding and automation through AI-assisted development.
5. Choose **Public**.
6. Leave the optional README, gitignore and license settings off. This package already includes a README and gitignore, and no reuse license has been selected.
7. Select **Create repository**.

## 2. Upload the public files

1. Extract the ZIP marked UPLOAD TO GITHUB.
2. Open the extracted **CineVanta** folder, not the private backup.
3. On the new repository page, select **uploading an existing file**. If the repository has files already, use **Add file → Upload files**.
4. Drag the contents of the CineVanta folder into the upload area, keeping folders intact.
5. Confirm that index.html and README.md are at the top level, alongside styles.css and app.js — not inside another CineVanta folder.
6. Select **Commit changes**.

You can upload files in one batch (easiest) or use the following groups. For each batch, commit the changes before uploading the next group.

| Group | Files and folders |
| --- | --- |
| 1 — HTML | index.html, tickets.html |
| 2 — CSS | styles.css, operations.css |
| 3 — JavaScript | app.js, demo-data.js, demo-booking.js, tickets.js |
| 4 — Media | assets folder (keep its subfolders) |
| 5 — Documentation | README.md and docs folder |
| 6 — Tests and preferences | tests folder, .github folder, .gitignore, .nojekyll |

Do not upload either ZIP itself. Keep the private archive on your own computer or in your private backup storage.

## 3. Make the website live

1. Open your CineVanta repository.
2. Click **Settings → Pages**.
3. Under Build and deployment, select **Deploy from a branch**.
4. Choose **main**, then **/(root)** and **Save**.
5. Wait for the deployment, then refresh the Pages settings.
6. Copy the displayed live website URL. It normally looks like `https://YOUR-GITHUB-USERNAME.github.io/CineVanta/`.

Use the live URL GitHub gives you (not the example). In the repository's About section, click the gear icon and paste the URL into Website. You can also edit README.md and add the actual link.

## 4. Check and share

- Open the live link in your browser, test the movie cards, filter, sample seat booking and ticket cancellation.
- Review the site on a phone as well.
- The optional Actions workflow checks the JavaScript and simulated booking rules. If it is enabled, check the Actions tab after the upload.
- Share the live Pages URL and repository URL in your LinkedIn project post.

## What stays private?

Passwords, API keys (digital access passwords), database files, admin code, private configuration and server code must not be uploaded with this project. The public package is self-contained and does not require credentials.

GitHub Pages hosts static websites. The public demo uses fictional records saved temporarily in the browser and has no real payments or reservations. Hosting the private full-stack prototype would require a separate secure server and database later.

Official help:
- https://docs.github.com/en/repositories/working-with-files/managing-files/adding-a-file-to-a-repository
- https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site
