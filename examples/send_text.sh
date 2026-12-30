#!/usr/bin/env bash
# WABulk AI — Send Text Message (cURL)
# Replace YOUR_API_KEY, YOUR_SESSION_ID, and 919876543210 with your own values.

curl -X POST "https://wabulkai.in/api/messages/send-text" \
  -H "Content-Type: application/json" \
  -H "x-api-key: YOUR_API_KEY" \
  -d '{
    "sessionId": YOUR_SESSION_ID,
    "to": "919876543210",
    "text": "Hello from WABulk AI REST API!"
  }'
