import { Profile, Post } from './types';

export const profiles: Profile[] = [
  {
    id: 'mia',
    name: 'Mia',
    handle: '@mia_vibe',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150&h=150',
    themeColor: 'pink',
    bio: 'Digital Dreamer 🌸 | Cyber Aesthetic',
  },
  {
    id: 'molly',
    name: 'Molly',
    handle: '@molly_glitch',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150&h=150',
    themeColor: 'cyan',
    bio: 'Tech & Tacos 🌮 | Future Punk',
  },
  {
    id: 'monica',
    name: 'Monica',
    handle: '@monica_neon',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=150&h=150',
    themeColor: 'purple',
    bio: 'Night Owl 🦉 | Synthwave Soul',
  },
];

export const posts: Record<string, Post[]> = {
  mia: [
    { id: '1', imageUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=500', caption: 'Neon lights and late nights.', likes: 120, date: '2h ago' },
    { id: '2', imageUrl: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=500', caption: 'Cyberpunk vibes.', likes: 85, date: '5h ago' },
    { id: '3', imageUrl: 'https://images.unsplash.com/photo-1563089145-599997674d42?auto=format&fit=crop&q=80&w=500', caption: 'Pink mood.', likes: 200, date: '1d ago' },
    { id: '4', imageUrl: 'https://images.unsplash.com/photo-1507608616759-54f48f0af0ee?auto=format&fit=crop&q=80&w=500', caption: 'Rainy days.', likes: 300, date: '2d ago' },
  ],
  molly: [
    { id: '4', imageUrl: 'https://images.unsplash.com/photo-1515630278258-407f66498911?auto=format&fit=crop&q=80&w=500', caption: 'Coding the future.', likes: 150, date: '3h ago' },
    { id: '5', imageUrl: 'https://images.unsplash.com/photo-1555685812-8b9cd004bab8?auto=format&fit=crop&q=80&w=500', caption: 'Setup goals.', likes: 300, date: '6h ago' },
    { id: '6', imageUrl: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&q=80&w=500', caption: 'Hacking mode.', likes: 250, date: '1d ago' },
  ],
  monica: [
    { id: '7', imageUrl: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&q=80&w=500', caption: 'Event night.', likes: 90, date: '1h ago' },
    { id: '8', imageUrl: 'https://images.unsplash.com/photo-1514525253440-b393452e233e?auto=format&fit=crop&q=80&w=500', caption: 'Synthwave music festival.', likes: 110, date: '4h ago' },
    { id: '9', imageUrl: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&q=80&w=500', caption: 'Music is life.', likes: 130, date: '2d ago' },
  ]
};
