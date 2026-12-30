<?php
// WABulk AI — Send Text Message (PHP cURL)

$baseUrl = 'https://wabulkai.in/api';
$apiKey = 'YOUR_API_KEY';
$sessionId = 1;

$payload = json_encode([
    'sessionId' => $sessionId,
    'to' => '919876543210',
    'text' => 'Hello from WABulk AI PHP example!'
]);

$ch = curl_init($baseUrl . '/messages/send-text');
curl_setopt_array($ch, [
    CURLOPT_POST => true,
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_TIMEOUT => 15,
    CURLOPT_HTTPHEADER => [
        'Content-Type: application/json',
        'x-api-key: ' . $apiKey,
    ],
    CURLOPT_POSTFIELDS => $payload,
]);

$response = curl_exec($ch);
$httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
curl_close($ch);

echo "HTTP {$httpCode}\n{$response}\n";
