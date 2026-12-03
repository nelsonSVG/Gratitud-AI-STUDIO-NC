"""Upsert one ALMAS_* environment variable in the Gratitud Vercel project.

Secret value never printed. Source priority:
  1. --generate        (new random hex, never printed)
  2. env var VALUE     (from vault.sh exec)
  3. --value           (non-secret configuration flags only)

Auth comes from VERCEL_API_TOKEN (vault.sh exec).
"""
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


def main():
    args = sys.argv[1:]
    if not args or not args[0].startswith("ALMAS_"):
        raise ValueError("expected ALMAS_* key as first argument")
    key = args[0]
    value = None
    if "--generate" in args:
        value = secrets.token_hex(32)
    elif os.environ.get("VALUE"):
        value = os.environ["VALUE"]
    elif "--value" in args:
        value = args[args.index("--value") + 1]
    if not value:
        print(key + ": no value available; nothing written.")
        return 1

    all_targets = "--all-targets" in args
    envs = api(f"/v9/projects/{PROJECT}/env?teamId={TEAM}")["envs"]
    matches = [item for item in envs if item["key"] == key]
    if matches:
        for index, item in enumerate(matches):
            api(
                f"/v9/projects/{PROJECT}/env/{item['id']}?teamId={TEAM}",
                "PATCH",
                {
                    "value": value,
                    "target": TARGETS if all_targets and len(matches) == 1 else item.get("target", TARGETS),
                    "type": "encrypted",
                },
            )
        print(key + ": updated.")
    else:
        api(
            f"/v10/projects/{PROJECT}/env?teamId={TEAM}",
            "POST",
            {"key": key, "value": value, "type": "encrypted", "target": TARGETS},
        )
        print(key + ": created.")
    return 0


if __name__ == "__main__":
    try:
        sys.exit(main())
    except Exception:
        print("Operation stopped. Provider details suppressed to protect credentials.")
        sys.exit(1)
