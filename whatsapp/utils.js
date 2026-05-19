/** Strip non-digits from a phone number (E.164 without +). */
export function normalizePhone(phone) {
  return String(phone).replace(/\D/g, "");
}

export function textParameters(values = []) {
  return values.map((text) => ({ type: "text", text: String(text) }));
}
