import { useState } from 'react';
import { ITEMS, Category } from '@/data/mockData';
import { MapComponent } from '@/components/Map';
import { ItemCard } from '@/components/ItemCard';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Slider } from '@/components/ui/slider';
import { Label } from '@/components/ui/label';
import { Search, Map as MapIcon, List, Filter, Flame, Users, Locate } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'wouter';

import logo from '@assets/generated_images/minimalist_geometric_logo_for_go_app.png';

// Mock User Location (NYC)
const USER_LOCATION = { lat: 40.7128, lng: -74.0060 };

function calculateDistance(lat1: number, lng1: number, lat2: number, lng2: number) {
  const R = 6371; // Radius of the earth in km
  const dLat = deg2rad(lat2 - lat1);
  const dLng = deg2rad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(deg2rad(lat1)) * Math.cos(deg2rad(lat2)) *
    Math.sin(dLng / 2) * Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const d = R * c; // Distance in km
  return d;
}

function deg2rad(deg: number) {
  return deg * (Math.PI / 180);
}

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState<Category | 'All'>('All');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileView, setMobileView] = useState<'map' | 'list'>('list');
  const [radius, setRadius] = useState([5]); // Default 5km radius

  const filteredItems = ITEMS.filter(item => {
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          item.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    // Distance Filter
    const distance = calculateDistance(
      USER_LOCATION.lat, USER_LOCATION.lng,
      item.location.lat, item.location.lng
    );
    const matchesRadius = distance <= radius[0];

    return matchesCategory && matchesSearch && matchesRadius;
  });

  const categories: (Category | 'All')[] = ['All', 'Music', 'Food', 'Art', 'Nightlife', 'Social'];

  return (
    <div className="h-screen w-full bg-background text-foreground overflow-hidden flex flex-col md:flex-row">
      
      {/* Sidebar / List View */}
      <div className={`
        flex-col w-full md:w-[450px] z-10 border-r border-border bg-background/95 backdrop-blur-xl h-full absolute md:relative transition-transform duration-300
        ${mobileView === 'list' ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
      `}>
        {/* Header */}
        <div className="p-6 pb-4 border-b border-border space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <img src={logo} alt="Go Logo" className="w-8 h-8 object-contain" />
              <h1 className="text-2xl font-display font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Go
              </h1>
            </div>
            <Button variant="outline" size="icon" className="md:hidden" onClick={() => setMobileView('map')}>
              <MapIcon className="w-4 h-4" />
            </Button>
          </div>
          
          <div className="flex gap-2">
            <Link href="/swipe" className="flex-1">
              <Button className="w-full bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white border-0 shadow-lg shadow-pink-500/20">
                <Flame className="w-4 h-4 mr-2" />
                Vibe Check
              </Button>
            </Link>
            <Link href="/social" className="flex-1">
              <Button variant="outline" className="w-full border-primary/50 text-primary hover:bg-primary/10">
                <Users className="w-4 h-4 mr-2" />
                Connect
              </Button>
            </Link>
          </div>

          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input 
              placeholder="Discover events, places..." 
              className="pl-9 bg-secondary/50 border-transparent focus:border-primary transition-all"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          {/* Radius Selector */}
          <div className="space-y-3 pt-2">
            <div className="flex justify-between items-center text-sm">
              <Label className="flex items-center gap-2 text-muted-foreground">
                <Locate className="w-4 h-4" /> Distance Radius
              </Label>
              <span className="font-bold text-primary">{radius[0]} km</span>
            </div>
            <Slider 
              defaultValue={[5]} 
              max={20} 
              step={1} 
              value={radius}
              onValueChange={setRadius}
              className="py-2"
            />
          </div>

          <ScrollArea className="w-full whitespace-nowrap pb-2">
            <div className="flex gap-2">
              {categories.map(cat => (
                <Button
                  key={cat}
                  variant={selectedCategory === cat ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setSelectedCategory(cat)}
                  className={`rounded-full transition-all ${selectedCategory === cat ? 'shadow-lg shadow-primary/25' : 'opacity-70 hover:opacity-100'}`}
                >
                  {cat}
                </Button>
              ))}
            </div>
          </ScrollArea>
        </div>

        {/* List Content */}
        <ScrollArea className="flex-1 h-[calc(100vh-280px)] p-4">
          <div className="space-y-4 pb-20 md:pb-0">
            <AnimatePresence>
              {filteredItems.map(item => (
                <ItemCard 
                  key={item.id} 
                  item={item} 
                  isSelected={selectedId === item.id}
                  onClick={() => {
                    setSelectedId(item.id);
                    setMobileView('map'); // Switch to map on mobile selection
                  }}
                />
              ))}
            </AnimatePresence>
            {filteredItems.length === 0 && (
              <div className="text-center py-10 text-muted-foreground">
                <p>No events found within {radius[0]}km.</p>
                <Button variant="link" onClick={() => setRadius([20])}>Increase radius</Button>
              </div>
            )}
          </div>
        </ScrollArea>
      </div>

      {/* Main Map Area */}
      <div className="flex-1 relative h-full bg-black">
        <MapComponent 
          items={filteredItems} 
          selectedId={selectedId} 
          onSelect={setSelectedId} 
          userLocation={USER_LOCATION}
          radius={radius[0]}
        />
        
        {/* Mobile FAB to toggle List */}
        <div className="absolute bottom-6 right-6 md:hidden z-[1000]">
          <Button 
            size="lg" 
            className="rounded-full shadow-2xl shadow-primary/40 h-14 w-14"
            onClick={() => setMobileView(mobileView === 'map' ? 'list' : 'map')}
          >
            {mobileView === 'map' ? <List className="w-6 h-6" /> : <MapIcon className="w-6 h-6" />}
          </Button>
        </div>

        {/* Floating Details Overlay (Desktop) */}
        {selectedId && (
          <div className="absolute bottom-8 left-8 right-8 md:right-auto md:w-[400px] z-[500] pointer-events-none hidden md:block">
            {/* Could add a mini detail view here if needed, but the list highlights selection already */}
          </div>
        )}
      </div>
    </div>
  );
}
