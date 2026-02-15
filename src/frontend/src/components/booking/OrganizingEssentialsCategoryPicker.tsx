import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Building2, Volume2, Lightbulb, Theater, Megaphone, Palette, Hammer, Users } from 'lucide-react';

interface OrganizingEssentialsCategoryPickerProps {
  value: string[];
  onChange: (value: string[]) => void;
}

export default function OrganizingEssentialsCategoryPicker({ value, onChange }: OrganizingEssentialsCategoryPickerProps) {
  const categories = [
    {
      id: 'venueBooking',
      label: 'Venue Booking',
      description: 'Find and book the perfect venue for your event',
      icon: Building2
    },
    {
      id: 'soundSystem',
      label: 'Sound System',
      description: 'Professional audio equipment and technicians',
      icon: Volume2
    },
    {
      id: 'lighting',
      label: 'Lighting',
      description: 'Stage and ambient lighting solutions',
      icon: Lightbulb
    },
    {
      id: 'stageSetup',
      label: 'Stage Setup',
      description: 'Complete stage design and construction',
      icon: Theater
    },
    {
      id: 'billboardAds',
      label: 'Billboard & Vinyl Ads',
      description: 'Flex, vinyl, and billboard advertising',
      icon: Megaphone
    },
    {
      id: 'branding',
      label: 'Branding & Design',
      description: 'Templates, posters, visiting cards, product branding',
      icon: Palette
    },
    {
      id: 'temporaryStructure',
      label: 'Temporary Structures',
      description: 'Counter setups, entry elements, wooden/steel structures',
      icon: Hammer
    },
    {
      id: 'eventManagement',
      label: 'Event Management Teams',
      description: 'Professional event coordination and notification teams',
      icon: Users
    }
  ];

  const toggleCategory = (categoryId: string) => {
    if (value.includes(categoryId)) {
      onChange(value.filter(id => id !== categoryId));
    } else {
      onChange([...value, categoryId]);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Select Services</CardTitle>
        <CardDescription>Choose the event services you need (select multiple)</CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        {categories.map((category) => {
          const Icon = category.icon;
          return (
            <div
              key={category.id}
              className="flex items-start space-x-3 p-3 rounded-lg border hover:bg-muted/50 transition-colors"
            >
              <Checkbox
                id={category.id}
                checked={value.includes(category.id)}
                onCheckedChange={() => toggleCategory(category.id)}
              />
              <div className="flex-1 space-y-1">
                <Label htmlFor={category.id} className="flex items-center gap-2 cursor-pointer">
                  <Icon className="h-4 w-4 text-primary" />
                  <span className="font-medium">{category.label}</span>
                </Label>
                <p className="text-sm text-muted-foreground">{category.description}</p>
              </div>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}

