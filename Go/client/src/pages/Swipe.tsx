import { useState } from 'react';
import { useLocation } from 'wouter';
import { ITEMS, Item } from '@/data/mockData';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { motion, AnimatePresence, useMotionValue, useTransform } from 'framer-motion';
import { X, Heart, MapPin, Calendar, Star, ArrowLeft } from 'lucide-react';

import logo from '@assets/generated_images/minimalist_geometric_logo_for_go_app.png';

export default function Swipe() {
  const [, setLocation] = useLocation();
  const [stack, setStack] = useState<Item[]>(ITEMS);
  const [likedItems, setLikedItems] = useState<Item[]>([]);
  const [dislikedItems, setDislikedItems] = useState<Item[]>([]);

  // We only show the top card
  const activeItem = stack[0];

  const handleVote = (vote: 'like' | 'dislike') => {
    if (!activeItem) return;

    if (vote === 'like') {
      setLikedItems([...likedItems, activeItem]);
    } else {
      setDislikedItems([...dislikedItems, activeItem]);
    }

    // Remove the item from the stack
    setStack(stack.slice(1));
  };

  return (
    <div className="h-screen w-full bg-background flex flex-col items-center justify-center p-4 overflow-hidden relative">
      {/* Background Ambience */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-primary/20 rounded-full blur-[100px]" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-accent/20 rounded-full blur-[100px]" />
      </div>

      {/* Header */}
      <div className="absolute top-0 left-0 right-0 p-6 flex justify-between items-center z-50">
        <Button variant="ghost" size="icon" onClick={() => setLocation('/')}>
          <ArrowLeft className="w-6 h-6" />
        </Button>
        <div className="flex items-center gap-2">
          <img src={logo} alt="Go Logo" className="w-6 h-6 object-contain" />
          <h1 className="text-xl font-display font-bold">Go Discover</h1>
        </div>
        <div className="w-10" /> {/* Spacer */}
      </div>

      {/* Card Stack */}
      <div className="relative w-full max-w-md h-[60vh] flex items-center justify-center">
        <AnimatePresence>
          {activeItem ? (
            <SwipeCard 
              key={activeItem.id} 
              item={activeItem} 
              onVote={handleVote} 
            />
          ) : (
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="text-center space-y-4"
            >
              <h2 className="text-2xl font-bold font-display">That's all for now!</h2>
              <p className="text-muted-foreground">Check back later for more events.</p>
              <Button onClick={() => setLocation('/')} className="bg-primary text-primary-foreground hover:bg-primary/90">
                Back to Map
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Controls */}
      {activeItem && (
        <div className="flex items-center gap-8 mt-8 z-50">
          <Button 
            size="lg" 
            variant="outline"
            className="h-16 w-16 rounded-full border-2 border-destructive/50 text-destructive hover:bg-destructive/10 hover:border-destructive transition-colors"
            onClick={() => handleVote('dislike')}
          >
            <X className="w-8 h-8" />
          </Button>

          <Button 
            size="lg" 
            variant="outline"
            className="h-16 w-16 rounded-full border-2 border-green-500/50 text-green-500 hover:bg-green-500/10 hover:border-green-500 transition-colors"
            onClick={() => handleVote('like')}
          >
            <Heart className="w-8 h-8 fill-current" />
          </Button>
        </div>
      )}
    </div>
  );
}

function SwipeCard({ item, onVote }: { item: Item, onVote: (vote: 'like' | 'dislike') => void }) {
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-200, 200], [-15, 15]);
  const opacity = useTransform(x, [-200, -150, 0, 150, 200], [0, 1, 1, 1, 0]);
  
  // Color indicators
  const likeOpacity = useTransform(x, [20, 150], [0, 1]);
  const dislikeOpacity = useTransform(x, [-20, -150], [0, 1]);

  const handleDragEnd = (_: any, info: any) => {
    if (info.offset.x > 100) {
      onVote('like');
    } else if (info.offset.x < -100) {
      onVote('dislike');
    }
  };

  return (
    <motion.div
      style={{ x, rotate, opacity }}
      drag="x"
      dragConstraints={{ left: 0, right: 0 }}
      onDragEnd={handleDragEnd}
      initial={{ scale: 0.95, y: -20, opacity: 0 }}
      animate={{ scale: 1, y: 0, opacity: 1 }}
      exit={{ x: x.get() < 0 ? -200 : 200, opacity: 0 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="absolute inset-0 w-full h-full cursor-grab active:cursor-grabbing"
    >
      <Card className="h-full w-full overflow-hidden border-0 bg-transparent shadow-2xl relative rounded-3xl">
        {/* Image Background */}
        <div className="absolute inset-0">
          <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-90" />
        </div>

        {/* Swipe Indicators */}
        <motion.div style={{ opacity: likeOpacity }} className="absolute top-8 right-8 z-10 rotate-12">
          <div className="border-4 border-green-500 text-green-500 font-black text-2xl px-4 py-2 rounded-lg uppercase tracking-widest bg-black/20 backdrop-blur-sm">
            Like
          </div>
        </motion.div>

        <motion.div style={{ opacity: dislikeOpacity }} className="absolute top-8 left-8 z-10 -rotate-12">
          <div className="border-4 border-destructive text-destructive font-black text-2xl px-4 py-2 rounded-lg uppercase tracking-widest bg-black/20 backdrop-blur-sm">
            Nope
          </div>
        </motion.div>

        {/* Content */}
        <div className="absolute bottom-0 left-0 right-0 p-6 z-20 space-y-3">
          <Badge className="bg-primary text-primary-foreground hover:bg-primary/90 mb-2">
            {item.category}
          </Badge>
          
          <h2 className="text-3xl font-bold font-display text-white leading-tight shadow-black drop-shadow-md">
            {item.title}
          </h2>
          
          <div className="flex items-center text-white/80 gap-2 text-sm">
            <MapPin className="w-4 h-4" />
            {item.location.address}
          </div>

          <p className="text-white/70 line-clamp-3 text-sm leading-relaxed">
            {item.description}
          </p>

          <div className="pt-2 flex items-center justify-between">
            {item.type === 'event' ? (
              <div className="flex items-center text-accent text-sm font-bold gap-1.5 bg-accent/10 px-3 py-1.5 rounded-full border border-accent/20">
                <Calendar className="w-4 h-4" />
                {item.date}
              </div>
            ) : (
              <div className="flex items-center text-yellow-400 text-sm font-bold gap-1.5 bg-yellow-400/10 px-3 py-1.5 rounded-full border border-yellow-400/20">
                <Star className="w-4 h-4 fill-current" />
                {item.rating} Rating
              </div>
            )}
          </div>
        </div>
      </Card>
    </motion.div>
  );
}
