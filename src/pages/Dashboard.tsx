import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useAppStore } from '@/store/appStore';
import { FoodItem } from '@/types';
import { useCountUp } from '@/hooks/useCountUp';
import { Package, Clock, AlertTriangle, DollarSign } from 'lucide-react';

const mockFoodItems: FoodItem[] = [
  {
    id: '1',
    name: 'Fresh Tomatoes',
    image: 'https://images.unsplash.com/photo-1546097491-b8bd0bfe77a0?w=400',
    freshness: 'fresh',
    confidence: 95,
    daysLeft: 5,
    category: 'Vegetables',
    uploadedAt: new Date().toISOString(),
  },
  {
    id: '2',
    name: 'Bananas',
    image: 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=400',
    freshness: 'expiring',
    confidence: 87,
    daysLeft: 2,
    category: 'Fruits',
    uploadedAt: new Date().toISOString(),
  },
  {
    id: '3',
    name: 'Milk',
    image: 'https://images.unsplash.com/photo-1563636619-e9143da7973b?w=400',
    freshness: 'expiring',
    confidence: 82,
    daysLeft: 1,
    category: 'Dairy',
    uploadedAt: new Date().toISOString(),
  },
  {
    id: '4',
    name: 'Bread',
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400',
    freshness: 'spoiled',
    confidence: 91,
    daysLeft: 0,
    category: 'Bakery',
    uploadedAt: new Date().toISOString(),
  },
];


export const Dashboard = () => {
  const { foodItems, stats, setFoodItems, updateStats } = useAppStore();

  useEffect(() => {
    setFoodItems(mockFoodItems);
    updateStats({
      totalItems: mockFoodItems.length,
      expiringSoon: mockFoodItems.filter((item) => item.freshness === 'expiring').length,
      spoiledItems: mockFoodItems.filter((item) => item.freshness === 'spoiled').length,
      estimatedSavings: 127.50,
    });
  }, [setFoodItems, updateStats]);

  const totalItems = useCountUp(stats.totalItems);
  const expiringSoon = useCountUp(stats.expiringSoon);
  const spoiledItems = useCountUp(stats.spoiledItems);
  const estimatedSavings = useCountUp(stats.estimatedSavings, 2500);

  const summaryCards = [
    {
      title: 'Total Items',
      value: totalItems,
      icon: Package,
      color: 'text-blue-500',
    },
    {
      title: 'Expiring Soon',
      value: expiringSoon,
      icon: Clock,
      color: 'text-amber-500',
    },
    {
      title: 'Spoiled Items',
      value: spoiledItems,
      icon: AlertTriangle,
      color: 'text-red-500',
    },
    {
      title: 'Estimated Savings',
      value: `$${estimatedSavings.toFixed(2)}`,
      icon: DollarSign,
      color: 'text-green-500',
    },
  ];

  const getFreshnessBadge = (freshness: string) => {
    switch (freshness) {
      case 'fresh':
        return <Badge variant="success">Fresh</Badge>;
      case 'expiring':
        return <Badge variant="warning">Expiring</Badge>;
      case 'spoiled':
        return <Badge variant="danger">Spoiled</Badge>;
      default:
        return <Badge>Unknown</Badge>;
    }
  };

  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-4xl font-bold mb-2">Dashboard</h1>
        <p className="text-muted-foreground">Monitor your food freshness at a glance</p>
      </motion.div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {summaryCards.map((card, index) => {
          const Icon = card.icon;
          return (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <Card className="hover:scale-105 transition-transform duration-200">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">{card.title}</CardTitle>
                  <Icon className={`h-5 w-5 ${card.color}`} />
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold">{card.value}</div>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>

      {/* Food Items Grid */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.5 }}
      >
        <h2 className="text-2xl font-bold mb-4">Your Items</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {foodItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1, duration: 0.3 }}
            >
              <Card className={`overflow-hidden hover:scale-105 transition-all duration-200 ${
                item.freshness === 'expiring' ? 'ring-2 ring-amber-500 shadow-glow' : ''
              }`}>
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-2 right-2">
                    {getFreshnessBadge(item.freshness)}
                  </div>
                </div>
                <CardHeader>
                  <CardTitle className="text-xl">{item.name}</CardTitle>
                  <p className="text-sm text-muted-foreground">{item.category}</p>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Confidence</span>
                      <span className="font-medium">{item.confidence}%</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Days Left</span>
                      <span className="font-medium">{item.daysLeft} days</span>
                    </div>
                    <div className="mt-4">
                      <div className="flex justify-between text-xs mb-1">
                        <span>Freshness</span>
                        <span>{item.daysLeft} days remaining</span>
                      </div>
                      <div className="h-2 bg-muted rounded-full overflow-hidden">
                        <motion.div
                          className={`h-full ${
                            item.freshness === 'fresh' ? 'bg-green-500' :
                            item.freshness === 'expiring' ? 'bg-amber-500' : 'bg-red-500'
                          }`}
                          initial={{ width: 0 }}
                          animate={{ width: `${(item.daysLeft / 7) * 100}%` }}
                          transition={{ delay: 0.5, duration: 1 }}
                        />
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

