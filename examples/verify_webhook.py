# WABulk AI — Verify Incoming Webhook Signature (Python / Flask)
# pip install flask

import hashlib
import hmac
import os
from flask import Flask, jsonify, request

app = Flask(__name__)
WEBHOOK_SECRET = os.getenv("WABULKAI_WEBHOOK_SECRET", "YOUR_WEBHOOK_SECRET")


def verify_signature(raw_body: bytes, signature_header: str, secret: str) -> bool:
    if not signature_header or not secret:
        return False
    expected = hmac.new(secret.encode("utf-8"), raw_body, hashlib.sha256).hexdigest()
    provided = signature_header.replace("sha256=", "").strip()
    return hmac.compare_digest(expected, provided)


@app.post("/webhooks/wabulkai")
def wabulkai_webhook():
    sig = request.headers.get("x-webhook-signature") or request.headers.get("x-hub-signature-256", "")
    if WEBHOOK_SECRET and not verify_signature(request.get_data(), sig, WEBHOOK_SECRET):
        return jsonify({"error": "Invalid webhook signature"}), 401

    payload = request.get_json(silent=True) or {}
    print("Verified WABulk AI event:", payload)
    return jsonify({"received": True}), 200


if __name__ == "__main__":
    app.run(port=4000)
