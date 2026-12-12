
import os
import sys
import urllib.request
import urllib.error

BASE_URL = os.getenv("DEPLOYMENT_URL", "").rstrip("/")

ENDPOINTS = [
    "/",
]

def check_endpoint(path):
    url = f"{BASE_URL}{path}"

    request = urllib.request.Request(
        url,
        headers={"User-Agent": "AgentHub-Deployment-Check"}
    )

    try:
        with urllib.request.urlopen(
            request, timeout=15
        ) as response:
            print(
                f"PASS {path}: HTTP {response.status}"
            )
            return 200 <= response.status < 400

    except (urllib.error.URLError, TimeoutError) as exc:
        print(f"FAIL {path}: {exc}")
        return False

def main():
    if not BASE_URL.startswith("https://"):
        print("FAIL: DEPLOYMENT_URL must use HTTPS")
        return 1

    results = [
        check_endpoint(path)
        for path in ENDPOINTS
    ]

    if all(results):
        print("SMOKE TEST: PASS")
        return 0

    print("SMOKE TEST: FAIL")
    return 1

if __name__ == "__main__":
    sys.exit(main())


RUN:
DEPLOYMENT_URL=https://your-domain.vercel.app \
python scripts/verify-deployment.py