import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  stages: [
    { duration: '30s', target: 20 }, // Ramp up to 20 users
    { duration: '1m', target: 20 },  // Stay at 20 users
    { duration: '30s', target: 0 },  // Ramp down to 0 users
  ],
  thresholds: {
    http_req_duration: ['p(95)<500'], // 95% of requests should be below 500ms
    http_req_failed: ['rate<0.01'],   // Error rate should be less than 1%
  },
};

export default function () {
  // Test homepage load
  const res = http.get('http://localhost:3000');
  check(res, {
    'is status 200': (r) => r.status === 200,
  });
  
  // Simulate user thinking time
  sleep(1);
  
  // Test API endpoint
  const apiRes = http.post('http://localhost:3000/api/trpc/chat.send', JSON.stringify({
    conversationId: 'test-conversation',
    messages: [{ role: 'user', content: 'Hello, world!' }],
    modelKey: 'auto',
    temperature: 0.7,
  }), {
    headers: {
      'Content-Type': 'application/json',
    },
  });
  
  check(apiRes, {
    'api response status is 200': (r) => r.status === 200,
  });
  
  // Simulate user thinking time
  sleep(2);
}