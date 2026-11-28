import { useState, useEffect } from 'react';
import { useLocation } from 'wouter';
import { USERS, ITEMS, Item } from '@/data/mockData';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from '@/components/ui/dialog';
import { ArrowLeft, UserPlus, Check, Share2, MessageCircle, Plus, MapPin } from 'lucide-react';
import { MapContainer, TileLayer, Marker, useMapEvents } from 'react-leaflet';
import { divIcon } from 'leaflet';
import logo from '@assets/generated_images/minimalist_geometric_logo_for_go_app.png';
import housePartyImage from '@assets/generated_images/house_party_with_red_cups_and_friends.png'; // Default image for new events

// Location Picker Component
function LocationPicker({ onLocationSelect }: { onLocationSelect: (lat: number, lng: number) => void }) {
  const [position, setPosition] = useState<{ lat: number; lng: number } | null>(null);

  const MapEvents = () => {
    useMapEvents({
      click(e) {
        setPosition(e.latlng);
        onLocationSelect(e.latlng.lat, e.latlng.lng);
      },
    });
    return null;
  };

  const customIcon = divIcon({
    className: 'custom-icon',
    html: `<div class="w-4 h-4 rounded-full bg-primary border-2 border-white shadow-lg shadow-primary/50 ring-2 ring-black/20"></div>`,
    iconSize: [16, 16],
    iconAnchor: [8, 8],
  });

  return (
    <div className="h-[200px] w-full rounded-md overflow-hidden border border-input relative z-0">
      <MapContainer
        center={[40.7128, -74.0060]}
        zoom={13}
        style={{ height: '100%', width: '100%' }}
        zoomControl={false}
      >
        <TileLayer url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png" />
        <MapEvents />
        {position && <Marker position={position} icon={customIcon} />}
      </MapContainer>
      <div className="absolute bottom-2 right-2 bg-black/50 text-white text-[10px] px-2 py-1 rounded backdrop-blur-sm pointer-events-none z-[400]">
        Tap to set location
      </div>
    </div>
  );
}

