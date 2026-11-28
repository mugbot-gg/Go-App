import { useState } from 'react';
import { Item } from '@/data/mockData';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Calendar, MapPin, Star, ArrowRight, Share2, Navigation, Car, Footprints, Check } from 'lucide-react';
import { motion } from 'framer-motion';
import { useToast } from '@/hooks/use-toast';
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface ItemCardProps {
  item: Item;
  isSelected: boolean;
  onClick: () => void;
}

export function ItemCard({ item, isSelected, onClick }: ItemCardProps) {
  const { toast } = useToast();
  const [isAttending, setIsAttending] = useState(false);
  const [isNavOpen, setIsNavOpen] = useState(false);

  const handleShare = (e: React.MouseEvent) => {
    e.stopPropagation();
    toast({
      title: "Shared!",
      description: `You shared ${item.title} with your friends.`,
    });
  };

  const handleAttend = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsAttending(!isAttending);
    if (!isAttending) {
      toast({
        title: "You're going!",
        description: `Added ${item.title} to your schedule.`,
      });
      setIsNavOpen(true);
    }
  };

  const openMaps = (mode: 'walking' | 'driving') => {
    const url = `https://www.google.com/maps/dir/?api=1&destination=${item.location.lat},${item.location.lng}&travelmode=${mode}`;
    window.open(url, '_blank');
  };

  return (
    <>
      <motion.div
        layoutId={`card-${item.id}`}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        whileHover={{ y: -5 }}
        transition={{ duration: 0.3 }}
      >
        <Card 
          className={`
            overflow-hidden cursor-pointer transition-all duration-300
            ${isSelected ? 'ring-2 ring-primary border-primary bg-accent/5' : 'hover:border-primary/50 border-transparent bg-card/50'}
            backdrop-blur-sm
          `}
          onClick={onClick}
        >
          <div className="relative aspect-video overflow-hidden">
            <img 
              src={item.image} 
              alt={item.title} 
              className="object-cover w-full h-full transition-transform duration-500 hover:scale-110"
            />
            <div className="absolute top-2 right-2 flex gap-2">
              {isAttending && (
                <Badge className="bg-green-500 hover:bg-green-600 text-white border-0 animate-in zoom-in">
                  <Check className="w-3 h-3 mr-1" /> Going
                </Badge>
              )}
              <Badge variant={isSelected ? "default" : "secondary"} className="backdrop-blur-md bg-black/50 text-white border-0">
                {item.category}
              </Badge>
            </div>
          </div>
          
          <CardHeader className="p-4 pb-2">
            <div className="flex justify-between items-start">
              <h3 className="font-display font-bold text-lg leading-tight">{item.title}</h3>
              {item.type === 'business' && (
                <div className="flex items-center text-yellow-400 text-xs font-bold gap-1">
                  <Star className="w-3 h-3 fill-current" />
                  {item.rating}
                </div>
              )}
            </div>
            <div className="flex items-center text-muted-foreground text-xs gap-1">
              <MapPin className="w-3 h-3" />
              {item.location.address}
            </div>
          </CardHeader>
          
          <CardContent className="p-4 pt-2">
            <p className="text-sm text-muted-foreground line-clamp-2">{item.description}</p>
          </CardContent>
          
          <CardFooter className="p-4 pt-0 flex justify-between items-center">
            <div className="flex gap-2">
              {item.type === 'event' ? (
                <div className="flex items-center text-primary text-xs font-medium gap-1">
                  <Calendar className="w-3 h-3" />
                  {item.date}
                </div>
              ) : (
                <div className="text-xs text-muted-foreground">Open Now</div>
              )}
            </div>
            
            <div className="flex items-center gap-1">
              <Button 
                size="sm" 
                variant={isAttending ? "default" : "outline"} 
                className={`h-8 text-xs ${isAttending ? 'bg-green-600 hover:bg-green-700' : ''}`}
                onClick={handleAttend}
              >
                {isAttending ? 'Going' : 'Attend'}
              </Button>
              <Button size="icon" variant="ghost" className="h-8 w-8 rounded-full hover:bg-primary/20 hover:text-primary" onClick={handleShare}>
                <Share2 className="w-4 h-4" />
              </Button>
            </div>
          </CardFooter>
        </Card>
      </motion.div>

      <Drawer open={isNavOpen} onOpenChange={setIsNavOpen}>
        <DrawerContent>
          <div className="mx-auto w-full max-w-sm">
            <DrawerHeader>
              <DrawerTitle>Get Directions</DrawerTitle>
              <DrawerDescription>Choose your travel mode to {item.title}</DrawerDescription>
            </DrawerHeader>
            
            <div className="p-4">
              <div className="rounded-xl overflow-hidden h-32 mb-6 relative">
                 <img src={item.image} className="w-full h-full object-cover opacity-50" />
                 <div className="absolute inset-0 flex items-center justify-center bg-black/40">
                    <div className="text-center">
                      <p className="text-white font-bold text-lg">{item.title}</p>
                      <p className="text-white/80 text-sm">{item.location.address}</p>
                    </div>
                 </div>
              </div>

              <Tabs defaultValue="walk" className="w-full">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="walk">
                    <Footprints className="w-4 h-4 mr-2" /> Walking
                  </TabsTrigger>
                  <TabsTrigger value="drive">
                    <Car className="w-4 h-4 mr-2" /> Driving
                  </TabsTrigger>
                </TabsList>
                <TabsContent value="walk" className="space-y-4 pt-4">
                  <div className="flex items-center justify-between p-4 border rounded-lg bg-card">
                    <div className="space-y-1">
                      <p className="text-sm font-medium leading-none">Estimated Time</p>
                      <p className="text-2xl font-bold">12 min</p>
                    </div>
                    <div className="space-y-1 text-right">
                      <p className="text-sm font-medium leading-none">Distance</p>
                      <p className="text-sm text-muted-foreground">0.8 km</p>
                    </div>
                  </div>
                  <Button className="w-full h-12 text-lg" onClick={() => openMaps('walking')}>
                    <Navigation className="w-5 h-5 mr-2" /> Start Walking
                  </Button>
                </TabsContent>
                <TabsContent value="drive" className="space-y-4 pt-4">
                  <div className="flex items-center justify-between p-4 border rounded-lg bg-card">
                    <div className="space-y-1">
                      <p className="text-sm font-medium leading-none">Estimated Time</p>
                      <p className="text-2xl font-bold">3 min</p>
                    </div>
                    <div className="space-y-1 text-right">
                      <p className="text-sm font-medium leading-none">Distance</p>
                      <p className="text-sm text-muted-foreground">1.2 km</p>
                    </div>
                  </div>
                  <Button className="w-full h-12 text-lg" onClick={() => openMaps('driving')}>
                    <Navigation className="w-5 h-5 mr-2" /> Start Driving
                  </Button>
                </TabsContent>
              </Tabs>
            </div>
            <DrawerFooter>
              <DrawerClose asChild>
                <Button variant="outline">Cancel</Button>
              </DrawerClose>
            </DrawerFooter>
          </div>
        </DrawerContent>
      </Drawer>
    </>
  );
}
