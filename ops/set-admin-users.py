"""Create the coffee admin users in Vercel without printing credentials.

Reads {"user": "password", ...} from stdin. Computes scrypt hashes compatible
with Node's scryptSync(password, salt, 64) and upserts ADMIN_USERS plus
ADMIN_ENABLED. Generates ADMIN_SESSION_SECRET if missing. Prints only status.
"""
import hashlib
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


def scrypt_hash(password: str) -> str:
    salt = secrets.token_hex(16)
    digest = hashlib.scrypt(
        password.encode(), salt=salt.encode(), n=16384, r=8, p=1, dklen=64
    )
    return f"scrypt:{salt}:{digest.hex()}"


def upsert(key, value, envs):
    matches = [item for item in envs if item["key"] == key]
    if matches:
        api(
            f"/v9/projects/{PROJECT}/env/{matches[0]['id']}?teamId={TEAM}",
            "PATCH",
            {"value": value, "target": TARGETS, "type": "encrypted"},
        )
        for extra in matches[1:]:
            api(f"/v9/projects/{PROJECT}/env/{extra['id']}?teamId={TEAM}", "DELETE")
    else:
        api(
            f"/v10/projects/{PROJECT}/env?teamId={TEAM}",
            "POST",
            {"key": key, "value": value, "type": "encrypted", "target": TARGETS},
        )
    print(key + ": configured.")


def main():
    if len(sys.argv) > 1:
        with open(sys.argv[1], "r", encoding="utf-8") as handle:
            raw = handle.read().strip()
    else:
        raw = sys.stdin.read().strip()
    if not raw:
        print("No credentials received.")
        return 1
    credentials = json.loads(raw)
    if not isinstance(credentials, dict) or not credentials:
        print("Invalid credentials payload.")
        return 1
    users = {name: scrypt_hash(str(password)) for name, password in credentials.items()}
    envs = api(f"/v9/projects/{PROJECT}/env?teamId={TEAM}")["envs"]
    upsert("ADMIN_USERS", json.dumps(users, separators=(",", ":")), envs)
    upsert("ADMIN_ENABLED", "true", envs)
    if not any(item["key"] == "ADMIN_SESSION_SECRET" for item in envs):
        upsert("ADMIN_SESSION_SECRET", secrets.token_hex(32), envs)
    else:
        print("ADMIN_SESSION_SECRET: already configured.")
    print("Admin users ready:", ", ".join(users.keys()))
    return 0


if __name__ == "__main__":
    try:
        sys.exit(main())
    except Exception:
        print("Operation stopped. Provider details suppressed to protect credentials.")
        sys.exit(1)
