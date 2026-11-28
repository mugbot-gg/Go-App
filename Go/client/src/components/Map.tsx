import { MapContainer, TileLayer, Marker, Popup, useMap, Circle } from 'react-leaflet';
import { Icon, divIcon } from 'leaflet';
import { useEffect, useState } from 'react';
import { Item } from '@/data/mockData';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { MapPin, Navigation, Car, Footprints } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
} from "@/components/ui/drawer";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

// Fix for default Leaflet markers in React
// We'll use custom divIcons instead for a better look
const createCustomIcon = (category: string) => {
  let colorClass = 'bg-primary';
  if (category === 'Food') colorClass = 'bg-orange-500';
  if (category === 'Art') colorClass = 'bg-purple-500';
  if (category === 'Nightlife') colorClass = 'bg-pink-500';
  if (category === 'Social') colorClass = 'bg-green-500';

  return divIcon({
    className: 'custom-icon',
    html: `<div class="w-4 h-4 rounded-full ${colorClass} border-2 border-white shadow-lg shadow-${colorClass}/50 ring-2 ring-black/20"></div>`,
    iconSize: [16, 16],
    iconAnchor: [8, 8],
    popupAnchor: [0, -10]
  });
};

interface MapProps {
  items: Item[];
  selectedId: string | null;
  onSelect: (id: string) => void;
  userLocation: { lat: number, lng: number };
  radius: number; // in kilometers
}

// Component to handle map movement
function MapUpdater({ center, zoom }: { center: [number, number], zoom: number }) {
  const map = useMap();
  useEffect(() => {
    map.flyTo(center, zoom, { duration: 1.5 });
  }, [center, zoom, map]);
  return null;
}

export function MapComponent({ items, selectedId, onSelect, userLocation, radius }: MapProps) {
  const { toast } = useToast();
  const [navigatingItem, setNavigatingItem] = useState<Item | null>(null);
  const [isNavOpen, setIsNavOpen] = useState(false);

  const selectedItem = items.find(i => i.id === selectedId);
  const center: [number, number] = selectedItem 
    ? [selectedItem.location.lat, selectedItem.location.lng] 
    : [userLocation.lat, userLocation.lng];
  const zoom = selectedItem ? 15 : 13;

  const handleAttend = (item: Item) => {
    toast({
      title: "You're going!",
      description: `Added ${item.title} to your schedule.`,
    });
    setNavigatingItem(item);
    setIsNavOpen(true);
  };

  const openMaps = (mode: 'walking' | 'driving') => {
    if (!navigatingItem) return;
    const url = `https://www.google.com/maps/dir/?api=1&destination=${navigatingItem.location.lat},${navigatingItem.location.lng}&travelmode=${mode}`;
    window.open(url, '_blank');
  };

  return (
    <div className="h-full w-full rounded-3xl overflow-hidden border border-border shadow-2xl relative z-0">
      <MapContainer 
        center={center} 
        zoom={zoom} 
        style={{ height: '100%', width: '100%' }}
        zoomControl={false}
        className="z-0"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        />
        <MapUpdater center={center} zoom={zoom} />
        
        {/* User Location Marker */}
        <Marker 
          position={[userLocation.lat, userLocation.lng]}
          icon={divIcon({
            className: 'user-icon',
            html: `<div class="w-4 h-4 rounded-full bg-blue-500 border-2 border-white shadow-lg shadow-blue-500/50 animate-pulse"></div>`,
            iconSize: [16, 16],
            iconAnchor: [8, 8],
          })}
        >
          <Popup className="glass-popup">
            <div className="p-1">
              <h3 className="font-bold text-sm">You are here</h3>
            </div>
          </Popup>
        </Marker>

        {/* Radius Circle */}
        <Circle 
          center={[userLocation.lat, userLocation.lng]}
          radius={radius * 1000} // Convert km to meters
          pathOptions={{ color: 'var(--primary)', fillColor: 'var(--primary)', fillOpacity: 0.1, weight: 1, dashArray: '5, 10' }}
        />
        
        {items.map(item => (
          <Marker 
            key={item.id} 
            position={[item.location.lat, item.location.lng]}
            icon={createCustomIcon(item.category)}
            eventHandlers={{
              click: () => onSelect(item.id)
            }}
          >
            <Popup className="glass-popup" maxWidth={280}>
              <div className="p-0 overflow-hidden rounded-md min-w-[200px]">
                <div className="h-32 w-full relative">
                  <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                  <div className="absolute top-2 right-2">
                     <Badge variant="secondary" className="text-[10px] h-5 px-1.5 backdrop-blur-md bg-black/50 text-white border-0">
                      {item.category}
                    </Badge>
                  </div>
                </div>
                <div className="p-3 bg-card/95 backdrop-blur-sm">
                  <h3 className="font-bold text-base mb-1">{item.title}</h3>
                  <p className="text-xs text-muted-foreground line-clamp-3 mb-2 leading-relaxed">{item.description}</p>
                  <Button 
                    size="sm" 
                    className="w-full h-8 text-xs bg-primary text-primary-foreground hover:bg-primary/90" 
                    onClick={() => handleAttend(item)}
                  >
                    Attend
                  </Button>
                </div>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
      
      {/* Decorative Gradient Overlay */}
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-background/80 via-transparent to-transparent z-[400]" />

      {/* Navigation Drawer */}
      <Drawer open={isNavOpen} onOpenChange={setIsNavOpen}>
        <DrawerContent>
          {navigatingItem && (
            <div className="mx-auto w-full max-w-sm">
              <DrawerHeader>
                <DrawerTitle>Get Directions</DrawerTitle>
                <DrawerDescription>Choose your travel mode to {navigatingItem.title}</DrawerDescription>
              </DrawerHeader>
              
              <div className="p-4">
                <div className="rounded-xl overflow-hidden h-32 mb-6 relative">
                   <img src={navigatingItem.image} className="w-full h-full object-cover opacity-50" />
                   <div className="absolute inset-0 flex items-center justify-center bg-black/40">
                      <div className="text-center">
                        <p className="text-white font-bold text-lg">{navigatingItem.title}</p>
                        <p className="text-white/80 text-sm">{navigatingItem.location.address}</p>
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
          )}
        </DrawerContent>
      </Drawer>
    </div>
  );
}
