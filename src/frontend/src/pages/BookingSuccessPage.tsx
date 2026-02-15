import { useParams, Link } from '@tanstack/react-router';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { CheckCircle2, MessageCircle, ArrowRight } from 'lucide-react';
import { generateWhatsAppLink } from '@/lib/whatsapp';

export default function BookingSuccessPage() {
  const { bookingId } = useParams({ from: '/booking-success/$bookingId' });
  const whatsappLink = generateWhatsAppLink(bookingId);

  return (
    <div className="container py-12">
      <div className="max-w-2xl mx-auto">
        <Card className="border-primary">
          <CardHeader className="text-center">
            <div className="mx-auto mb-4 h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center">
              <CheckCircle2 className="h-10 w-10 text-primary" />
            </div>
            <CardTitle className="text-2xl">Booking Confirmed!</CardTitle>
            <CardDescription>Your booking has been successfully created</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="p-4 bg-muted rounded-lg">
              <div className="text-sm text-muted-foreground mb-1">Booking Reference</div>
              <div className="text-2xl font-bold font-mono">{bookingId}</div>
            </div>

            <div className="space-y-3">
              <h3 className="font-semibold">Next Steps:</h3>
              <ol className="space-y-2 list-decimal list-inside text-sm text-muted-foreground">
                <li>Share your party items list via WhatsApp (button below)</li>
                <li>Our partner will be assigned to your booking</li>
                <li>You'll receive updates on your booking status</li>
                <li>Enjoy your event stress-free!</li>
              </ol>
            </div>

            <div className="space-y-3">
              <Button asChild className="w-full gap-2" size="lg">
                <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="h-5 w-5" />
                  Send List on WhatsApp
                </a>
              </Button>

              <Button asChild variant="outline" className="w-full gap-2">
                <Link to="/booking/$bookingId" params={{ bookingId }}>
                  View Booking Details <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>

              <Button asChild variant="ghost" className="w-full">
                <Link to="/my-bookings">Go to My Bookings</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

