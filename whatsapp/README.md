# WhatsApp module

Self-contained Meta WhatsApp Cloud API module. **No npm dependencies** — only Node.js 18+ (`fetch`).

Copy this entire `whatsapp/` folder into any project.

## Files

| File | Purpose |
|------|---------|
| `config.js` | Load credentials from env (`WA_PHONE_NUMBER_ID`, `WA_ACCESS_TOKEN`) |
| `client.js` | HTTP client + `getClient()` singleton |
| `sendText.js` | `sendTextMessage()` |
| `sendTemplate.js` | `sendTemplateMessage()` |
| `index.js` | Public exports |
| `send-text.js` | CLI — send a text message |
| `send-template.js` | CLI — send a template message |

## CLI

From the project root (with `.env` configured):

```bash
npm run send:text -- 919876543210 Hello from Node.js
npm run send:template -- 919876543210 hello_world en_US
npm run send:template -- 919876543210 order_update en_US John ORD-12345
```

Or run directly:

```bash
node whatsapp/send-text.js 919876543210 Hello
node whatsapp/send-template.js 919876543210 hello_world en_US
```

## Setup

```bash
# In your app's .env
WA_PHONE_NUMBER_ID=your_phone_number_id
WA_ACCESS_TOKEN=your_access_token
WA_API_VERSION=v22.0   # optional
```

```js
import "dotenv/config";
import { sendTextMessage, sendTemplateMessage } from "./whatsapp/index.js";

await sendTextMessage("919876543210", "Hello!");
await sendTemplateMessage("919876543210", "hello_world", "en_US");
await sendTemplateMessage("919876543210", "order_update", "en_US", {
  bodyParams: ["John", "ORD-12345"],
});
```

## Custom config (no env)

```js
import { WhatsAppClient, sendTextMessage } from "./whatsapp/index.js";

const client = new WhatsAppClient({
  phoneNumberId: "...",
  accessToken: "...",
});

await sendTextMessage("919876543210", "Hello!", { client });
```

## Explicit config load

```js
import { loadConfig, getClient } from "./whatsapp/index.js";

loadConfig({ WA_PHONE_NUMBER_ID: "...", WA_ACCESS_TOKEN: "..." });
await getClient().sendMessage({ /* raw payload */ });
```
