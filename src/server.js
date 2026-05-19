import "dotenv/config";
import express from "express";
import {
  sendTextMessage,
  sendTemplateMessage,
  WhatsAppApiError,
} from "../whatsapp/index.js";

const app = express();
app.use(express.json());

const port = Number(process.env.PORT ?? 3000);

app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.post("/messages/text", async (req, res) => {
  try {
    const { to, body, previewUrl } = req.body ?? {};
    const result = await sendTextMessage(to, body, { previewUrl });
    res.status(200).json({ success: true, data: result });
  } catch (error) {
    handleError(res, error);
  }
});

app.post("/messages/template", async (req, res) => {
  try {
    const { to, templateName, languageCode, bodyParams, headerParams, components } =
      req.body ?? {};
    const result = await sendTemplateMessage(to, templateName, languageCode, {
      bodyParams,
      headerParams,
      components,
    });
    res.status(200).json({ success: true, data: result });
  } catch (error) {
    handleError(res, error);
  }
});

function handleError(res, error) {
  if (error instanceof WhatsAppApiError) {
    return res.status(error.status ?? 502).json({
      success: false,
      error: error.message,
      details: error.body,
    });
  }

  const status = error.message?.includes("required") ? 400 : 500;
  res.status(status).json({ success: false, error: error.message });
}

// const result = await sendTextMessage("918098827964",  "Hello World", { previewUrl: true });
// console.log(result);

// const result2 = await sendTemplateMessage("918098827964",  "hello_world", "en_US");
// console.log(result2);

app.listen(port, () => {
  console.log(`WhatsApp notification service listening on port ${port}`);
});
