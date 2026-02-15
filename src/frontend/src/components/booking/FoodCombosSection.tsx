import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Leaf, Drumstick } from 'lucide-react';

interface FoodCombos {
  vegPlatter: boolean;
  nonVegPlatter: boolean;
}

interface FoodCombosSectionProps {
  value: FoodCombos;
  onChange: (value: FoodCombos) => void;
}

export default function FoodCombosSection({ value, onChange }: FoodCombosSectionProps) {
  const selectedOption = value.vegPlatter ? 'veg' : value.nonVegPlatter ? 'nonveg' : 'none';

  const handleChange = (option: string) => {
    if (option === 'veg') {
      onChange({ vegPlatter: true, nonVegPlatter: false });
    } else if (option === 'nonveg') {
      onChange({ vegPlatter: false, nonVegPlatter: true });
    } else {
      onChange({ vegPlatter: false, nonVegPlatter: false });
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Food Combos</CardTitle>
        <CardDescription>Choose a platter option for your event</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <RadioGroup value={selectedOption} onValueChange={handleChange}>
          <div className="flex items-start space-x-3 p-3 rounded-lg border hover:bg-muted/50 transition-colors">
            <RadioGroupItem value="veg" id="veg" />
            <div className="flex-1 space-y-1">
              <Label htmlFor="veg" className="flex items-center gap-2 cursor-pointer">
                <Leaf className="h-4 w-4 text-green-600" />
                <span className="font-medium">Veg Platter</span>
              </Label>
              <p className="text-sm text-muted-foreground">Delicious vegetarian options for your guests</p>
            </div>
          </div>

          <div className="flex items-start space-x-3 p-3 rounded-lg border hover:bg-muted/50 transition-colors">
            <RadioGroupItem value="nonveg" id="nonveg" />
            <div className="flex-1 space-y-1">
              <Label htmlFor="nonveg" className="flex items-center gap-2 cursor-pointer">
                <Drumstick className="h-4 w-4 text-orange-600" />
                <span className="font-medium">Non-Veg Platter</span>
              </Label>
              <p className="text-sm text-muted-foreground">Premium non-vegetarian selections</p>
            </div>
          </div>

          <div className="flex items-start space-x-3 p-3 rounded-lg border hover:bg-muted/50 transition-colors">
            <RadioGroupItem value="none" id="none" />
            <div className="flex-1 space-y-1">
              <Label htmlFor="none" className="cursor-pointer">
                <span className="font-medium">No Food Combo</span>
              </Label>
              <p className="text-sm text-muted-foreground">Skip food service for this booking</p>
            </div>
          </div>
        </RadioGroup>

        <div className="p-4 bg-muted rounded-lg">
          <div className="flex items-center gap-2 mb-2">
            <Badge variant="secondary">Coming Soon</Badge>
            <span className="font-medium">Custom Menu Items</span>
          </div>
          <p className="text-sm text-muted-foreground">
            Individual menu items and custom selections will be available soon. Stay tuned!
          </p>
        </div>
      </CardContent>
    </Card>
  );
}

