# SkyVaults IT Solutions

React, Vite, React Router, Framer Motion and Lucide with a FastAPI server and SQLite. The compiled site in dist is included. Always serve with FastAPI for the enquiry API and metadata.

## Quick start on Windows

Use Python 3.10 or newer. Open PowerShell in the extracted directory.

```powershell
python -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
Copy-Item .env.example .env
.\.venv\Scripts\python.exe -m backend.test_site
.\Start-SkyVaults.cmd
```

Open http://127.0.0.1:8000 in your browser. Keep the terminal open. Press Ctrl+C to stop. If Python dependencies are already installed, double-click Start-SkyVaults.cmd directly.

## Edit and rebuild

Use Node 22.12+ or 24. The prebuilt site can run without Node. Edit the catalogue, supported services, portfolio examples and industries in src/data.js. Edit navigation, company social links and photo sources in src/shared.jsx. Public assets include the existing logo.svg. Restart FastAPI after each production build because it reads dist/routes.json and index.html at startup.

```powershell
npm.cmd install
npm.cmd run build
python -m uvicorn backend.main:app --port 8000
```

In another terminal, run npm.cmd run dev for hot reload. Vite forwards /api to port 8000. Changes to budgets, timelines or service names require rebuilding the catalogue and restarting FastAPI. The Vite preview command alone has no backend.

## Enquiries

POST /api/enquiries accepts JSON with name, company, email, phone, service, budget, timeline and requirements. A successful commit returns HTTP 201 and an opaque reference. Invalid requests return 422. A failed write returns 503. No notification email is sent. Send Enquiry validates all eight fields and opens a WhatsApp draft addressed to +91 93451 34420. The visitor must press Send in WhatsApp. This route does not store the draft on the server. Request a callback instead uses the database endpoint described above.

## Career applications

The Careers and Internships pages collect interest only. There are no advertised vacancies. POST /api/applications accepts multipart form fields name, email, phone, track (Internship or Freelance), note, consent (yes) and resume (PDF up to 5 MiB). The server checks file extension, size and PDF markers. This does not scan for malware. Configure your proxy to forward Content-Length and allow up to 6 MiB. Rate-limit both POST endpoints.

Applications and PDF bytes are saved together in the applications table of the same private database. There is no public download route or email notification. In an authorised local SQLite viewer run the query below, then export the selected resume BLOB to a PDF in a private directory. Scan files before opening. Restrict access, agree on a retention period and remove expired applications, including backup copies as appropriate.

```sql
SELECT id, created_at, name, email, phone, track, note, length(resume) AS bytes
FROM applications ORDER BY created_at DESC;
```

## Interface checks

After building and installing development dependencies run node check.cjs. This runs the compiled UI in a simulated DOM, intercepts the WhatsApp destination without contacting anyone and checks service workflows and career navigation. Test on real devices before launch.

The database is created on the first successful write. Use a trusted local SQLite viewer to open private/leads.sqlite3 or the configured DATABASE_PATH. Run the following query to check new leads privately.

```sql
SELECT * FROM enquiries ORDER BY created_at DESC LIMIT 50;
```

There is no public read endpoint. Keep the database and backups outside the web root. Restrict access to the team handling enquiries and set a retention schedule. The automated test uses a temporary database.

## Production deployment

The homepage phones, architecture diagram and service workflows are rendered locally with React, SVG and CSS. The data in the phone and portfolio interfaces is illustrative. The original handset.svg and continuum.webp are unused design sources. Sections reveal once on viewport entry. Cards sharing a row have a short stagger, while each new row starts immediately. Scroll-linked depth uses native CSS view timelines where supported. Animated hover feedback is limited to primary buttons and service arrows on fine pointers. Reduced motion disables these animations.

1. Use a single persistent Linux or Windows host with Python. Copy the backend, dist and requirements.txt together. Keep .env private. Set SITE_URL to the public HTTPS origin and DATABASE_PATH to a writable absolute path on a persistent volume. Keep the SQLite file on the same host as the server.
2. Install requirements in a virtual environment. From the project root run python -m backend.test_site and then python -m uvicorn backend.main:app --host 127.0.0.1 --port 8000 through a supervised service with restart enabled.
3. Configure a TLS reverse proxy for all routes, including /assets and /api. Limit request sizes and rate-limit POST /api/enquiries. Only expose the proxy. Back up SQLite regularly and test restoration. Avoid ephemeral serverless storage.
4. Verify /robots.txt, /sitemap.xml, direct service URLs, the 404 status, phone, social profiles, WhatsApp drafts and the full enquiry workflow on staging. Check mobile and desktop layouts and run Lighthouse before launch.
5. Confirm the business contact information, social handles, policy text, supported technologies and photography rights. The site uses remote Unsplash photos, Google Fonts and jsDelivr icons. Host approved images locally for deployments without external access. Concept screens use illustrative sample data. Only add published client material and testimonials with approval.

