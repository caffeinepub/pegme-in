import { useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import { useCreateBooking } from '@/hooks/useQueries';
import { useAuthz } from '@/hooks/useAuthz';
import AccessGate from '@/components/auth/AccessGate';
import OrganizingEssentialsCategoryPicker from '@/components/booking/OrganizingEssentialsCategoryPicker';
import { EventServiceType } from '../backend';

export default function OrganizingEssentialsPage() {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuthz();
  const createBooking = useCreateBooking();

  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [location, setLocation] = useState('');
  const [contact, setContact] = useState('');
  const [requirements, setRequirements] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (selectedCategories.length === 0) {
      toast.error('Please select at least one service category');
      return;
    }

    if (!location.trim() || !contact.trim() || !requirements.trim()) {
      toast.error('Please fill in all required fields');
      return;
    }

    try {
      const primaryCategory = selectedCategories[0];
      const allCategories = selectedCategories.join(', ');
      const notesWithCategories = `Categories: ${allCategories}\n\nRequirements: ${requirements.trim()}`;

      const bookingId = await createBooking.mutateAsync({
        eventService: { [primaryCategory]: null } as unknown as EventServiceType,
        location: location.trim(),
        contact: contact.trim(),
        notes: notesWithCategories
      });

      toast.success('Event service request submitted successfully!');
      navigate({ to: '/booking/$bookingId', params: { bookingId: bookingId.toString() } });
    } catch (error) {
      console.error('Request error:', error);
      toast.error('Failed to submit request. Please try again.');
    }
  };

  return (
    <AccessGate requireAuth>
      <div className="container py-12">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2">Organizing Essentials & Event Services</h1>
            <p className="text-muted-foreground">
              Request comprehensive event production services including venue, sound, lighting, branding, and more
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <OrganizingEssentialsCategoryPicker value={selectedCategories} onChange={setSelectedCategories} />

            <Card>
              <CardHeader>
                <CardTitle>Event Details</CardTitle>
                <CardDescription>Provide information about your event</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="location">Event Location *</Label>
                  <Input
                    id="location"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="Enter venue or event location"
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
                  <Label htmlFor="requirements">Detailed Requirements *</Label>
                  <Textarea
                    id="requirements"
                    value={requirements}
                    onChange={(e) => setRequirements(e.target.value)}
                    placeholder="Describe your event needs, expected guest count, date preferences, budget range, and any specific requirements..."
                    rows={6}
                  />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-muted/50">
              <CardContent className="pt-6">
                <p className="text-sm text-muted-foreground">
                  After submitting your request, our team will review your requirements and contact you with a customized quote and timeline.
                </p>
              </CardContent>
            </Card>

            <Button type="submit" size="lg" className="w-full" disabled={createBooking.isPending}>
              {createBooking.isPending ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Submitting Request...
                </>
              ) : (
                'Submit Request'
              )}
            </Button>
          </form>
        </div>
      </div>
    </AccessGate>
  );
}

