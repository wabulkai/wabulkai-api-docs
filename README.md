<p align="center">
  <a href="https://wabulkai.in/v2/landing">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="./assets/logo-wordmark-dark.png" />
      <source media="(prefers-color-scheme: light)" srcset="./assets/logo-wordmark-light.png" />
      <img alt="WABulk AI" src="./assets/logo-wordmark-light.png" width="280" />
    </picture>
  </a>
</p>

<h1 align="center">WABulk AI — Public REST API Documentation</h1>

> Automate WhatsApp 24/7 with **AI Auto-Reply**, **Voice Notes**, **PDF Knowledge Base (RAG)**, **Anti-Ban Bulk Broadcasts**, **Interactive Messages**, **Real-Time Webhooks**, and a clean **REST API** — powered by a **Multi-Device WhatsApp Engine** with **0% AI markup** and **0% per-message fee**.

<p align="center">
  <a href="https://wabulkai.in/v2/landing"><img alt="Website" src="https://img.shields.io/badge/Website-wabulkai.in-10b981?style=flat-square" /></a>
  <a href="https://wabulkai.in/v2/register"><img alt="7-Day Free Trial" src="https://img.shields.io/badge/7--Day%20Free%20Trial-Start%20Now-facc15?style=flat-square" /></a>
  <a href="https://www.youtube.com/@WABulkAI"><img alt="YouTube" src="https://img.shields.io/badge/YouTube-@WABulkAI-ef4444?style=flat-square&logo=youtube" /></a>
  <a href="https://www.facebook.com/wabulkai"><img alt="Facebook" src="https://img.shields.io/badge/Facebook-@wabulkai-1877f2?style=flat-square&logo=facebook" /></a>
  <a href="https://www.instagram.com/wabulkai/"><img alt="Instagram" src="https://img.shields.io/badge/Instagram-@wabulkai-e4405f?style=flat-square&logo=instagram" /></a>
  <a href="https://x.com/wabulkai"><img alt="X" src="https://img.shields.io/badge/X-@wabulkai-000000?style=flat-square&logo=x" /></a>
</p>

---

## 🚀 Quick Start

