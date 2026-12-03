"""Copy one decrypted env value from a pulled dotenv file into the Gratitud project.

Value is read inside this process and never printed. Prints key and action only.
"""
import json
import os
import sys
import urllib.request
from pathlib import Path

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


def dotenv(path):
    values = {}
    for line in Path(path).read_text().splitlines():
        line = line.strip()
        if not line or line.startswith("#") or "=" not in line:
            continue
        key, _, value = line.partition("=")
        values[key.strip()] = value.strip().strip('"').strip("'")
    return values


def main():
    env_file, source_key, target_key = sys.argv[1:4]
    value = dotenv(env_file).get(source_key)
    if not value:
        print(target_key + ": source value missing; nothing written.")
        return 1
    envs = api(f"/v9/projects/{PROJECT}/env?teamId={TEAM}")["envs"]
    matches = [item for item in envs if item["key"] == target_key]
    if matches:
        for item in matches:
            api(
                f"/v9/projects/{PROJECT}/env/{item['id']}?teamId={TEAM}",
                "PATCH",
                {"value": value, "target": TARGETS, "type": "encrypted"},
            )
        print(target_key + ": replaced.")
    else:
        api(
            f"/v10/projects/{PROJECT}/env?teamId={TEAM}",
            "POST",
            {"key": target_key, "value": value, "type": "encrypted", "target": TARGETS},
        )
        print(target_key + ": created.")
    return 0


if __name__ == "__main__":
    try:
        sys.exit(main())
    except Exception:
        print("Operation stopped. Provider details suppressed to protect credentials.")
        sys.exit(1)
