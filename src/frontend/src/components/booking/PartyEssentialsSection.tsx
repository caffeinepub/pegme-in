import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Flame, Droplets, Package } from 'lucide-react';

interface PartyEssentials {
  heatingConsole: boolean;
  waterDispenser: boolean;
  disposables: boolean;
}

interface PartyEssentialsSectionProps {
  value: PartyEssentials;
  onChange: (value: PartyEssentials) => void;
}

export default function PartyEssentialsSection({ value, onChange }: PartyEssentialsSectionProps) {
  const essentials = [
    {
      id: 'heatingConsole',
      label: 'Mini Heating Console',
      description: 'Keep food warm throughout your event',
      icon: Flame
    },
    {
      id: 'waterDispenser',
      label: 'Water Dispenser',
      description: 'Fresh water supply for guests',
      icon: Droplets
    },
    {
      id: 'disposables',
      label: 'Disposables',
      description: 'Plates, cups, and cutlery',
      icon: Package
    }
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Party Essentials</CardTitle>
        <CardDescription>Select the items you need for your outdoor event</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {essentials.map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.id} className="flex items-start space-x-3 p-3 rounded-lg border hover:bg-muted/50 transition-colors">
              <Checkbox
                id={item.id}
                checked={value[item.id as keyof PartyEssentials]}
                onCheckedChange={(checked) =>
                  onChange({ ...value, [item.id]: checked === true })
                }
              />
              <div className="flex-1 space-y-1">
                <Label htmlFor={item.id} className="flex items-center gap-2 cursor-pointer">
                  <Icon className="h-4 w-4 text-primary" />
                  <span className="font-medium">{item.label}</span>
                </Label>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </div>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}

