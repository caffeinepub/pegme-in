import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { useGetAllBookings, useGetAllPartners } from '@/hooks/useQueries';
import AccessGate from '@/components/auth/AccessGate';
import AssignPartnerDialog from '@/components/admin/AssignPartnerDialog';
import { format } from 'date-fns';

export default function AdminAssignmentPage() {
  const { data: bookings, isLoading: bookingsLoading } = useGetAllBookings();
  const { data: partners, isLoading: partnersLoading } = useGetAllPartners();
  const [selectedBookingId, setSelectedBookingId] = useState<bigint | null>(null);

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
    <AccessGate requireAuth requireAdmin>
      <div className="container py-12">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Admin Assignment Dashboard</h1>
          <p className="text-muted-foreground">Assign bookings to partners and manage assignments</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6 mb-6">
          <Card>
            <CardHeader>
              <CardTitle>Total Bookings</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{bookings?.length ?? 0}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Active Partners</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{partners?.filter(p => p.available).length ?? 0}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Pending Assignments</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">
                {bookings?.filter(b => b.status === 'pending').length ?? 0}
              </div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>All Bookings</CardTitle>
            <CardDescription>Click on a booking to assign a partner</CardDescription>
          </CardHeader>
          <CardContent>
            {bookingsLoading ? (
              <div className="text-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
                <p className="text-muted-foreground">Loading bookings...</p>
              </div>
            ) : !bookings || bookings.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-muted-foreground">No bookings yet</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>ID</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Location</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Partner</TableHead>
                      <TableHead>Action</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {bookings.map((booking) => {
                      const isEventService = !!booking.eventService;
                      const serviceLabel = isEventService
                        ? Object.keys(booking.eventService!)[0].replace(/([A-Z])/g, ' $1').trim()
                        : booking.serviceType
                        ? Object.keys(booking.serviceType)[0]
                        : 'N/A';
                      
                      return (
                        <TableRow key={booking.id.toString()}>
                          <TableCell className="font-mono">{booking.id.toString()}</TableCell>
                          <TableCell className="capitalize">{serviceLabel}</TableCell>
                          <TableCell>
                            {booking.date ? format(new Date(booking.date), 'PP') : 'N/A'}
                          </TableCell>
                          <TableCell className="max-w-xs truncate">{booking.location ?? 'N/A'}</TableCell>
                          <TableCell>
                            <Badge className={getStatusColor(booking.status)}>{getStatusLabel(booking.status)}</Badge>
                          </TableCell>
                          <TableCell>
                            {booking.partner !== undefined && booking.partner !== null ? (
                              <Badge variant="secondary">Assigned</Badge>
                            ) : (
                              <span className="text-muted-foreground">Unassigned</span>
                            )}
                          </TableCell>
                          <TableCell>
                            <AssignPartnerDialog
                              bookingId={booking.id}
                              currentPartnerId={booking.partner ?? undefined}
                              partners={partners ?? []}
                            />
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </AccessGate>
  );
}

