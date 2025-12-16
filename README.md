# Portfolio

This is a simple one-page portfolio.

How to view locally:

1. Open `index.html` in your browser (double-click or use "Open File").
2. Or run a static file server, for example with Python:

```bash
# Python 3
python -m http.server 8000
# Then open http://localhost:8000
```

Files:
- `index.html` — main page
- `style.css` — styles
- `script.js` — small interactive behavior
 - `script.js` — small interactive behavior

Customize the content (name, projects, links) and replace placeholder data with your real projects.

Resume:
- A placeholder `resume.pdf` has been added. Replace `resume.pdf` with your actual PDF to enable downloads from the site.

Contact form (email delivery):
- This site uses FormSubmit (formsubmit.co) to deliver contact form submissions to an email address.
- The contact form is configured to send messages to `sivavarshinivijayakumar@gmail.com`.
- On first use FormSubmit will send a confirmation email to that address — the recipient must click the confirmation link before messages are delivered.
- If you prefer a different service (EmailJS, a server-side endpoint, or a backend), replace the `action` on the form in `index.html`.

Privacy & hosting note:
- For redirects after submit to work (`_next`), host the site on a public URL (GitHub Pages or similar). Local `file://` previews cannot be redirected by FormSubmit.