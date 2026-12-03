"""Remove duplicate environment entries for a single key, keeping the newest."""
import json
import os
import sys
import urllib.request

TEAM = "team_Oyi4NKRuMjkpfcctzHMNMrZR"
PROJECT = "prj_TQKv8K8gm0AZzGdRyyPv4BS17eMF"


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
    key = sys.argv[1]
    envs = api(f"/v9/projects/{PROJECT}/env?teamId={TEAM}")["envs"]
    matches = sorted(
        [item for item in envs if item["key"] == key],
        key=lambda item: item.get("createdAt", 0),
        reverse=True,
    )
    for extra in matches[1:]:
        api(f"/v9/projects/{PROJECT}/env/{extra['id']}?teamId={TEAM}", "DELETE")
        print(f"{key}: removed duplicate {extra['id']}.")
    print(f"{key}: kept {len(matches[:1])} entry.")
    return 0


if __name__ == "__main__":
    try:
        sys.exit(main())
    except Exception:
        print("Operation stopped. Provider details suppressed to protect credentials.")
        sys.exit(1)
