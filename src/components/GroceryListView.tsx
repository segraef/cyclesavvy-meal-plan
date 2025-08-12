import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Checkbox } from '@/components/ui/checkbox';
import { 
  ShoppingCart, 
  Storefront, 
  Plant, 
  CurrencyDollar,
  CheckCircle,
  Circle,
  TrendDown
} from '@phosphor-icons/react';
import type { GroceryList, GroceryItem } from '@/types';
import { groceryListToText, shareText } from '@/lib/grocery-utils';

interface GroceryListViewProps {
  groceryList: GroceryList;
  farmersMarketToggle: boolean;
  onToggleFarmersMarket: () => void;
  savings: {
    supermarketTotal: number;
    farmersMarketTotal: number;
    totalSavings: number;
  } | null;
}

const sectionIcons: { [key: string]: any } = {
  produce: Plant,
  dairy: ShoppingCart,
  meat: ShoppingCart,
  frozen: ShoppingCart,
  pantry: ShoppingCart,
  bakery: ShoppingCart
};

const sectionLabels: { [key: string]: string } = {
  produce: 'Produce',
  dairy: 'Dairy & Eggs',
  meat: 'Meat & Seafood', 
  frozen: 'Frozen',
  pantry: 'Pantry & Dry Goods',
  bakery: 'Bakery'
};

const sectionColors: { [key: string]: string } = {
  produce: 'bg-green-100 text-green-800 border-green-200',
  dairy: 'bg-blue-100 text-blue-800 border-blue-200',
  meat: 'bg-red-100 text-red-800 border-red-200',
  frozen: 'bg-cyan-100 text-cyan-800 border-cyan-200',
  pantry: 'bg-yellow-100 text-yellow-800 border-yellow-200',
  bakery: 'bg-orange-100 text-orange-800 border-orange-200'
};

interface GroceryItemRowProps {
  item: GroceryItem;
  onToggleCompleted: (itemName: string) => void;
  isCompleted: boolean;
}

