import { useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { CalendarIcon, Loader2 } from 'lucide-react';
import { format } from 'date-fns';
import { toast } from 'sonner';
import { useCreateBooking } from '@/hooks/useQueries';
import { useAuthz } from '@/hooks/useAuthz';
import AccessGate from '@/components/auth/AccessGate';
import PartyEssentialsSection from '@/components/booking/PartyEssentialsSection';
import FoodCombosSection from '@/components/booking/FoodCombosSection';
import { TIME_SLABS } from '@/lib/timeSlabs';
import { PRICE_PER_SLAB, formatPrice } from '@/lib/pricing';
import { ServiceType } from '../backend';

export default function CustomerBookingPage() {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuthz();
  const createBooking = useCreateBooking();

  const [serviceType, setServiceType] = useState<'butler' | 'waiter'>('butler');
  const [date, setDate] = useState<Date>();
  const [timeSlab, setTimeSlab] = useState<string>('');
  const [location, setLocation] = useState('');
  const [contact, setContact] = useState('');
  const [notes, setNotes] = useState('');
  const [partyEssentials, setPartyEssentials] = useState({
    heatingConsole: false,
    waterDispenser: false,
    disposables: false
  });
  const [foodCombos, setFoodCombos] = useState({
    vegPlatter: false,
    nonVegPlatter: false
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!date || !timeSlab || !location.trim() || !contact.trim()) {
      toast.error('Please fill in all required fields');
      return;
    }

    try {
      const bookingId = await createBooking.mutateAsync({
        serviceType: { [serviceType]: null } as unknown as ServiceType,
        date: format(date, 'yyyy-MM-dd'),
        timeSlab,
        location: location.trim(),
        contact: contact.trim(),
        notes: notes.trim() || undefined,
        partyEssentials,
        foodCombos
      });

      toast.success('Booking created successfully!');
      navigate({ to: '/booking-success/$bookingId', params: { bookingId: bookingId.toString() } });
    } catch (error) {
      console.error('Booking error:', error);
      toast.error('Failed to create booking. Please try again.');
    }
  };

  const selectedSlab = TIME_SLABS.find(s => s.id === timeSlab);

  return (
    <AccessGate requireAuth>
      <div className="container py-12">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2">Book Butler/Waiter Service</h1>
            <p className="text-muted-foreground">
              Fill in the details below to book your professional service for {formatPrice(PRICE_PER_SLAB)} per 3-hour slab
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Service Details</CardTitle>
                <CardDescription>Choose your service type and schedule</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="serviceType">Service Type *</Label>
                  <Select value={serviceType} onValueChange={(v) => setServiceType(v as 'butler' | 'waiter')}>
                    <SelectTrigger id="serviceType">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="butler">Butler</SelectItem>
                      <SelectItem value="waiter">Waiter</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Date *</Label>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button variant="outline" className="w-full justify-start text-left font-normal">
                          <CalendarIcon className="mr-2 h-4 w-4" />
                          {date ? format(date, 'PPP') : 'Pick a date'}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0">
                        <Calendar mode="single" selected={date} onSelect={setDate} disabled={(date) => date < new Date()} />
                      </PopoverContent>
                    </Popover>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="timeSlab">Time Slab (3 hours) *</Label>
                    <Select value={timeSlab} onValueChange={setTimeSlab}>
                      <SelectTrigger id="timeSlab">
                        <SelectValue placeholder="Select time slot" />
                      </SelectTrigger>
                      <SelectContent>
                        {TIME_SLABS.map((slab) => (
                          <SelectItem key={slab.id} value={slab.id}>
                            {slab.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="location">Event Location *</Label>
                  <Input
                    id="location"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="Enter full address"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="contact">Contact Number *</Label>
                  <Input
                    id="contact"
                    type="tel"
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    placeholder="Your phone number"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="notes">Additional Notes</Label>
                  <Textarea
                    id="notes"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Any special requirements or instructions"
                    rows={3}
                  />
                </div>
              </CardContent>
            </Card>

            <PartyEssentialsSection value={partyEssentials} onChange={setPartyEssentials} />

            <FoodCombosSection value={foodCombos} onChange={setFoodCombos} />

            <Card className="border-primary">
              <CardHeader>
                <CardTitle>Booking Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Service:</span>
                  <span className="font-medium capitalize">{serviceType}</span>
                </div>
                {date && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Date:</span>
                    <span className="font-medium">{format(date, 'PPP')}</span>
                  </div>
                )}
                {selectedSlab && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Time:</span>
                    <span className="font-medium">{selectedSlab.label}</span>
                  </div>
                )}
                <div className="border-t pt-3 flex justify-between text-lg font-bold">
                  <span>Total:</span>
                  <span className="text-primary">{formatPrice(PRICE_PER_SLAB)}</span>
                </div>
              </CardContent>
            </Card>

            <Button type="submit" size="lg" className="w-full" disabled={createBooking.isPending}>
              {createBooking.isPending ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Creating Booking...
                </>
              ) : (
                'Confirm Booking'
              )}
            </Button>
          </form>
        </div>
      </div>
    </AccessGate>
  );
}

