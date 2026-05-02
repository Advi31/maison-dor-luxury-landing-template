// Centralized WhatsApp config + helpers
export const WHATSAPP_NUMBER = "919999999999"; // E.164 without +
export const PHONE_NUMBER = "+1 (310) 555-0188";
export const PHONE_TEL = "+13105550188";

export function whatsappUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function leadMessage(name: string, phone: string, property?: string) {
  const base = `Hello Maison d'Or,\n\nI'd like to receive price details${property ? ` for *${property}*` : ""}.\n\nName: ${name}\nPhone: ${phone}\n\nPlease share details and arrange a private site visit.`;
  return base;
}
