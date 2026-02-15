import { useParams, Link } from '@tanstack/react-router';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { MessageCircle, Calendar, Clock, MapPin, Phone, User, CheckCircle2, Package } from 'lucide-react';
import { useGetBooking } from '@/hooks/useQueries';
import { useAuthz } from '@/hooks/useAuthz';
import AccessGate from '@/components/auth/AccessGate';
import { generateWhatsAppLink } from '@/lib/whatsapp';
import { getSlabLabel } from '@/lib/timeSlabs';
import { formatPrice, PRICE_PER_SLAB } from '@/lib/pricing';
import { format } from 'date-fns';

export default function BookingDetailsPage() {
  const { bookingId } = useParams({ from: '/booking/$bookingId' });
  const { data: booking, isLoading } = useGetBooking(BigInt(bookingId));
  const { isAuthenticated } = useAuthz();

  if (isLoading) {
    return (
      <div className="container py-12 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading booking details...</p>
        </div>
      </div>
    );
  }

  if (!booking) {
    return (
      <div className="container py-12">
        <Card>
          <CardHeader>
            <CardTitle>Booking Not Found</CardTitle>
            <CardDescription>The booking you're looking for doesn't exist.</CardDescription>
          </CardHeader>
          <CardContent>
            <Button asChild>
              <Link to="/my-bookings">Back to My Bookings</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const whatsappLink = generateWhatsAppLink(bookingId);
  const isEventService = !!booking.eventService;

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-500/10 text-yellow-700 dark:text-yellow-400';
      case 'assigned':
        return 'bg-blue-500/10 text-blue-700 dark:text-blue-400';
      case 'inProgress':
        return 'bg-purple-500/10 text-purple-700 dark:text-purple-400';
      case 'completed':
        return 'bg-green-500/10 text-green-700 dark:text-green-400';
      case 'cancelled':
        return 'bg-red-500/10 text-red-700 dark:text-red-400';
      default:
        return '';
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'inProgress':
        return 'In Progress';
      default:
        return status.charAt(0).toUpperCase() + status.slice(1);
    }
  };

  return (
    <AccessGate requireAuth>
      <div className="container py-12">
        <div className="max-w-4xl mx-auto space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold mb-2">Booking Details</h1>
              <p className="text-muted-foreground">Reference: {bookingId}</p>
            </div>
            <Badge className={getStatusColor(booking.status)}>{getStatusLabel(booking.status)}</Badge>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Service Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {!isEventService && booking.serviceType && (
                <div className="flex items-center gap-3">
                  <User className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <div className="text-sm text-muted-foreground">Service Type</div>
                    <div className="font-medium capitalize">
                      {Object.keys(booking.serviceType)[0]}
                    </div>
                  </div>
                </div>
              )}

              {isEventService && (
                <div className="flex items-center gap-3">
                  <Package className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <div className="text-sm text-muted-foreground">Event Service</div>
                    <div className="font-medium capitalize">
                      {Object.keys(booking.eventService!)[0].replace(/([A-Z])/g, ' $1').trim()}
                    </div>
                  </div>
                </div>
              )}

              {booking.date && (
                <div className="flex items-center gap-3">
                  <Calendar className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <div className="text-sm text-muted-foreground">Date</div>
                    <div className="font-medium">{format(new Date(booking.date), 'PPP')}</div>
                  </div>
                </div>
              )}

              {booking.timeSlab && (
                <div className="flex items-center gap-3">
                  <Clock className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <div className="text-sm text-muted-foreground">Time Slab</div>
                    <div className="font-medium">{getSlabLabel(booking.timeSlab)}</div>
                  </div>
                </div>
              )}

              {booking.location && (
                <div className="flex items-center gap-3">
                  <MapPin className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <div className="text-sm text-muted-foreground">Location</div>
                    <div className="font-medium">{booking.location}</div>
                  </div>
                </div>
              )}

              {booking.contact && (
                <div className="flex items-center gap-3">
                  <Phone className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <div className="text-sm text-muted-foreground">Contact</div>
                    <div className="font-medium">{booking.contact}</div>
                  </div>
                </div>
              )}

              {booking.partner !== undefined && booking.partner !== null && (
                <div className="p-3 bg-muted rounded-lg">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary" />
                    <span className="font-medium">Partner Assigned</span>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {booking.partyEssentials && (
            <Card>
              <CardHeader>
                <CardTitle>Party Essentials</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {booking.partyEssentials.heatingConsole && (
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-primary" />
                      <span>Mini Heating Console</span>
                    </div>
                  )}
                  {booking.partyEssentials.waterDispenser && (
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-primary" />
                      <span>Water Dispenser</span>
                    </div>
                  )}
                  {booking.partyEssentials.disposables && (
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-primary" />
                      <span>Disposables</span>
                    </div>
                  )}
                  {!booking.partyEssentials.heatingConsole &&
                    !booking.partyEssentials.waterDispenser &&
                    !booking.partyEssentials.disposables && (
                      <p className="text-muted-foreground">No essentials selected</p>
                    )}
                </div>
              </CardContent>
            </Card>
          )}

          {booking.foodCombos && (
            <Card>
              <CardHeader>
                <CardTitle>Food Combo</CardTitle>
              </CardHeader>
              <CardContent>
                {booking.foodCombos.vegPlatter && <Badge variant="secondary">Veg Platter</Badge>}
                {booking.foodCombos.nonVegPlatter && <Badge variant="secondary">Non-Veg Platter</Badge>}
                {!booking.foodCombos.vegPlatter && !booking.foodCombos.nonVegPlatter && (
                  <p className="text-muted-foreground">No food combo selected</p>
                )}
              </CardContent>
            </Card>
          )}

          {booking.notes && (
            <Card>
              <CardHeader>
                <CardTitle>Additional Notes</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{booking.notes}</p>
              </CardContent>
            </Card>
          )}

          {!isEventService && (
            <Card className="border-primary">
              <CardHeader>
                <CardTitle>Total Amount</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-primary">{formatPrice(PRICE_PER_SLAB)}</div>
                <p className="text-sm text-muted-foreground mt-1">For 3-hour service slab</p>
              </CardContent>
            </Card>
          )}

          <div className="flex flex-col sm:flex-row gap-3">
            <Button asChild className="flex-1 gap-2">
              <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="h-4 w-4" />
                Send List on WhatsApp
              </a>
            </Button>
            <Button asChild variant="outline" className="flex-1">
              <Link to="/my-bookings">Back to My Bookings</Link>
            </Button>
          </div>
        </div>
      </div>
    </AccessGate>
  );
}

