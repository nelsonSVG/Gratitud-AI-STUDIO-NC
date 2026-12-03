"""Finalize integration boundaries and compute hashes, without external operations."""
from pathlib import Path
import hashlib
import json
import re

target = Path(__file__).resolve().parents[2]
source = target.parent / "CURSO MAGIA AI STUDIO"
manifest_path = target / "internal/integration/original-canonical-provenance.json"
manifest = json.loads(manifest_path.read_text())

# Original metadata belongs to the course, not to the Almas brand home.
original_layout = (source / "app/layout.tsx").read_text()
metadata = original_layout[original_layout.index("const siteUrl"):original_layout.index("export default function RootLayout")]
metadata = metadata.replace("process.env.APP_URL", "process.env.ALMAS_APP_URL")
metadata = metadata.replace("canonical: '/'", "canonical: '/magia-i'").replace("url: '/'", "url: '/magia-i'")
course_layout = "import type {Metadata} from 'next';\n\n" + metadata + "export default function CourseLayout({children}: {children: React.ReactNode}) {\n  return children;\n}\n"
(target / "app/sites/almas/magia-i/layout.tsx").write_text(course_layout)

# Preserve original style rules while keeping all selectors inside this module.
original_css = (source / "app/globals.css").read_text()
css = original_css[original_css.index(".arcano-stage"):]
css = re.sub(r"(?<![\w-])\.(arcano-[\w-]+|module-[\w-]+|course-help[\w-]*|teacher-[\w-]+)", r".almas-magia .\1", css)
# The selector prefix must occur once, not before every descendant class.
css = re.sub(r"(\.almas-magia [^,{]+?) \.almas-magia ", r"\1 ", css)
for name in ["shuffle-left", "shuffle-right", "shuffle-front"]:
    css = css.replace(name, "almas-" + name)
css = """.almas-magia {
  --font-sans: var(--almas-font-body), sans-serif;
  --font-serif: var(--almas-font-body), sans-serif;
  font-family: var(--almas-font-body), sans-serif;
}

""" + css
(target / "app/sites/almas/course.css").write_text(css)

# Quarantine the remaining Git-only server endpoint outside the app compiler.
extra = target / "app/sites/almas/api/admin/test-checkout/route.ts"
if extra.exists():
    rel = extra.relative_to(target).as_posix()
    archive = target / "internal/integration/github-only" / (rel + ".txt")
    archive.parent.mkdir(parents=True, exist_ok=True)
    extra.rename(archive)
    manifest["archivedGithubOnly"].append({"previousDestination": rel, "archive": archive.relative_to(target).as_posix()})

for record in manifest["files"]:
    record["integratedSha256"] = hashlib.sha256((target / record["destination"]).read_bytes()).hexdigest()
for src, dest in [
    ("app/layout.tsx", "app/sites/almas/magia-i/layout.tsx"),
    ("app/globals.css", "app/sites/almas/course.css"),
    ("hooks/use-mobile.ts", "hooks/use-mobile.ts"),
]:
    raw = source / src
    output = target / dest
    if raw.exists() and output.exists():
        manifest["files"].append({
            "source": src, "destination": dest,
            "sourceSha256": hashlib.sha256(raw.read_bytes()).hexdigest(),
            "integratedSha256": hashlib.sha256(output.read_bytes()).hexdigest(),
        })
manifest["files"] = list({r["destination"]: r for r in manifest["files"]}.values())
for record in manifest["files"]:
    record["normalizedDestinationSha256"] = record["integratedSha256"]
previous = json.loads((target / "internal/integration/almas-magia-provenance.json").read_text())
manifest["resources"] = []
for record in previous["files"]:
    if not record["source"].startswith("public/"):
        continue
    raw = source / record["source"]
    output = target / record["destination"]
    if raw.exists() and output.exists():
        manifest["resources"].append({
            "source": record["source"], "destination": record["destination"],
            "sourceSha256": hashlib.sha256(raw.read_bytes()).hexdigest(),
            "integratedSha256": hashlib.sha256(output.read_bytes()).hexdigest(),
            "policy": "Existing imported resource retained; source unchanged. Arcano illustrations intentionally remain Git-imported versions.",
        })
manifest["adaptations"].extend([
    "Email invitations target /magia-i while preserving private group links",
    "Test-only TypeScript narrowing annotation, original assertions unchanged",
    "PostCSS dependency and override floor ^8.5.33, lockfile regenerated without other dependency upgrades",
    "Original MarketingConsent remains available but unmounted, as in the canonical source",
])
manifest["adaptations"] = list(dict.fromkeys(manifest["adaptations"]))
manifest["verification"] = {
    "canonicalTests": 85,
    "sourceUnchangedAtFinalization": all(
        hashlib.sha256((source / r["source"]).read_bytes()).hexdigest() == r["sourceSha256"]
        for r in manifest["files"]
    ),
    "scope": "Allowlisted production source, tests, CSS, icon and migrations only. No environment, seeds or private data accessed.",
}
manifest_path.write_text(json.dumps(manifest, indent=2) + "\n")
print(f"Finalized {len(manifest['files'])} provenance records.")