1. **Create a free account:** [https://wabulkai.in/v2/register](https://wabulkai.in/v2/register) *(7-Day Free Trial, no credit card required)*
2. **Connect your WhatsApp number** using QR Code or 8-Digit Pairing Code in **Sessions**.
3. **Generate a scoped API Key** from **Developer Hub → API Keys**.
4. **Send your first message** using the `x-api-key` header!

**Base URL:** `https://wabulkai.in/api`

---

## 🔐 Authentication

Pass your API key in every protected request header:

```http
x-api-key: YOUR_API_KEY
Content-Type: application/json
```

> **Security Tip:** Always store your API key in environment variables (`.env`) — never expose it in frontend browser code or commit it to public repositories.

---

## 📨 Messaging Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/messages/send` | Send a text message (alias: `/messages/send-text`) |
| `POST` | `/messages/send-media` | Send image, video, or PDF document (`multipart/form-data` field `media`) |
| `POST` | `/messages/send-audio` | Send audio / voice note (`multipart/form-data` field `audio`) |
| `POST` | `/messages/send-sticker` | Send sticker (`multipart/form-data` field `sticker`) |
| `POST` | `/messages/send-reaction` | React to an existing message |
| `POST` | `/messages/send-poll` | Send a WhatsApp poll |
| `POST` | `/messages/send-location` | Share map coordinates |
| `POST` | `/messages/send-buttons` | Send quick-reply / CTA buttons *(Growth & Scale plans)* |
| `POST` | `/messages/send-list` | Send an interactive list menu *(Growth & Scale plans)* |
| `POST` | `/messages/send-interactive` | Send rich interactive offer cards *(Growth & Scale plans)* |
| `POST` | `/messages/request-location` | Request a customer's location *(Growth & Scale plans)* |
| `POST` | `/messages/delete` | Delete a sent message |

### Send Text Message (`POST /api/messages/send-text`)

```json
{
  "sessionId": 10,
  "to": "919876543210",
  "text": "Hello! Your order #1024 is confirmed."
}
```

> `text` supports Spintax variations like `{Hi|Hello|Namaste} {{phone}}!` and optional `mentions`, `quoted`, and `skipWhatsAppCheck` fields.

---

## 📱 Session Management Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/sessions` | List all connected WhatsApp sessions |
| `POST` | `/sessions` | Create a new WhatsApp session |
| `GET` | `/sessions/:sessionId/status` | Check live connection status |
| `POST` | `/sessions/:sessionId/connect` | Start or reconnect a session |
| `POST` | `/sessions/:sessionId/disconnect` | Disconnect a session |
| `GET` | `/sessions/:sessionId/qr` | Retrieve QR code for linking |
| `POST` | `/sessions/:sessionId/pairing-code` | Link with phone number (8-digit pairing code — no camera needed) |
| `PATCH` | `/sessions/:sessionId/toggle-gemini` | Enable/disable 24/7 AI auto-reply |
| `PATCH` | `/sessions/:sessionId/toggle-tts` | Enable/disable voice note auto-reply |
| `GET` | `/sessions/:sessionId/prompt` | Read session AI persona prompt |
| `POST` | `/sessions/:sessionId/prompt` | Update session AI persona prompt |

---

## 💻 Code Examples

Ready-to-run examples are available in [`/examples`](./examples):

- **cURL:** [`examples/send_text.sh`](./examples/send_text.sh)
- **Node.js (Axios):** [`examples/send_text.js`](./examples/send_text.js)
- **Python (Requests):** [`examples/send_text.py`](./examples/send_text.py)
- **PHP (cURL):** [`examples/send_text.php`](./examples/send_text.php)
- **n8n Workflow (Import JSON):** [`examples/n8n_send_whatsapp_workflow.json`](./examples/n8n_send_whatsapp_workflow.json)

### License
Released under the [MIT License](./LICENSE).

### Send Media — Image / PDF (`POST /api/messages/send-media`)

```bash
curl -X POST "https://wabulkai.in/api/messages/send-media" \
  -H "x-api-key: YOUR_API_KEY" \
  -F "sessionId=1" \
  -F "to=919876543210" \
  -F "caption=Here is your invoice PDF" \
  -F "media=@./invoice.pdf"
```

### Interactive Buttons (`POST /api/messages/send-buttons`)

```json
{
  "sessionId": 1,
  "to": "919876543210",
  "text": "How can we help you today?",
  "footer": "WABulk AI",
  "buttons": [
    { "id": "btn_price", "text": "View Pricing" },
    { "id": "btn_trial", "text": "Start Free Trial" }
  ]
}
```

### OpenAPI 3.0 Spec & Postman Collection
- **OpenAPI / Swagger Spec:** [`openapi.yaml`](./openapi.yaml) — import directly into Swagger, Insomnia, Hoppscotch, or Postman.
- **Postman Collection:** Import [`WABulkAI.postman_collection.json`](./WABulkAI.postman_collection.json), set `baseUrl` (`https://wabulkai.in/api`), `apiKey`, and `sessionId`, and start testing immediately.

---

## 🔔 Real-Time Webhooks

Configure a **Webhook URL** per WhatsApp session inside the dashboard (or via `PATCH /api/sessions/:sessionId/settings`) to receive real-time HTTP `POST` events whenever incoming messages arrive.

Always verify webhook authenticity using your session's configured **Webhook Secret** (HMAC-SHA256):
- **Node.js (Express):** [`examples/verify_webhook.js`](./examples/verify_webhook.js)
- **Python (Flask):** [`examples/verify_webhook.py`](./examples/verify_webhook.py)

### Sample Incoming Webhook Payload

```json
{
  "event": "message.received",
  "sessionId": 1,
  "from": "919876543210",
  "text": "Hi, share your price list?",
  "messageId": "3EB0123456789ABCDEF",
  "timestamp": "2026-12-30T14:55:00.000Z"
}
```

---

## ⚠️ HTTP Error Codes

| Status | Meaning | How to Fix |
| :--- | :--- | :--- |
| `400` | Bad Request | Verify required fields (`to`, `text`, etc.) and check `NOT_ON_WHATSAPP` codes |
| `401` | Unauthorized | Ensure `x-api-key` header is set and active under **Developer Hub → API Keys** |
| `403` | Forbidden | Endpoint requires an upgraded plan (e.g., Interactive Messages on Growth/Scale) |
| `429` | Too Many Requests | Respect your API key's configured RPM rate limit and retry with backoff |
| `500` | Server Error | Retry briefly; contact `support@wabulkai.in` if persistent |

---

## 💰 Official Pricing (0% AI Markup • 0% Per-Message Fee)

| Plan | India | International | Highlights |
| :--- | :--- | :--- | :--- |
| **7-Day Free Trial** | Free | Free | No credit card required |
| **Starter Plan** | ₹299/month | $5 USD/month | 3 WhatsApp numbers, 5 PDF RAG docs, anti-ban broadcasts, warmer, 24/7 AI auto-reply |
| **Growth Plan** | ₹499/month | $9 USD/month | 5 WhatsApp numbers, 20 PDF RAG docs, interactive cards/buttons/lists, drip campaigns, REST API & webhooks |
| **Scale / Agency** | ₹999/month | $19 USD/month | 10 WhatsApp numbers, unlimited PDF RAG docs, custom branding, priority support |
| **Annual Billing** | Save 20% | Save 20% | Starter Annual: ₹2,899/year |

---

## 🌐 Official Links & Support

- **Website:** [https://wabulkai.in/v2/landing](https://wabulkai.in/v2/landing)
- **7-Day Free Trial:** [https://wabulkai.in/v2/register](https://wabulkai.in/v2/register)
- **Official Catalogue PDF:** [https://wabulkai.in/catalogue.pdf](https://wabulkai.in/catalogue.pdf)
- **Public Changelog:** [https://wabulkai.in/v2/changelog](https://wabulkai.in/v2/changelog)
- **YouTube:** [https://www.youtube.com/@WABulkAI](https://www.youtube.com/@WABulkAI)
- **Facebook:** [https://www.facebook.com/wabulkai](https://www.facebook.com/wabulkai)
- **Instagram:** [https://www.instagram.com/wabulkai/](https://www.instagram.com/wabulkai/)
- **X (Twitter):** [https://x.com/wabulkai](https://x.com/wabulkai)
- **Email Support:** `support@wabulkai.in`
- **WhatsApp Support:** `+91 8016181551`
