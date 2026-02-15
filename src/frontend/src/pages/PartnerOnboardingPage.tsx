import { useState, useEffect } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Loader2, CheckCircle2 } from 'lucide-react';
import { toast } from 'sonner';
import { useCreatePartnerProfile } from '@/hooks/useQueries';
import { useAuthz } from '@/hooks/useAuthz';
import AccessGate from '@/components/auth/AccessGate';
import { ServiceType } from '../backend';

export default function PartnerOnboardingPage() {
  const navigate = useNavigate();
  const { isAuthenticated, userProfile, isPartner } = useAuthz();
  const createPartner = useCreatePartnerProfile();

  const [name, setName] = useState('');
  const [serviceType, setServiceType] = useState<'butler' | 'waiter'>('butler');

  useEffect(() => {
    if (userProfile?.name) {
      setName(userProfile.name);
    }
  }, [userProfile]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim()) {
      toast.error('Please enter your name');
      return;
    }

    try {
      await createPartner.mutateAsync({
        name: name.trim(),
        serviceType: { [serviceType]: null } as unknown as ServiceType
      });

      toast.success('Partner profile created successfully!');
      navigate({ to: '/partner/dashboard' });
    } catch (error) {
      console.error('Partner creation error:', error);
      toast.error('Failed to create partner profile. You may already have one.');
    }
  };

  if (isPartner) {
    return (
      <AccessGate requireAuth>
        <div className="container py-12">
          <div className="max-w-2xl mx-auto">
            <Card>
              <CardHeader>
                <div className="mx-auto mb-4 h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center">
                  <CheckCircle2 className="h-10 w-10 text-primary" />
                </div>
                <CardTitle className="text-center">You're Already a Partner!</CardTitle>
                <CardDescription className="text-center">
                  You have an active partner profile with Pegme.in
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button asChild className="w-full">
                  <a href="/partner/dashboard">Go to Partner Dashboard</a>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </AccessGate>
    );
  }

  return (
    <AccessGate requireAuth>
      <div className="container py-12">
        <div className="max-w-2xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2">Become a Partner</h1>
            <p className="text-muted-foreground">
              Join Pegme.in as a service partner and start earning by providing butler, waiter, or event services
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Partner Information</CardTitle>
                <CardDescription>Tell us about yourself and the services you provide</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Your Name *</Label>
                  <Input
                    id="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your full name"
                  />
                </div>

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
                  <p className="text-sm text-muted-foreground">
                    Choose the primary service you'll be providing
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-muted/50">
              <CardContent className="pt-6">
                <h3 className="font-semibold mb-2">What happens next?</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Your partner profile will be created</li>
                  <li>• You'll get access to the partner dashboard</li>
                  <li>• Admin will assign bookings to you based on availability</li>
                  <li>• You can update job status and manage your assignments</li>
                </ul>
              </CardContent>
            </Card>

            <Button type="submit" size="lg" className="w-full" disabled={createPartner.isPending}>
              {createPartner.isPending ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Creating Profile...
                </>
              ) : (
                'Create Partner Profile'
              )}
            </Button>
          </form>
        </div>
      </div>
    </AccessGate>
  );
}

