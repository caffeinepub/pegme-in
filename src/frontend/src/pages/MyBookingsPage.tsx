import { Link } from '@tanstack/react-router';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Calendar, Clock, MapPin, ArrowRight, Package } from 'lucide-react';
import { useGetMyBookings } from '@/hooks/useQueries';
import AccessGate from '@/components/auth/AccessGate';
import { getSlabLabel } from '@/lib/timeSlabs';
import { formatPrice, PRICE_PER_SLAB } from '@/lib/pricing';
import { format } from 'date-fns';

export default function MyBookingsPage() {
  const { data: bookings, isLoading } = useGetMyBookings();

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
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">My Bookings & Requests</h1>
          <p className="text-muted-foreground">View and manage all your service bookings and event requests</p>
        </div>

        {isLoading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-muted-foreground">Loading your bookings...</p>
          </div>
        ) : !bookings || bookings.length === 0 ? (
          <Card>
            <CardHeader>
              <CardTitle>No Bookings Yet</CardTitle>
              <CardDescription>You haven't made any bookings or requests yet.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button asChild>
                <Link to="/book">Book Butler/Waiter Service</Link>
              </Button>
              <Button asChild variant="outline" className="ml-3">
                <Link to="/organizing-essentials">Request Event Services</Link>
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {bookings.map((booking) => {
              const isEventService = !!booking.eventService;
              return (
                <Card key={booking.id.toString()} className="hover:shadow-md transition-shadow">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="space-y-1">
                        <CardTitle className="flex items-center gap-2">
                          {isEventService ? (
                            <>
                              <Package className="h-5 w-5" />
                              Event Service Request
                            </>
                          ) : (
                            <>
                              Service Booking
                            </>
                          )}
                        </CardTitle>
                        <CardDescription>Ref: {booking.id.toString()}</CardDescription>
                      </div>
                      <Badge className={getStatusColor(booking.status)}>{getStatusLabel(booking.status)}</Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-2 gap-4 mb-4">
                      {!isEventService && booking.serviceType && (
                        <div className="text-sm">
                          <span className="text-muted-foreground">Service: </span>
                          <span className="font-medium capitalize">{Object.keys(booking.serviceType)[0]}</span>
                        </div>
                      )}
                      {isEventService && (
                        <div className="text-sm">
                          <span className="text-muted-foreground">Type: </span>
                          <span className="font-medium capitalize">
                            {Object.keys(booking.eventService!)[0].replace(/([A-Z])/g, ' $1').trim()}
                          </span>
                        </div>
                      )}
                      {booking.date && (
                        <div className="flex items-center gap-2 text-sm">
                          <Calendar className="h-4 w-4 text-muted-foreground" />
                          <span>{format(new Date(booking.date), 'PPP')}</span>
                        </div>
                      )}
                      {booking.timeSlab && (
                        <div className="flex items-center gap-2 text-sm">
                          <Clock className="h-4 w-4 text-muted-foreground" />
                          <span>{getSlabLabel(booking.timeSlab)}</span>
                        </div>
                      )}
                      {booking.location && (
                        <div className="flex items-center gap-2 text-sm">
                          <MapPin className="h-4 w-4 text-muted-foreground" />
                          <span className="truncate">{booking.location}</span>
                        </div>
                      )}
                      {!isEventService && (
                        <div className="text-sm">
                          <span className="text-muted-foreground">Amount: </span>
                          <span className="font-bold text-primary">{formatPrice(PRICE_PER_SLAB)}</span>
                        </div>
                      )}
                    </div>
                    <Button asChild variant="outline" size="sm" className="gap-2">
                      <Link to="/booking/$bookingId" params={{ bookingId: booking.id.toString() }}>
                        View Details <ArrowRight className="h-4 w-4" />
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}
      </div>
    </AccessGate>
  );
}

