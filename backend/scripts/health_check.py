import urllib.request

try:
    with urllib.request.urlopen("http://127.0.0.1:3000", timeout=5) as response:
        print("Site healthy:", response.status)
except Exception as e:
    print("Health check failed:", e)