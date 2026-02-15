// Business WhatsApp number constant
export const BUSINESS_WHATSAPP_NUMBER = '919667340704';

/**
 * Generate a WhatsApp link for booking-related messages
 * @param bookingId - The booking reference ID
 * @param phoneNumber - Optional phone number (defaults to business number)
 * @returns WhatsApp wa.me link with prefilled message
 */
export function generateWhatsAppLink(bookingId: string, phoneNumber: string = BUSINESS_WHATSAPP_NUMBER): string {
  const message = `Hi! I've booked service with Pegme.in (Booking ID: ${bookingId}). Here's my party items list:\n\n[Please paste your items list here]`;
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
}

/**
 * Generate a WhatsApp link for general business contact
 * @param greeting - Optional custom greeting message
 * @returns WhatsApp wa.me link with optional prefilled greeting
 */
export function generateBusinessWhatsAppLink(greeting?: string): string {
  const defaultGreeting = 'Hi! I would like to know more about your services.';
  const message = greeting || defaultGreeting;
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${BUSINESS_WHATSAPP_NUMBER}?text=${encodedMessage}`;
}
