import React from 'react';
import { Coffee, Wifi, Car, Clock, CreditCard, Smartphone, MapPin } from 'lucide-react';
import { MenuItem, Review, ServiceFeature } from './types';

export const BUSINESS_DETAILS = {
  name: "Connect Coffee Roasters Juba",
  address: "Kololo, Airport Road, Goshen House Building, Ground Floor",
  city: "Juba, South Sudan",
  plusCode: "VH3M+J7",
  phone: "+211 920 389 999",
  email: "info@connectcoffeejuba.com",
  hours: "Daily: 7:00 AM - 7:00 PM",
  rating: 4.6,
  mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3976.6268846747!2d31.599!3d4.85!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zVHwzTSZKNw!5e0!3m2!1sen!2s!4v1600000000000!5m2!1sen!2s" // Placeholder structure for embed
};

export const MENU_ITEMS: MenuItem[] = [
  {
    id: '1',
    name: 'Signature Espresso',
    description: 'Rich, full-bodied shot with notes of dark chocolate and caramel.',
    price: 'SSP 1,500',
    category: 'coffee',
    isPopular: true,
    image: 'https://picsum.photos/400/400?random=1'
  },
  {
    id: '2',
    name: 'Pour-Over V60',
    description: 'Hand-brewed delicate filter coffee highlighting floral aromas.',
    price: 'SSP 2,000',
    category: 'coffee',
    isPopular: true,
    image: 'https://picsum.photos/400/400?random=2'
  },
  {
    id: '3',
    name: 'Cappuccino',
    description: 'Equal parts espresso, steamed milk, and velvety foam.',
    price: 'SSP 2,200',
    category: 'coffee',
    image: 'https://picsum.photos/400/400?random=3'
  },
  {
    id: '4',
    name: 'Iced Vanilla Latte',
    description: 'Smooth espresso over ice with milk and premium vanilla syrup.',
    price: 'SSP 2,500',
    category: 'coffee',
    image: 'https://picsum.photos/400/400?random=4'
  },
  {
    id: '5',
    name: 'Hibiscus Iced Tea',
    description: 'Refreshing herbal tea served cold with a hint of lemon.',
    price: 'SSP 1,800',
    category: 'tea',
    image: 'https://picsum.photos/400/400?random=5'
  },
  {
    id: '6',
    name: 'Almond Croissant',
    description: 'Flaky pastry filled with sweet almond paste.',
    price: 'SSP 1,200',
    category: 'bakery',
    isPopular: true,
    image: 'https://picsum.photos/400/400?random=6'
  }
];

export const REVIEWS: Review[] = [
  {
    id: '1',
    author: 'Sarah M.',
    rating: 5,
    text: 'Best coffee in Juba! The atmosphere is perfect for working or meeting friends. The staff is incredibly professional.',
    date: '2 weeks ago'
  },
  {
    id: '2',
    author: 'James D.',
    rating: 5,
    text: 'A hidden gem in Goshen House. The roast quality is top-tier and the internet is fast. Love the Pour-Over!',
    date: '1 month ago'
  },
  {
    id: '3',
    author: 'Grace L.',
    rating: 4,
    text: 'Lovely place with great parking. The service is quick and the coffee is consistently good.',
    date: '3 weeks ago'
  }
];

export const SERVICES: ServiceFeature[] = [
  {
    icon: <Coffee className="w-6 h-6" />,
    title: 'Dine-in & Takeout',
    description: 'Relax in our cozy lounge or grab your brew to go.'
  },
  {
    icon: <Wifi className="w-6 h-6" />,
    title: 'Free Wi-Fi',
    description: 'High-speed internet perfect for remote work.'
  },
  {
    icon: <Car className="w-6 h-6" />,
    title: 'Free Parking',
    description: 'Ample parking space for a hassle-free visit.'
  },
  {
    icon: <Smartphone className="w-6 h-6" />,
    title: 'Mobile Payment',
    description: 'Accepts NFC, Mobile Money, and Cards.'
  }
];