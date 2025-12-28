
import type { SiteData } from './types';

export const initialSiteData: SiteData = {
  theme: {
    colors: {
      primary: '#0D47A1',
      secondary: '#FFC107',
      accent: '#1E88E5',
      text: '#212121',
      background: '#FFFFFF',
    },
  },
  pages: {
    home: {
      title: 'Explore the World with WorldClass',
      subtitle: 'Your adventure of a lifetime starts here. Unforgettable journeys to breathtaking destinations.',
      content: 'We curate exclusive travel experiences, from serene beach getaways to thrilling mountain expeditions. Let us handle the details while you make memories.',
      imageUrl: 'https://picsum.photos/1920/1080?random=1',
    },
    about: {
      title: 'About WorldClass Travel',
      subtitle: 'Crafting unforgettable journeys since 2005.',
      content: 'WorldClass was founded on a simple principle: travel should be transformative. We believe in creating personal, meaningful, and sustainable travel experiences. Our team of expert travel designers works tirelessly to craft unique itineraries that go beyond the typical tourist trails. We partner with local guides and businesses to ensure your journey is authentic and has a positive impact on the communities you visit. From luxury escapes to rugged adventures, our commitment to quality and service is unwavering.',
      imageUrl: 'https://picsum.photos/1200/800?random=2',
    },
  },
  destinations: [
    { id: 'paris', name: 'Paris, France', description: 'The city of lights, love, and art. Explore iconic landmarks and charming streets.', imageUrl: 'https://picsum.photos/800/600?random=3', country: 'France' },
    { id: 'kyoto', name: 'Kyoto, Japan', description: 'Experience ancient temples, serene gardens, and traditional Japanese culture.', imageUrl: 'https://picsum.photos/800/600?random=4', country: 'Japan' },
    { id: 'santorini', name: 'Santorini, Greece', description: 'Whitewashed villages clinging to cliffs, with stunning Aegean Sea views.', imageUrl: 'https://picsum.photos/800/600?random=5', country: 'Greece' },
    { id: 'machu-picchu', name: 'Machu Picchu, Peru', description: 'Discover the lost city of the Incas, high in the Andes mountains.', imageUrl: 'https://picsum.photos/800/600?random=6', country: 'Peru' },
    { id: 'serengeti', name: 'Serengeti, Tanzania', description: 'Witness the Great Migration and an unparalleled African safari experience.', imageUrl: 'https://picsum.photos/800/600?random=7', country: 'Tanzania' },
    { id: 'new-york', name: 'New York, USA', description: 'The city that never sleeps, a global hub of culture, finance, and entertainment.', imageUrl: 'https://picsum.photos/800/600?random=8', country: 'USA' },
  ],
  services: [
    { id: 'flight-booking', name: 'Flight Booking', description: 'Seamless flight reservations to any destination in the world with the best airlines.', icon: 'Plane' },
    { id: 'hotel-reservations', name: 'Hotel Reservations', description: 'Handpicked selection of hotels, from boutique inns to luxury resorts.', icon: 'Hotel' },
    { id: 'custom-tours', name: 'Custom Tour Packages', description: 'Tailor-made itineraries designed to match your interests and travel style.', icon: 'Map' },
    { id: 'travel-insurance', name: 'Travel Insurance', description: 'Comprehensive coverage for peace of mind on your journey.', icon: 'Shield' },
  ],
  blogPosts: [
    {
      id: '1',
      title: 'Top 10 Things to Do in Paris',
      author: 'Jane Doe',
      date: '2023-10-26',
      imageUrl: 'https://picsum.photos/1200/800?random=9',
      content: 'Paris is a city that needs no introduction... (full blog content here)',
      category: 'Europe',
      tags: ['Paris', 'France', 'Travel Guide'],
    },
    {
      id: '2',
      title: 'A Culinary Journey Through Tokyo',
      author: 'John Smith',
      date: '2023-10-22',
      imageUrl: 'https://picsum.photos/1200/800?random=10',
      content: 'Japanese cuisine is renowned worldwide... (full blog content here)',
      category: 'Asia',
      tags: ['Tokyo', 'Japan', 'Food'],
    },
    {
      id: '3',
      title: 'Packing Essentials for a Safari Adventure',
      author: 'Emily White',
      date: '2023-10-18',
      imageUrl: 'https://picsum.photos/1200/800?random=11',
      content: 'Going on a safari is a trip of a lifetime... (full blog content here)',
      category: 'Africa',
      tags: ['Safari', 'Packing', 'Travel Tips'],
    },
  ],
};
