# WABulk AI — Send Text Message (Python)
# pip install requests

import os
import requests

BASE_URL = os.getenv("WABULKAI_BASE_URL", "https://wabulkai.in/api")
API_KEY = os.getenv("WABULKAI_API_KEY", "YOUR_API_KEY")
SESSION_ID = int(os.getenv("WABULKAI_SESSION_ID", "1"))


def send_text(to: str, text: str) -> dict:
    resp = requests.post(
        f"{BASE_URL}/messages/send-text",
        headers={"x-api-key": API_KEY, "Content-Type": "application/json"},
        json={"sessionId": SESSION_ID, "to": to, "text": text},
        timeout=15,
    )
    resp.raise_for_status()
    return resp.json()


if __name__ == "__main__":
    print(send_text("919876543210", "Hello from WABulk AI Python example!"))
