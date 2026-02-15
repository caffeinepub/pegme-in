import { useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { UserPlus, Loader2 } from 'lucide-react';
import { useAssignBookingToPartner } from '@/hooks/useQueries';
import { toast } from 'sonner';
import type { PartnerProfile } from '../../backend';

interface AssignPartnerDialogProps {
  bookingId: bigint;
  currentPartnerId?: bigint;
  partners: PartnerProfile[];
}

export default function AssignPartnerDialog({ bookingId, currentPartnerId, partners }: AssignPartnerDialogProps) {
  const [open, setOpen] = useState(false);
  const [selectedPartnerId, setSelectedPartnerId] = useState<string>(currentPartnerId?.toString() ?? '');
  const assignPartner = useAssignBookingToPartner();

  const handleAssign = async () => {
    if (!selectedPartnerId) {
      toast.error('Please select a partner');
      return;
    }

    try {
      await assignPartner.mutateAsync({
        bookingId,
        partnerId: BigInt(selectedPartnerId)
      });
      toast.success('Partner assigned successfully');
      setOpen(false);
    } catch (error) {
      console.error('Assignment error:', error);
      toast.error('Failed to assign partner');
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm" className="gap-2">
          <UserPlus className="h-4 w-4" />
          {currentPartnerId ? 'Reassign' : 'Assign'}
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Assign Partner</DialogTitle>
          <DialogDescription>Select a partner to assign to this booking</DialogDescription>
        </DialogHeader>
        <div className="space-y-4">
          <div className="space-y-2">
            <Label>Partner</Label>
            <Select value={selectedPartnerId} onValueChange={setSelectedPartnerId}>
              <SelectTrigger>
                <SelectValue placeholder="Select a partner" />
              </SelectTrigger>
              <SelectContent>
                {partners.map((partner) => (
                  <SelectItem key={partner.id.toString()} value={partner.id.toString()}>
                    {partner.name} - {Object.keys(partner.serviceType)[0]} {partner.available ? '✓' : '(Unavailable)'}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <Button onClick={handleAssign} className="w-full" disabled={assignPartner.isPending}>
            {assignPartner.isPending ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Assigning...
              </>
            ) : (
              'Assign Partner'
            )}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

