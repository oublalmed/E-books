export interface Book {
  id: string;
  title: string;
  author: string;
  price: number;
  category: string;
  rating: number;
  reviews: number;
  description: string;
  coverUrl: string;
  isFree: boolean;
  isPremium: boolean;
}

export const sampleBooks: Book[] = [
  {
    id: '1',
    title: 'The Digital Nomad Guide',
    author: 'Sarah Johnson',
    price: 12.99,
    category: 'Business',
    rating: 4.8,
    reviews: 342,
    description: 'Learn how to work remotely and travel the world. Complete guide to becoming a digital nomad.',
    coverUrl: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400',
    isFree: false,
    isPremium: true,
  },
  {
    id: '2',
    title: 'Master Your Money',
    author: 'Michael Chen',
    price: 9.99,
    category: 'Finance',
    rating: 4.9,
    reviews: 567,
    description: 'Personal finance strategies that actually work. Build wealth and achieve financial freedom.',
    coverUrl: 'https://images.unsplash.com/photo-1633158829585-23ba8f7c8caf?w=400',
    isFree: false,
    isPremium: true,
  },
  {
    id: '3',
    title: 'Code Like a Pro',
    author: 'Alex Rivera',
    price: 15.99,
    category: 'Technology',
    rating: 4.7,
    reviews: 891,
    description: 'Advanced programming techniques and best practices for modern developers.',
    coverUrl: 'https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=400',
    isFree: false,
    isPremium: true,
  },
  {
    id: '4',
    title: 'Mindful Living',
    author: 'Emma Watson',
    price: 8.99,
    category: 'Self-Help',
    rating: 4.6,
    reviews: 234,
    description: 'Practical mindfulness techniques for everyday life. Reduce stress and find inner peace.',
    coverUrl: 'https://images.unsplash.com/photo-1506929562872-bb421503ef21?w=400',
    isFree: false,
    isPremium: false,
  },
  {
    id: '5',
    title: 'The Startup Playbook',
    author: 'David Kim',
    price: 19.99,
    category: 'Business',
    rating: 4.9,
    reviews: 678,
    description: 'From idea to IPO. Everything you need to know to build a successful startup.',
    coverUrl: 'https://images.unsplash.com/photo-1519682337058-a94d519337bc?w=400',
    isFree: false,
    isPremium: true,
  },
  {
    id: '6',
    title: 'Beginners Guide to Investing',
    author: 'Rachel Green',
    price: 0,
    category: 'Finance',
    rating: 4.3,
    reviews: 156,
    description: 'Start your investment journey with this free comprehensive guide for beginners.',
    coverUrl: 'https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=400',
    isFree: true,
    isPremium: false,
  },
  {
    id: '7',
    title: 'Healthy Eating Made Easy',
    author: 'Dr. Lisa Brown',
    price: 11.99,
    category: 'Health',
    rating: 4.5,
    reviews: 423,
    description: 'Simple nutrition strategies for a healthier lifestyle. Recipes and meal plans included.',
    coverUrl: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=400',
    isFree: false,
    isPremium: false,
  },
  {
    id: '8',
    title: 'Creative Writing Masterclass',
    author: 'James Wilson',
    price: 14.99,
    category: 'Education',
    rating: 4.8,
    reviews: 512,
    description: 'Unlock your creative potential. Learn from bestselling authors and master the craft.',
    coverUrl: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?w=400',
    isFree: false,
    isPremium: true,
  },
];
