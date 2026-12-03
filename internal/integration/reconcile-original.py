"""Reconcile allowlisted source code only. Never inspect environments or seed data."""
from pathlib import Path
import hashlib
import json
import re
import sys

target = Path(__file__).resolve().parents[2]
source = target.parent / "CURSO MAGIA AI STUDIO"
previous = json.loads((target / "internal/integration/almas-magia-provenance.json").read_text())
asset_map = {
    f["source"][6:]: f["destination"][6:]
    for f in previous["files"] if f["source"].startswith("public/")
}


def destination(rel):
    if rel.startswith("components/"):
        return rel.replace("components/", "components/almas/magia/", 1)
    if rel.startswith("lib/"):
        return rel.replace("lib/", "lib/almas/", 1)
    if rel.startswith("db/"):
        return rel.replace("db/", "db/almas/", 1)
    if rel == "app/page.tsx":
        return "app/sites/almas/magia-i/page.tsx"
    if rel == "app/globals.css":
        return "app/sites/almas/course.css"
    return rel.replace("app/", "app/sites/almas/", 1)


def adapt(text, rel):
    text = text.replace("@/lib/", "@/lib/almas/").replace("@/components/", "@/components/almas/magia/")
    text = re.sub(r"process\.env\.(?!NODE_ENV\b|ALMAS_)([A-Z_0-9]+)", r"process.env.ALMAS_\1", text)
    for old, new in asset_map.items():
        text = text.replace("/" + old, "/" + new).replace("public/" + old, "public/" + new)
    text = text.replace("/assets/arcanos/", "/assets/almas/ilustraciones/arcanos/")
    if rel.startswith("lib/"):
        text = text.replace("../app/", "../../app/sites/almas/").replace("../components/", "../../components/almas/magia/")
        text = re.sub(r"(['\"])components/", r"\1components/almas/magia/", text)
        text = re.sub(r"(['\"])app/", r"\1app/sites/almas/", text)
    if not rel.endswith(".test.ts"):
        text = text.replace('href="/"', 'href="/magia-i"').replace("href='/'", "href='/magia-i'")
        text = text.replace('href="/#', 'href="/magia-i#').replace("href='/#", "href='/magia-i#")
        text = text.replace('`${siteUrl}/#magiai`', '`${siteUrl}/magia-i#magiai`')
        text = text.replace('`${siteUrl}/#inscripcion`', '`${siteUrl}/magia-i#inscripcion`')
    return text


files = []
for folder, extensions in [("app", {".ts", ".tsx", ".css", ".svg"}), ("components", {".tsx"}), ("lib", {".ts"}), ("db", {".sql"})]:
    for path in sorted((source / folder).rglob("*")):
        if path.is_file() and path.suffix in extensions and "seed" not in path.name.lower():
            files.append(path)

tests_only = "--tests" in sys.argv
if tests_only:
    files = [p for p in files if p.name.endswith(".test.ts")]

records = []
for path in files:
    rel = path.relative_to(source).as_posix()
    dest = destination(rel)
    raw = path.read_bytes()
    text = adapt(raw.decode(), rel)
    if rel in {"app/layout.tsx", "app/globals.css"}:
        continue  # Separate explicit adapters preserve nested-layout and CSS boundaries.
    output = target / dest
    output.parent.mkdir(parents=True, exist_ok=True)
    output.write_text(text)
    records.append({"source": rel, "destination": dest, "sourceSha256": hashlib.sha256(raw).hexdigest(), "integratedSha256": hashlib.sha256(output.read_bytes()).hexdigest()})

if not tests_only:
    active = {r["destination"] for r in records}
    archived = []
    for folder in ["lib/almas", "components/almas/magia", "app/sites/almas/admin", "app/sites/almas/api"]:
        for path in sorted((target / folder).rglob("*")):
            rel = path.relative_to(target).as_posix()
            if path.is_file() and path.suffix in {".ts", ".tsx"} and rel not in active:
                archive = target / "internal/integration/github-only" / (rel + ".txt")
                archive.parent.mkdir(parents=True, exist_ok=True)
                path.rename(archive)
                archived.append({"previousDestination": rel, "archive": archive.relative_to(target).as_posix()})
    (target / "internal/integration/original-canonical-provenance.json").write_text(json.dumps({
        "canonicalSource": str(source),
        "sourcePolicy": "Original source untouched; active code is adapted, not byte-identical.",
        "files": records,
        "archivedGithubOnly": archived,
        "adaptations": ["Namespaced imports and test fixture paths", "ALMAS_* environment isolation, NODE_ENV unchanged", "Existing brand asset mapping; current imported illustrations retained", "Course navigation /magia-i; historical analytics / supported", "Nested layout uses div, Manrope and original metadata", "Original module CSS scoped to .almas-magia", "Original Meta suspension and explicit own-analytics opt-in preserved", "Git additive migration 015 retained without execution"]
    }, indent=2) + "\n")
print(f"Imported {len(records)} canonical {'test' if tests_only else 'code and test'} files.")