function GroceryItemRow({ item, onToggleCompleted, isCompleted }: GroceryItemRowProps) {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(amount);
  };

  return (
    <div className={`flex items-center gap-3 p-3 rounded-lg border transition-all ${
      isCompleted ? 'bg-muted/50 opacity-60' : 'bg-background hover:bg-muted/30'
    }`}>
      <Checkbox
        checked={isCompleted}
        onCheckedChange={() => onToggleCompleted(item.name)}
        className="flex-shrink-0"
      />
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between">
          <div className="flex-1">
            <p className={`font-medium text-sm ${isCompleted ? 'line-through text-muted-foreground' : 'text-foreground'}`}>
              {item.name}
            </p>
            <p className="text-xs text-muted-foreground">{item.quantity}</p>
          </div>
          <div className="flex items-center gap-2 flex-shrink-0">
            {item.fromFarmersMarket && (
              <Badge variant="outline" className="text-xs bg-green-50 text-green-700 border-green-200">
                <Plant className="w-3 h-3 mr-1" />
                Local
              </Badge>
            )}
            {item.estimatedPrice && (
              <span className={`text-sm font-medium ${isCompleted ? 'text-muted-foreground' : 'text-foreground'}`}>
                {formatCurrency(item.fromFarmersMarket ? item.estimatedPrice * 0.85 : item.estimatedPrice)}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export function GroceryListView({ 
  groceryList, 
  farmersMarketToggle, 
  onToggleFarmersMarket,
  savings 
}: GroceryListViewProps) {
  const [completedItems, setCompletedItems] = useState<Set<string>>(new Set());
  const [selectedSections, setSelectedSections] = useState<Set<string>>(new Set(Object.keys(groceryList.sections)));

  const toggleItemCompleted = (itemName: string) => {
    const newCompleted = new Set(completedItems);
    if (newCompleted.has(itemName)) {
      newCompleted.delete(itemName);
    } else {
      newCompleted.add(itemName);
    }
    setCompletedItems(newCompleted);
  };

  const toggleSection = (section: string) => {
    const newSelected = new Set(selectedSections);
    if (newSelected.has(section)) {
      newSelected.delete(section);
    } else {
      newSelected.add(section);
    }
    setSelectedSections(newSelected);
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(amount);
  };

  const getCompletionStats = () => {
    const totalItems = groceryList.items.length;
    const completedCount = completedItems.size;
    return { totalItems, completedCount, percentage: (completedCount / totalItems) * 100 };
  };

  const stats = getCompletionStats();
  const supermarketItems = groceryList.items.filter(item => !item.fromFarmersMarket);
  const farmersMarketItems = groceryList.items.filter(item => item.fromFarmersMarket);

  return (
    <div className="space-y-6">
      {/* Header with Toggle and Stats */}
      <Card className="border-secondary/20 bg-secondary/5">
        <CardHeader>
          <div className="flex items-center justify-between gap-4">
            <div>
              <CardTitle className="flex items-center gap-2">
                <ShoppingCart className="w-5 h-5 text-secondary" />
                Weekly Grocery List
              </CardTitle>
              <CardDescription>
                {stats.totalItems} items • {stats.completedCount} completed ({Math.round(stats.percentage)}%)
              </CardDescription>
            </div>
            <div className="flex items-center gap-2">
              <Label htmlFor="farmers-market" className="text-sm font-medium">
                Support local farmers
              </Label>
              <Switch
                id="farmers-market"
                checked={farmersMarketToggle}
                onCheckedChange={onToggleFarmersMarket}
              />
              <Button
                variant="outline"
                size="sm"
                onClick={async () => {
                  const txt = groceryListToText(groceryList);
                  const ok = await shareText(txt);
                  if (!ok) alert('Copied list to clipboard. You can paste it into Notes.');
                }}
              >
                Export
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center">
              <div className="flex items-center justify-center gap-1 mb-1">
                <Storefront className="w-4 h-4 text-primary" />
              </div>
              <p className="text-sm font-medium">
                {formatCurrency(savings?.supermarketTotal || 0)}
              </p>
              <p className="text-xs text-muted-foreground">Supermarket ({supermarketItems.length} items)</p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center gap-1 mb-1">
                <Plant className="w-4 h-4 text-green-600" />
              </div>
              <p className="text-sm font-medium">
                {formatCurrency(savings?.farmersMarketTotal || 0)}
              </p>
              <p className="text-xs text-muted-foreground">Farmers market ({farmersMarketItems.length} items)</p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center gap-1 mb-1">
                <TrendDown className="w-4 h-4 text-accent" />
              </div>
              <p className="text-sm font-medium text-accent">
                {savings?.totalSavings ? formatCurrency(savings.totalSavings) : '$0.00'}
              </p>
              <p className="text-xs text-muted-foreground">Potential savings</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Shopping Summary */}
      {farmersMarketToggle && farmersMarketItems.length > 0 && (
        <Card className="border-green-200 bg-green-50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-green-800">
              <Plant className="w-5 h-5" />
              Shop Local First
            </CardTitle>
            <CardDescription className="text-green-600">
              Visit your farmers market for fresh, local produce and save money
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {farmersMarketItems.map((item, index) => (
                <GroceryItemRow
                  key={index}
                  item={item}
                  onToggleCompleted={toggleItemCompleted}
                  isCompleted={completedItems.has(item.name)}
                />
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Section Toggle Buttons */}
      <div className="flex flex-wrap gap-2">
        {Object.keys(groceryList.sections).map((section) => {
          const SectionIcon = sectionIcons[section];
          const isSelected = selectedSections.has(section);
          return (
            <Button
              key={section}
              variant={isSelected ? "default" : "outline"}
              size="sm"
              onClick={() => toggleSection(section)}
              className="flex items-center gap-2"
            >
              <SectionIcon className="w-4 h-4" />
              {sectionLabels[section]}
              <Badge variant="secondary" className="ml-1">
                {groceryList.sections[section].length}
              </Badge>
            </Button>
          );
        })}
      </div>

      {/* Grocery Sections */}
      <div className="space-y-4">
        {Object.entries(groceryList.sections)
          .filter(([section]) => selectedSections.has(section))
          .map(([section, items]) => {
            const SectionIcon = sectionIcons[section];
            const sectionItems = items.filter(item => !farmersMarketToggle || !item.fromFarmersMarket);
            
            if (sectionItems.length === 0) return null;

            return (
              <Card key={section}>
                <CardHeader className="pb-3">
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <SectionIcon className="w-5 h-5 text-secondary" />
                    {sectionLabels[section]}
                    <Badge className={sectionColors[section]} variant="secondary">
                      {sectionItems.length}
                    </Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {sectionItems.map((item, index) => (
                      <GroceryItemRow
                        key={index}
                        item={item}
                        onToggleCompleted={toggleItemCompleted}
                        isCompleted={completedItems.has(item.name)}
                      />
                    ))}
                  </div>
                </CardContent>
              </Card>
            );
          })}
      </div>

      {/* Shopping Tips */}
      <Card className="border-accent/20 bg-accent/5">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-accent">
            <CurrencyDollar className="w-5 h-5" />
            Money-Saving Tips
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="text-sm text-muted-foreground space-y-1">
            <li>• Check store flyers for weekly sales on your grocery items</li>
            <li>• Buy seasonal produce for better prices and quality</li>
            <li>• Consider buying pantry staples in bulk to save money</li>
            <li>• Use store loyalty programs and digital coupons</li>
            {farmersMarketToggle && (
              <li>• Visit farmers markets near closing time for potential discounts</li>
            )}
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}