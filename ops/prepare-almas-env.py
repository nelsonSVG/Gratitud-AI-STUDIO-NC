"""Copy existing course configuration to isolated ALMAS_* variables, blindly.

Run only through vault.sh exec with VERCEL_API_TOKEN. No secret is written to
disk, printed, or passed as an argument. Default is inspection without writes.
"""
import json
import os
import sys
import urllib.request

TEAM = "team_Oyi4NKRuMjkpfcctzHMNMrZR"
SOURCE = "prj_6xNnc1SmftEVoow29i5348dbsFDW"
TARGET = "prj_TQKv8K8gm0AZzGdRyyPv4BS17eMF"
NAMES = {
    "DATABASE_URL", "ADMIN_SESSION_SECRET", "APP_URL",
    "WOMPI_CHECKOUT_ENABLED", "WOMPI_ENVIRONMENT", "WOMPI_PUBLIC_KEY",
    "WOMPI_PRIVATE_KEY", "WOMPI_INTEGRITY_SECRET", "WOMPI_EVENTS_SECRET",
    "RESEND_API_KEY", "RESEND_FROM", "WHATSAPP_GROUP_URL",
    "MANUAL_RECOVERY_TRUSTED_ORIGINS", "META_CAPI_TOKEN",
}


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
    apply = sys.argv[1:] == ["--apply"]
    if sys.argv[1:] not in ([], ["--apply"]):
        raise ValueError("invalid arguments")
    source = api(f"/v9/projects/{SOURCE}/env?teamId={TEAM}&decrypt=true")["envs"]
    target = api(f"/v9/projects/{TARGET}/env?teamId={TEAM}")["envs"]
    existing = {(item["key"], env) for item in target for env in item.get("target", [])}
    required = {"DATABASE_URL", "ADMIN_SESSION_SECRET", "APP_URL"}
    production = {item["key"] for item in source if "production" in item.get("target", [])}
    if not required.issubset(production):
        print("Blocked: required source production configuration missing.")
        return 1
    count = 0
    for item in source:
        if item["key"] not in NAMES or item.get("gitBranch"):
            continue
        key = "ALMAS_" + item["key"]
        targets = item.get("target", [])
        if not targets or any((key, env) in existing for env in targets):
            print(key + ": skipped (already configured or unsupported target).")
            continue
        if not isinstance(item.get("value"), str) or not item["value"]:
            detail = api(f"/v1/projects/{SOURCE}/env/{item['id']}?teamId={TEAM}&decrypt=true")
            if isinstance(detail.get("value"), str):
                item["value"] = detail["value"]
        if not isinstance(item.get("value"), str) or not item["value"]:
            print(key + ": skipped (not available).")
            continue
        if apply:
            api(
                f"/v10/projects/{TARGET}/env?teamId={TEAM}",
                "POST",
                {"key": key, "value": item["value"], "type": "encrypted", "target": targets},
            )
        count += 1
        print(key + (": copied." if apply else ": ready."))
    print(f"Configuration entries {'copied' if apply else 'ready'}: {count}. No domains or databases changed.")
    return 0


if __name__ == "__main__":
    try:
        sys.exit(main())
    except Exception:
        # Provider responses and exception payloads may contain secrets.
        print("Operation stopped. Provider details suppressed to protect credentials.")
        sys.exit(1)
