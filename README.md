# WhatsApp Notification Service

Node.js service to send **text** and **template** messages using the [Meta WhatsApp Cloud API](https://developers.facebook.com/docs/whatsapp/cloud-api).

All WhatsApp logic lives in the **`whatsapp/` module** — copy that folder to use it in another project. See [whatsapp/README.md](./whatsapp/README.md).

## Prerequisites

1. A [Meta Developer](https://developers.facebook.com/) app with WhatsApp enabled
2. WhatsApp Business phone number on Cloud API
3. **Phone number ID** and **access token**
4. Approved templates for outbound / first-contact messages

## Setup

```bash
npm install
cp .env.example .env
```

```env
WA_PHONE_NUMBER_ID=123456789012345
WA_ACCESS_TOKEN=EAAxxxxx
WA_API_VERSION=v22.0
PORT=3000
```

## Usage

**CLI:**

```bash
npm run send:text -- 919876543210 Hello from Node.js
npm run send:template -- 919876543210 hello_world en_US
```

**Import the module:**

```js
import "dotenv/config";
import { sendTextMessage, sendTemplateMessage } from "./whatsapp/index.js";

await sendTextMessage("919876543210", "Your order has shipped!");
await sendTemplateMessage("919876543210", "hello_world", "en_US");
await sendTemplateMessage("919876543210", "order_update", "en_US", {
  bodyParams: ["John", "ORD-12345"],
});
```

**HTTP API:**

```bash
npm start

curl -X POST http://localhost:3000/messages/text \
  -H "Content-Type: application/json" \
  -d '{"to":"919876543210","body":"Hello"}'

curl -X POST http://localhost:3000/messages/template \
  -H "Content-Type: application/json" \
  -d '{"to":"919876543210","templateName":"hello_world","languageCode":"en_US"}'
```

## Project structure

```
whatsapp/              # Portable module — copy to other projects
  config.js
  client.js
  sendText.js
  sendTemplate.js
  send-text.js         # CLI
  send-template.js     # CLI
  errors.js
  utils.js
  index.js
src/
  server.js            # Express API (app-only)
  index.js             # Re-exports whatsapp module
```

## Notes

- `to` = international number **without** `+` (e.g. `919876543210`)
- Add test recipients in the Meta app dashboard
- Never commit `.env`
