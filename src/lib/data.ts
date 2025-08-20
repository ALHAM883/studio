export type Meme = {
  id: number;
  user: {
    name: string;
    avatar: string;
  };
  image: string;
  caption: string;
  likes: number;
  comments: number;
  shares: number;
  aiHint: string;
};

export const memes: Meme[] = [
  {
    id: 1,
    user: {
      name: 'MemeLord',
      avatar: 'https://placehold.co/40x40.png',
    },
    image: 'https://placehold.co/600x450.png',
    caption: 'When you finally understand a complex piece of code after staring at it for hours.',
    likes: 1256,
    comments: 45,
    shares: 12,
    aiHint: 'cat computer',
  },
  {
    id: 2,
    user: {
      name: 'FunnyCoder',
      avatar: 'https://placehold.co/40x40.png',
    },
    image: 'https://placehold.co/600x400.png',
    caption: 'Trying to deploy on a Friday afternoon.',
    likes: 3489,
    comments: 102,
    shares: 50,
    aiHint: 'dog confused',
  },
  {
    id: 3,
    user: {
      name: 'ReactFanatic',
      avatar: 'https://placehold.co/40x40.png',
    },
    image: 'https://placehold.co/600x500.png',
    caption: 'Me explaining to my project manager why we need to rewrite everything in the newest framework.',
    likes: 2100,
    comments: 88,
    shares: 30,
    aiHint: 'man explaining',
  },
  {
    id: 4,
    user: {
      name: 'CSS_Wizard',
      avatar: 'https://placehold.co/40x40.png',
    },
    image: 'https://placehold.co/500x600.png',
    caption: 'How it feels to center a div perfectly on the first try.',
    likes: 5600,
    comments: 250,
    shares: 120,
    aiHint: 'galaxy brain',
  },
  {
    id: 5,
    user: {
      name: 'BackendBoss',
      avatar: 'https://placehold.co/40x40.png',
    },
    image: 'https://placehold.co/600x400.png',
    caption: 'Frontend developers adding another JavaScript library to the project.',
    likes: 4300,
    comments: 150,
    shares: 75,
    aiHint: 'monkey side-eye',
  },
];
