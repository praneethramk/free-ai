# API Endpoints

## Chat

### Send Message
```
POST /api/trpc/chat.send
```

**Request Body:**
```json
{
  "conversationId": "string",
  "messages": [
    {
      "role": "user|assistant|system",
      "content": "string"
    }
  ],
  "modelKey": "string|auto",
  "temperature": "number",
  "systemPrompt": "string (optional)"
}
```

**Response:**
```json
{
  "streamId": "string"
}
```

### Stream Response
```
GET /api/trpc/chat.stream
```

**Query Parameters:**
```
streamId: string
```

**Response:**
Server-Sent Events stream of tokens

## Usage

### Get Usage Summary
```
GET /api/trpc/usage.summary
```

**Query Parameters:**
```
window: "15m|1h|24h"
```

**Response:**
```json
{
  "tokensIn": "number",
  "tokensOut": "number",
  "costUSD": "number",
  "bracket": "light|medium|heavy"
}
```

## Ads

### Get Ad Slot
```
GET /api/trpc/ads.getSlot
```

**Query Parameters:**
```
slot: "leaderboard|sidebar|inline|interstitial"
size: "string"
context: "object (optional)"
```

**Response:**
```json
{
  "creativeHtml": "string (optional)",
  "creativeUrl": "string (optional)",
  "clickUrl": "string (optional)",
  "campaignId": "string (optional)",
  "ttlSec": "number (optional)"
}
```

### Track Ad Event
```
POST /api/trpc/ads.event
```

**Request Body:**
```json
{
  "slot": "leaderboard|sidebar|inline|interstitial",
  "type": "impression|viewable|quartile25|quartile50|quartile75|complete|click",
  "campaignId": "string (optional)",
  "meta": "object (optional)"
}
```

**Response:**
```json
{
  "ok": "boolean"
}
```

## Interstitial

### Request Gate
```
POST /api/trpc/interstitial.requestGate
```

**Response:**
```json
{
  "required": "boolean",
  "reason": "string (optional)",
  "minDurationSec": "number (optional)"
}
```

### Complete Gate
```
POST /api/trpc/interstitial.complete
```

**Request Body:**
```json
{
  "gateId": "string"
}
```

**Response:**
```json
{
  "unlockedPrompts": "number"
}
```