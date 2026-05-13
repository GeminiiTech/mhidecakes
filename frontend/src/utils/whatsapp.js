export const WHATSAPP_PHONE = '2348116354898';

/**
 * Builds a WhatsApp deep-link URL with a pre-filled message.
 * @param {string} [message] - Message text. Defaults to a generic order message.
 * @returns {string} Full https://wa.me/... URL
 */
export function whatsappUrl(message = "Hi! I'd like to order a cake") {
  return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(message)}`;
}
