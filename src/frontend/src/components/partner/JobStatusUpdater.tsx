import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { useUpdateBookingForPartner } from '@/hooks/useQueries';
import { toast } from 'sonner';
import { BookingStatus } from '../../backend';

interface JobStatusUpdaterProps {
  bookingId: bigint;
  currentStatus: string;
}

export default function JobStatusUpdater({ bookingId, currentStatus }: JobStatusUpdaterProps) {
  const updateStatus = useUpdateBookingForPartner();

  const statusOptions = [
    { value: 'assigned', label: 'Accepted' },
    { value: 'inProgress', label: 'On the way / Started' },
    { value: 'completed', label: 'Completed' }
  ];

  const handleStatusChange = async (newStatus: string) => {
    try {
      await updateStatus.mutateAsync({
        bookingId,
        status: BookingStatus[newStatus as keyof typeof BookingStatus]
      });
      toast.success('Job status updated successfully');
    } catch (error) {
      console.error('Status update error:', error);
      toast.error('Failed to update status');
    }
  };

  return (
    <div className="space-y-2">
      <Label>Update Job Status</Label>
      <Select value={currentStatus} onValueChange={handleStatusChange} disabled={updateStatus.isPending}>
        <SelectTrigger>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {statusOptions.map((option) => (
            <SelectItem key={option.value} value={option.value}>
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}

