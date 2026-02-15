export function generateWhatsAppLink(bookingId: string, phoneNumber: string = '919876543210'): string {
  const message = `Hi! I've booked service with Pegme.in (Booking ID: ${bookingId}). Here's my party items list:\n\n[Please paste your items list here]`;
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
}

