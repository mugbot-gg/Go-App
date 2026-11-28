import jazzImage from '@assets/generated_images/jazz_club_interior_with_moody_lighting.png';
import foodImage from '@assets/generated_images/street_food_festival_at_night.png';
import artImage from '@assets/generated_images/modern_art_gallery_interior.png';
import barImage from '@assets/generated_images/rooftop_bar_with_city_skyline_view.png';
import housePartyImage from '@assets/generated_images/house_party_with_red_cups_and_friends.png';
import bonfireImage from '@assets/generated_images/beach_bonfire_party_at_twilight.png';
import rooftopPartyImage from '@assets/generated_images/rooftop_casual_gathering.png';
import avatarWoman from '@assets/generated_images/user_avatar_young_woman.png';
import avatarMan from '@assets/generated_images/user_avatar_young_man.png';

export type Category = 'Music' | 'Food' | 'Art' | 'Nightlife' | 'Social';

export interface Location {
  lat: number;
  lng: number;
  address: string;
}

export interface Item {
  id: string;
  type: 'event' | 'business';
  title: string;
  description: string;
  category: Category;
  image: string;
  location: Location;
  date?: string; // For events
  rating?: number; // For businesses
}

export interface User {
  id: string;
  name: string;
  handle: string;
  avatar: string;
  bio: string;
  isFollowing: boolean;
  sharedEvents: string[]; // IDs of events they shared
}

export const ITEMS: Item[] = [
  {
    id: '1',
    type: 'event',
    title: 'Neon Jazz Nights',
    description: 'Experience the smooth sounds of saxophone under the city lights. A night of improvisation and soul.',
    category: 'Music',
    image: jazzImage,
    location: { lat: 40.7128, lng: -74.0060, address: '128 Blue Note Ave' },
    date: 'Tonight, 8:00 PM'
  },
  {
    id: '2',
    type: 'event',
    title: 'Street Bites Festival',
    description: 'The best local food trucks gathering in one place. Tacos, burgers, and fusion cuisine.',
    category: 'Food',
    image: foodImage,
    location: { lat: 40.7148, lng: -74.0080, address: 'Downtown Plaza' },
    date: 'Sat, 12:00 PM'
  },
  {
    id: '3',
    type: 'business',
    title: 'Lumina Gallery',
    description: 'Contemporary art space featuring local digital artists and immersive installations.',
    category: 'Art',
    image: artImage,
    location: { lat: 40.7118, lng: -74.0040, address: '45 Arts District Blvd' },
    rating: 4.8
  },
  {
    id: '4',
    type: 'business',
    title: 'Skyline Lounge',
    description: 'Premium rooftop bar with panoramic views of the city. Signature cocktails and chill vibes.',
    category: 'Nightlife',
    image: barImage,
    location: { lat: 40.7138, lng: -74.0020, address: '99 Highrise St, Floor 42' },
    rating: 4.9
  },
  {
    id: '5',
    type: 'event',
    title: 'Underground Beats',
    description: 'Electronic music showcase featuring upcoming DJs from the underground scene.',
    category: 'Music',
    image: jazzImage,
    location: { lat: 40.7158, lng: -74.0090, address: 'The Basement' },
    date: 'Fri, 10:00 PM'
  },
  {
    id: '6',
    type: 'business',
    title: 'Urban Grind Cafe',
    description: 'Late night coffee spot for the sleepless city wanderers.',
    category: 'Food',
    image: barImage,
    location: { lat: 40.7108, lng: -74.0050, address: 'Corner of 5th & Main' },
    rating: 4.5
  },
  {
    id: '7',
    type: 'event',
    title: 'House Party on 5th',
    description: 'Casual get-together, bring your own drinks. Good vibes only. Message for entry code.',
    category: 'Social',
    image: housePartyImage,
    location: { lat: 40.7168, lng: -74.0030, address: '5th Ave Lofts' },
    date: 'Sat, 9:00 PM'
  },
  {
    id: '8',
    type: 'event',
    title: 'Sunset Bonfire',
    description: 'Beach bonfire with acoustic music and marshmallows. Everyone welcome!',
    category: 'Social',
    image: bonfireImage,
    location: { lat: 40.7050, lng: -74.0150, address: 'South Beach Point' },
    date: 'Sun, 6:00 PM'
  },
  {
    id: '9',
    type: 'event',
    title: 'Rooftop Chill',
    description: 'Pizza, beer, and city views. Relaxed evening with new friends.',
    category: 'Social',
    image: rooftopPartyImage,
    location: { lat: 40.7180, lng: -74.0070, address: 'The Heights Roof' },
    date: 'Fri, 7:00 PM'
  }
];

export const USERS: User[] = [
  {
    id: 'u1',
    name: 'Sarah Chen',
    handle: '@sarahc',
    avatar: avatarWoman,
    bio: 'Art lover & night owl. Always looking for the next cool gallery opening.',
    isFollowing: true,
    sharedEvents: ['3', '1']
  },
  {
    id: 'u2',
    name: 'Marcus Cole',
    handle: '@mcole_beats',
    avatar: avatarMan,
    bio: 'Music producer. I know where the best sound systems are.',
    isFollowing: false,
    sharedEvents: ['5', '7']
  },
  {
    id: 'u3',
    name: 'Elena Rodriguez',
    handle: '@elenar',
    avatar: avatarWoman, // Reusing for demo
    bio: 'Foodie and urban explorer. Let\'s find the best tacos!',
    isFollowing: true,
    sharedEvents: ['2', '9']
  }
];
