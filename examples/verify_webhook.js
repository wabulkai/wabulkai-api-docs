// WABulk AI — Verify Incoming Webhook Signature (Node.js / Express)
// npm install express

const express = require('express');
const crypto = require('crypto');

const app = express();
const WEBHOOK_SECRET = process.env.WABULKAI_WEBHOOK_SECRET || 'YOUR_WEBHOOK_SECRET';

// Keep raw body so HMAC-SHA256 matches exactly
app.use(express.json({
  verify: (req, _res, buf) => {
    req.rawBody = buf;
  }
}));

function verifySignature(rawBody, signatureHeader, secret) {
  if (!signatureHeader || !secret) return false;
  const expected = crypto
    .createHmac('sha256', secret)
    .update(rawBody)
    .digest('hex');

  const provided = String(signatureHeader).replace(/^sha256=/i, '').trim();
  if (expected.length !== provided.length) return false;
  return crypto.timingSafeEqual(Buffer.from(expected), Buffer.from(provided));
}

app.post('/webhooks/wabulkai', (req, res) => {
  const sig = req.get('x-webhook-signature') || req.get('x-hub-signature-256');
  if (WEBHOOK_SECRET && !verifySignature(req.rawBody, sig, WEBHOOK_SECRET)) {
    return res.status(401).json({ error: 'Invalid webhook signature' });
  }

  console.log('Verified WABulk AI event:', req.body);
  return res.status(200).json({ received: true });
});

app.listen(4000, () => console.log('Webhook listener running on http://localhost:4000/webhooks/wabulkai'));
