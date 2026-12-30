// WABulk AI — Send Text Message (Node.js)
// npm install axios

const axios = require('axios');

const BASE_URL = process.env.WABULKAI_BASE_URL || 'https://wabulkai.in/api';
const API_KEY = process.env.WABULKAI_API_KEY || 'YOUR_API_KEY';
const SESSION_ID = Number(process.env.WABULKAI_SESSION_ID || 1);

async function sendText(to, text) {
  const response = await axios.post(
    `${BASE_URL}/messages/send-text`,
    { sessionId: SESSION_ID, to, text },
    { headers: { 'x-api-key': API_KEY }, timeout: 15000 }
  );
  return response.data;
}

sendText('919876543210', 'Hello from WABulk AI Node.js SDK example!')
  .then((data) => console.log('Sent:', data))
  .catch((err) => console.error('Error:', err.response?.data || err.message));