export default function Social() {
  const [, setLocation] = useLocation();
  const [following, setFollowing] = useState<string[]>(USERS.filter(u => u.isFollowing).map(u => u.id));
  const [feedItems, setFeedItems] = useState<Item[]>([]);
  
  // Form State
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [newEvent, setNewEvent] = useState({
    title: '',
    description: '',
    lat: 0,
    lng: 0,
    locationName: ''
  });

  const toggleFollow = (id: string) => {
    if (following.includes(id)) {
      setFollowing(following.filter(fid => fid !== id));
    } else {
      setFollowing([...following, id]);
    }
  };

  const handleCreateEvent = () => {
    if (!newEvent.title || !newEvent.description || !newEvent.lat) return;

    const createdEvent: Item = {
      id: `new-${Date.now()}`,
      type: 'event',
      title: newEvent.title,
      description: newEvent.description,
      category: 'Social',
      image: housePartyImage,
      location: {
        lat: newEvent.lat,
        lng: newEvent.lng,
        address: newEvent.locationName || 'Pinned Location'
      },
      date: 'Just now'
    };

    // Add to local feed state (simulating adding to DB)
    setFeedItems([createdEvent, ...feedItems]);
    setIsDialogOpen(false);
    
    // Reset form
    setNewEvent({
      title: '',
      description: '',
      lat: 0,
      lng: 0,
      locationName: ''
    });
  };

  return (
    <div className="min-h-screen w-full bg-background flex flex-col">
      {/* Header */}
      <div className="p-6 pb-4 border-b border-border flex justify-between items-center bg-background/95 backdrop-blur-xl sticky top-0 z-50">
        <Button variant="ghost" size="icon" onClick={() => setLocation('/')}>
          <ArrowLeft className="w-6 h-6" />
        </Button>
        <div className="flex items-center gap-2">
          <img src={logo} alt="Go Logo" className="w-6 h-6 object-contain" />
          <h1 className="text-xl font-display font-bold">Connect</h1>
        </div>
        <div className="w-10" />
      </div>

      <div className="flex-1 p-4 md:p-6 max-w-4xl mx-auto w-full">
        <Tabs defaultValue="feed" className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-8">
            <TabsTrigger value="feed">Activity Feed</TabsTrigger>
            <TabsTrigger value="discover">Find People</TabsTrigger>
          </TabsList>

          <TabsContent value="feed" className="space-y-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-display font-bold">What's happening</h2>
              
              <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                <DialogTrigger asChild>
                  <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
                    <Plus className="w-4 h-4 mr-2" />
                    Create Event
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[425px]">
                  <DialogHeader>
                    <DialogTitle>Host an Event</DialogTitle>
                  </DialogHeader>
                  <div className="grid gap-4 py-4">
                    <div className="space-y-2">
                      <Label htmlFor="title">Event Title</Label>
                      <Input 
                        id="title" 
                        placeholder="e.g., Rooftop Chill" 
                        value={newEvent.title}
                        onChange={(e) => setNewEvent({...newEvent, title: e.target.value})}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="desc">Description</Label>
                      <Textarea 
                        id="desc" 
                        placeholder="What's the vibe?" 
                        value={newEvent.description}
                        onChange={(e) => setNewEvent({...newEvent, description: e.target.value})}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Location</Label>
                      <Input 
                        placeholder="Location Name (e.g., Central Park)" 
                        className="mb-2"
                        value={newEvent.locationName}
                        onChange={(e) => setNewEvent({...newEvent, locationName: e.target.value})}
                      />
                      <LocationPicker 
                        onLocationSelect={(lat, lng) => setNewEvent({...newEvent, lat, lng})} 
                      />
                    </div>
                  </div>
                  <DialogFooter>
                    <Button onClick={handleCreateEvent}>Post Event</Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </div>
            
            {/* Newly Created Events */}
            {feedItems.map(event => (
              <Card key={event.id} className="bg-card/50 border-white/5 overflow-hidden animate-in fade-in slide-in-from-top-4">
                <CardHeader className="flex flex-row items-center gap-4 p-4 pb-2">
                  <Avatar>
                    <AvatarImage src="https://github.com/shadcn.png" />
                    <AvatarFallback>ME</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <p className="font-medium text-sm">
                        <span className="font-bold text-primary">You</span> hosted an event
                      </p>
                      <span className="text-xs text-muted-foreground">Just now</span>
                    </div>
                    <p className="text-xs text-muted-foreground">@me</p>
                  </div>
                </CardHeader>
                <CardContent className="p-4 pt-2">
                  <div className="rounded-xl overflow-hidden border border-white/10 bg-black/20">
                    <div className="h-32 w-full relative">
                      <img src={event.image} className="w-full h-full object-cover" />
                      <div className="absolute top-2 right-2">
                        <Badge>{event.category}</Badge>
                      </div>
                    </div>
                    <div className="p-3">
                      <h3 className="font-bold">{event.title}</h3>
                      <p className="text-xs text-muted-foreground truncate">{event.location.address}</p>
                    </div>
                  </div>
                  <div className="flex gap-2 mt-4">
                    <Button size="sm" variant="ghost" className="flex-1 gap-2">
                      <HeartIcon className="w-4 h-4" /> Like
                    </Button>
                    <Button size="sm" variant="ghost" className="flex-1 gap-2">
                      <MessageCircle className="w-4 h-4" /> Comment
                    </Button>
                    <Button size="sm" variant="ghost" className="flex-1 gap-2">
                      <Share2 className="w-4 h-4" /> Share
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}

            {USERS.map(user => (
              user.sharedEvents.map(eventId => {
                const event = ITEMS.find(i => i.id === eventId);
                if (!event) return null;
                
                return (
                  <Card key={`${user.id}-${eventId}`} className="bg-card/50 border-white/5 overflow-hidden">
                    <CardHeader className="flex flex-row items-center gap-4 p-4 pb-2">
                      <Avatar>
                        <AvatarImage src={user.avatar} />
                        <AvatarFallback>{user.name[0]}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <p className="font-medium text-sm">
                            <span className="font-bold text-primary">{user.name}</span> shared an event
                          </p>
                          <span className="text-xs text-muted-foreground">2h ago</span>
                        </div>
                        <p className="text-xs text-muted-foreground">{user.handle}</p>
                      </div>
                    </CardHeader>
                    <CardContent className="p-4 pt-2">
                      <div className="rounded-xl overflow-hidden border border-white/10 bg-black/20">
                        <div className="h-32 w-full relative">
                          <img src={event.image} className="w-full h-full object-cover" />
                          <div className="absolute top-2 right-2">
                            <Badge>{event.category}</Badge>
                          </div>
                        </div>
                        <div className="p-3">
                          <h3 className="font-bold">{event.title}</h3>
                          <p className="text-xs text-muted-foreground truncate">{event.location.address}</p>
                        </div>
                      </div>
                      
                      <div className="flex gap-2 mt-4">
                        <Button size="sm" variant="ghost" className="flex-1 gap-2">
                          <HeartIcon className="w-4 h-4" /> Like
                        </Button>
                        <Button size="sm" variant="ghost" className="flex-1 gap-2">
                          <MessageCircle className="w-4 h-4" /> Comment
                        </Button>
                        <Button size="sm" variant="ghost" className="flex-1 gap-2">
                          <Share2 className="w-4 h-4" /> Share
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                );
              })
            ))}
          </TabsContent>

          <TabsContent value="discover" className="space-y-4">
            <h2 className="text-2xl font-display font-bold mb-4">Suggested People</h2>
            
            <div className="grid gap-4 md:grid-cols-2">
              {USERS.map(user => (
                <Card key={user.id} className="bg-card/50 border-white/5">
                  <CardContent className="p-4 flex items-center gap-4">
                    <Avatar className="h-14 w-14 border-2 border-primary/20">
                      <AvatarImage src={user.avatar} />
                      <AvatarFallback>{user.name[0]}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-bold truncate">{user.name}</h3>
                      <p className="text-xs text-primary mb-1">{user.handle}</p>
                      <p className="text-xs text-muted-foreground line-clamp-2">{user.bio}</p>
                    </div>
                    <Button 
                      size="sm" 
                      variant={following.includes(user.id) ? "secondary" : "default"}
                      onClick={() => toggleFollow(user.id)}
                      className={following.includes(user.id) ? "" : "bg-primary text-primary-foreground"}
                    >
                      {following.includes(user.id) ? <Check className="w-4 h-4" /> : <UserPlus className="w-4 h-4" />}
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

function HeartIcon(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
    </svg>
  );
}
