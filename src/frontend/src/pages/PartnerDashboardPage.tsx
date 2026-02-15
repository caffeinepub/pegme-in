import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Calendar, Clock, MapPin, Phone, Package } from 'lucide-react';
import { useAuthz } from '@/hooks/useAuthz';
import { useGetPartnerBookings, useGetPartnerProfile, useUpdatePartnerAvailability } from '@/hooks/useQueries';
import AccessGate from '@/components/auth/AccessGate';
import JobStatusUpdater from '@/components/partner/JobStatusUpdater';
import { getSlabLabel } from '@/lib/timeSlabs';
import { format } from 'date-fns';
import { toast } from 'sonner';

export default function PartnerDashboardPage() {
  const { userProfile } = useAuthz();
  const partnerId = userProfile?.partnerId;
  
  const { data: partnerProfile } = useGetPartnerProfile(partnerId);
  const { data: bookings, isLoading } = useGetPartnerBookings(partnerId);
  const updateAvailability = useUpdatePartnerAvailability();

  const handleAvailabilityToggle = async (available: boolean) => {
    if (!partnerId) return;
    
    try {
      await updateAvailability.mutateAsync({ partnerId, available });
      toast.success(`Availability ${available ? 'enabled' : 'disabled'}`);
    } catch (error) {
      console.error('Availability update error:', error);
      toast.error('Failed to update availability');
    }
  };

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
    <AccessGate requireAuth requirePartner>
      <div className="container py-12">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Partner Dashboard</h1>
          <p className="text-muted-foreground">Manage your assigned jobs and availability</p>
        </div>

        {partnerProfile && (
          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Your Profile</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <div className="text-sm text-muted-foreground">Name</div>
                  <div className="font-medium">{partnerProfile.name}</div>
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">Service Type</div>
                  <div className="font-medium capitalize">{Object.keys(partnerProfile.serviceType)[0]}</div>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Switch
                  id="availability"
                  checked={partnerProfile.available}
                  onCheckedChange={handleAvailabilityToggle}
                  disabled={updateAvailability.isPending}
                />
                <Label htmlFor="availability">
                  {partnerProfile.available ? 'Available for assignments' : 'Not available'}
                </Label>
              </div>
            </CardContent>
          </Card>
        )}

        <Card>
          <CardHeader>
            <CardTitle>Assigned Jobs</CardTitle>
            <CardDescription>View and manage your current assignments</CardDescription>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="text-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
                <p className="text-muted-foreground">Loading assignments...</p>
              </div>
            ) : !bookings || bookings.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-muted-foreground">No jobs assigned yet</p>
              </div>
            ) : (
              <div className="space-y-4">
                {bookings.map((booking) => {
                  const isEventService = !!booking.eventService;
                  return (
                    <Card key={booking.id.toString()}>
                      <CardHeader>
                        <div className="flex items-start justify-between">
                          <div className="space-y-1">
                            <CardTitle className="text-lg">
                              {isEventService ? 'Event Service' : 'Service Booking'}
                            </CardTitle>
                            <CardDescription>Ref: {booking.id.toString()}</CardDescription>
                          </div>
                          <Badge className={getStatusColor(booking.status)}>{getStatusLabel(booking.status)}</Badge>
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="grid md:grid-cols-2 gap-4">
                          {!isEventService && booking.serviceType && (
                            <div className="text-sm">
                              <span className="text-muted-foreground">Service: </span>
                              <span className="font-medium capitalize">{Object.keys(booking.serviceType)[0]}</span>
                            </div>
                          )}
                          {isEventService && (
                            <div className="flex items-center gap-2 text-sm">
                              <Package className="h-4 w-4 text-muted-foreground" />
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
                              <span>{booking.location}</span>
                            </div>
                          )}
                          {booking.contact && (
                            <div className="flex items-center gap-2 text-sm">
                              <Phone className="h-4 w-4 text-muted-foreground" />
                              <span>{booking.contact}</span>
                            </div>
                          )}
                        </div>
                        {booking.notes && (
                          <div className="p-3 bg-muted rounded-lg text-sm">
                            <div className="font-medium mb-1">Notes:</div>
                            <div className="text-muted-foreground whitespace-pre-wrap">{booking.notes}</div>
                          </div>
                        )}
                        <JobStatusUpdater bookingId={booking.id} currentStatus={booking.status} />
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </AccessGate>
  );
}

