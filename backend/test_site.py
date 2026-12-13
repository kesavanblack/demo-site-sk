import sqlite3
import tempfile
from pathlib import Path
from unittest.mock import patch
from fastapi.testclient import TestClient
from backend import main

client = TestClient(main.app)
with tempfile.TemporaryDirectory() as folder, patch.object(main, "DB", Path(folder)/"test.sqlite3"):
    for path, page in main.pages.items():
        response = client.get(path)
        assert response.status_code == 200 and main.escape(page["title"]) in response.text
        assert main.URL + path in client.get("/sitemap.xml").text
    assert client.get("/missing").status_code == 404
    assert client.get("/logo.svg").status_code == 200
    # Verify the production bundle, including lazy routes. The phone and diagrams render inline.
    for asset in (main.DIST / "assets").iterdir():
        result = client.get("/assets/" + asset.name)
        assert result.status_code == 200 and result.content == asset.read_bytes()
        if asset.suffix == ".css":
            assert result.headers["content-type"].startswith("text/css")
    data = dict(name="Example", company="Test", email="test@example.org", phone="+91 12345 67890",
                service=main.catalog["services"][0], budget=main.catalog["budgets"][0],
                timeline=main.catalog["timelines"][0], requirements="Test only, no contact.")
    for field in data:
        assert client.post("/api/enquiries", json={**data,field:" "}).status_code == 422, field
    response = client.post("/api/enquiries", json=data)
    assert response.status_code == 201, response.text
    db = sqlite3.connect(main.DB)
    assert db.execute("SELECT id,requirements FROM enquiries").fetchall() == [(response.json()["id"],data["requirements"])]
    application = dict(name="Example", email="test@example.org", phone="9876543210",
                       track="Internship", note="Sample availability", consent="yes")
    # A one-page PDF generated entirely in memory.
    pdf = b"%PDF-1.4\n"
    offsets = []
    for number, content in enumerate([b"/Type /Catalog /Pages 2 0 R",
                                      b"/Type /Pages /Kids [3 0 R] /Count 1",
                                      b"/Type /Page /Parent 2 0 R /MediaBox [0 0 500 800]"], 1):
        offsets.append(len(pdf))
        pdf += str(number).encode() + b" 0 obj\n<<" + content + b">>\nendobj\n"
    start = len(pdf)
    pdf += b"xref\n0 4\n0000000000 65535 f \n"
    pdf += b"".join(f"{offset:010d} 00000 n \n".encode() for offset in offsets)
    pdf += f"trailer\n<< /Size 4 /Root 1 0 R >>\nstartxref\n{start}\n%%EOF".encode()

    def upload(contents=pdf, **changes):
        return client.post("/api/applications", data={**application, **changes},
                           files={"resume": ("sample.pdf", contents, "application/pdf")})

    for track in ["Internship", "Freelance"]:
        result = upload(track=track)
        assert result.status_code == 201, result.text
        saved = db.execute("SELECT track,resume FROM applications WHERE id=?", (result.json()["id"],)).fetchone()
        assert saved == (track, pdf)
    assert upload(track="Permanent").status_code == 422
    assert upload(consent="no").status_code == 422
    assert upload(b"Not a PDF").status_code == 422
    assert upload(pdf + bytes(main.MAX_PDF)).status_code == 413
    assert db.execute("SELECT count(*) FROM applications").fetchone()[0] == 2
    db.close()
    with patch.object(main, "DB", Path(folder)):
        assert upload().status_code == 503
        assert client.post("/api/enquiries", json=data).status_code == 503
print(len(main.pages), "routes, sitemap, validation, SQLite, both tracks, upload limits and failed writes passed")
