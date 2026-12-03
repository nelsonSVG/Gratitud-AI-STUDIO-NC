"""Create remaining non-secret and generated ALMAS_* configuration in one pass."""
import json
import os
import secrets
import sys
import urllib.request

TEAM = "team_Oyi4NKRuMjkpfcctzHMNMrZR"
PROJECT = "prj_TQKv8K8gm0AZzGdRyyPv4BS17eMF"
TARGETS = ["production", "preview", "development"]


def api(path, method="GET", payload=None):
    request = urllib.request.Request(
        "https://api.vercel.com" + path,
        data=None if payload is None else json.dumps(payload).encode(),
        headers={
            "Authorization": "Bearer " + os.environ["VERCEL_API_TOKEN"],
            "Content-Type": "application/json",
        },
        method=method,
    )
    with urllib.request.urlopen(request, timeout=30) as response:
        return json.load(response)


def upsert(key, value, envs):
    matches = [item for item in envs if item["key"] == key]
    if matches:
        for item in matches:
            api(
                f"/v9/projects/{PROJECT}/env/{item['id']}?teamId={TEAM}",
                "PATCH",
                {"value": value, "target": item.get("target", TARGETS), "type": "encrypted"},
            )
        print(key + ": updated.")
        return
    api(
        f"/v10/projects/{PROJECT}/env?teamId={TEAM}",
        "POST",
        {"key": key, "value": value, "type": "encrypted", "target": TARGETS},
    )
    print(key + ": created.")


def main():
    envs = api(f"/v9/projects/{PROJECT}/env?teamId={TEAM}")["envs"]
    existing = {item["key"] for item in envs}
    if "ALMAS_ADMIN_SESSION_SECRET" not in existing:
        upsert("ALMAS_ADMIN_SESSION_SECRET", secrets.token_hex(32), envs)
    else:
        print("ALMAS_ADMIN_SESSION_SECRET: already configured, left unchanged.")
    upsert("ALMAS_WOMPI_CHECKOUT_ENABLED", "true", envs)
    upsert("ALMAS_WOMPI_ENVIRONMENT", "production", envs)
    upsert("ALMAS_SITE_ENABLED", "true", envs)
    return 0


if __name__ == "__main__":
    try:
        sys.exit(main())
    except Exception:
        print("Operation stopped. Provider details suppressed to protect credentials.")
        sys.exit(1)
