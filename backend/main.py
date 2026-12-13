import json
import mimetypes
import os
import re
import sqlite3
import uuid
from contextlib import closing
from html import escape
from pathlib import Path

from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException, Request, UploadFile, Form
from fastapi.responses import HTMLResponse, Response, FileResponse
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel, ConfigDict, Field, field_validator

ROOT = Path(__file__).resolve().parents[1]
load_dotenv(ROOT / ".env")
DIST = ROOT / "dist"
DB = ROOT / os.getenv("DATABASE_PATH", "private/leads.sqlite3")
URL = os.getenv("SITE_URL", "https://www.skyvaultsitsolutions.com").rstrip("/")
catalog = json.loads((DIST / "routes.json").read_text(encoding="utf8"))
pages = catalog["pages"]
template = (DIST / "index.html").read_text(encoding="utf8")
app = FastAPI(docs_url=None, redoc_url=None, openapi_url=None)
mimetypes.add_type("image/webp", ".webp")
app.mount("/assets", StaticFiles(directory=DIST / "assets"), name="assets")


class Enquiry(BaseModel):
    model_config = ConfigDict(str_strip_whitespace=True, extra="forbid", str_min_length=1, str_max_length=120)
    name: str
    company: str
    email: str = Field(max_length=254, pattern=r"^[^\s@]+@[^\s@]+\.[^\s@]+$")
    phone: str = Field(max_length=24, pattern=r"^\+?[0-9 ()-]+$")
    service: str
    budget: str
    timeline: str
    requirements: str = Field(min_length=10, max_length=3000)

    @field_validator("phone")
    @classmethod
    def check_phone(cls, v):
        if not 7 <= len(re.sub(r"\D", "", v)) <= 15:
            raise ValueError("Invalid phone number")
        return v

    @field_validator("service", "budget", "timeline")
    @classmethod
    def check_options(cls, v, info):
        if v not in catalog[info.field_name + "s"]:
            raise ValueError("Invalid option")
        return v


@app.post("/api/enquiries", status_code=201)
def submit(data: Enquiry):
    reference = uuid.uuid4().hex
    try:
        DB.parent.mkdir(mode=0o700, parents=True, exist_ok=True)
        with closing(sqlite3.connect(DB, timeout=5)) as db, db:
            db.execute("""CREATE TABLE IF NOT EXISTS enquiries(
             id TEXT PRIMARY KEY, created_at TEXT DEFAULT CURRENT_TIMESTAMP,
             name TEXT, company TEXT, email TEXT, phone TEXT, service TEXT,
             budget TEXT, timeline TEXT, requirements TEXT)""")
            db.execute("""INSERT INTO enquiries(id,name,company,email,phone,service,budget,timeline,requirements)
             VALUES(:id,:name,:company,:email,:phone,:service,:budget,:timeline,:requirements)""",
                       dict(id=reference, **data.model_dump()))
    except (OSError, sqlite3.Error) as error:
        raise HTTPException(503, "Unable to store enquiry") from error
    return {"id": reference}


MAX_PDF = 5 * 1024 * 1024


@app.middleware("http")
async def limit_requests(request: Request, call_next):
    if request.method == "POST" and request.url.path.startswith("/api/"):
        maximum = MAX_PDF + 65536 if request.url.path == "/api/applications" else 32768
        length = request.headers.get("content-length", "")
        if not length.isdigit() or int(length) > maximum:
            return Response(status_code=413)
    return await call_next(request)


@app.post("/api/applications", status_code=201)
def apply(resume: UploadFile, name: str = Form(max_length=120),
          email: str = Form(max_length=254), phone: str = Form(max_length=24),
          track: str = Form(), note: str = Form(max_length=2000),
          consent: str = Form()):
    name, email, phone, note = (s.strip() for s in (name, email, phone, note))
    if (not name or not re.fullmatch(r"[^@\s]+@[^@\s]+\.[^@\s]+", email)
            or not re.fullmatch(r"\+?[0-9 ()-]+", phone)
            or not 7 <= len(re.sub(r"\D", "", phone)) <= 15
            or track not in ("Internship", "Freelance") or len(note) < 10
            or consent != "yes"):
        raise HTTPException(422, "Invalid application")
    pdf = resume.file.read(MAX_PDF + 1)
    if len(pdf) > MAX_PDF:
        raise HTTPException(413, "File too large")
    if (not (resume.filename or "").lower().endswith(".pdf")
            or not pdf.startswith(b"%PDF-") or not pdf.rstrip().endswith(b"%%EOF")
            or b"startxref" not in pdf):
        raise HTTPException(422, "PDF required")
    reference = uuid.uuid4().hex
    try:
        DB.parent.mkdir(mode=0o700, parents=True, exist_ok=True)
        with closing(sqlite3.connect(DB, timeout=5)) as db, db:
            db.execute("""CREATE TABLE IF NOT EXISTS applications(
             id TEXT PRIMARY KEY, created_at TEXT DEFAULT CURRENT_TIMESTAMP,
             name TEXT, email TEXT, phone TEXT, track TEXT, note TEXT,
             consent TEXT, resume BLOB NOT NULL)""")
            db.execute("""INSERT INTO applications
             (id,name,email,phone,track,note,consent,resume) VALUES(?,?,?,?,?,?,?,?)""",
                       (reference,name,email,phone,track,note,consent,pdf))
    except (OSError, sqlite3.Error) as error:
        raise HTTPException(503, "Unable to store application") from error
    return {"id": reference}


@app.get("/logo.svg")
def logo():
    return FileResponse(DIST / "logo.svg")


@app.get("/robots.txt")
def robots():
    return Response(f"User-agent: *\nDisallow: /api/\nSitemap: {URL}/sitemap.xml\n", media_type="text/plain")


@app.get("/sitemap.xml")
def sitemap():
    entries = "".join(f"<url><loc>{escape(URL + path)}</loc></url>" for path in pages)
    return Response(f'<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">{entries}</urlset>',
                    media_type="application/xml")


@app.get("/{route:path}")
def site(route: str):
    path = "/" + route
    page = pages.get(path)
    if not page:
        return HTMLResponse(template.replace("</head>", '<meta name="robots" content="noindex"></head>'), 404)
    title, desc = escape(page["title"]), escape(page["desc"])
    canonical = escape(URL + path)
    org = {"@context": "https://schema.org", "@type": "Organization", "name": "SkyVaults IT Solutions",
           "url": URL, "logo": URL + "/logo.svg", "telephone": "+919345134420",
           "email": "skyvaultsdevelopments@gmail.com"}
    tags = f"""<title>{title}</title><meta name="description" content="{desc}">
    <link rel="canonical" href="{canonical}"><meta property="og:url" content="{canonical}">
    <meta property="og:type" content="website"><meta property="og:title" content="{title}">
    <meta property="og:description" content="{desc}"><meta property="og:image" content="{escape(URL)}/logo.svg">
    <script type="application/ld+json">{json.dumps(org)}</script>"""
    if path.startswith("/services/"):
        service = {"@context": "https://schema.org", "@type": "Service", "provider": org,
                   "name": page["title"].split(" | ")[0], "description": page["desc"]}
        tags += f'<script id="service-schema" type="application/ld+json">{json.dumps(service)}</script>'
    return HTMLResponse(template.replace("<title>SkyVaults IT Solutions</title>", tags))

