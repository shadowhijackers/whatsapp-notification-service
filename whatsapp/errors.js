export class WhatsAppApiError extends Error {
  constructor(message, { status, body } = {}) {
    super(message);
    this.name = "WhatsAppApiError";
    this.status = status;
    this.body = body;
  }
}
