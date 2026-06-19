// src/mockData.ts
// Simulated backend — strictly typed PostType[] objects

import { PostType, User } from './types';

// ---------- Define shared users once, reuse across posts ----------

const userAlex: User = {
  id: 'user_01',
  username: 'alex.frames',
  avatarUrl: 'https://i.pravatar.cc/150?img=3',
  bio: 'Chasing light and decent coffee. 📷',
  postCount: 214,
  followerCount: 4821,
  followingCount: 310,
};

const userPriya: User = {
  id: 'user_02',
  username: 'priya.wanderlust',
  avatarUrl: 'https://i.pravatar.cc/150?img=47',
  bio: 'Mountains > everything. Always in transit. 🏔️',
  postCount: 88,
  followerCount: 12300,
  followingCount: 540,
};

const userKai: User = {
  id: 'user_03',
  username: 'kai.pixels',
  avatarUrl: 'https://i.pravatar.cc/150?img=12',
  bio: 'Street photographer. Night owl. ',
  postCount: 503,
  followerCount: 9100,
  followingCount: 200,
};

const userSora: User = {
  id: 'user_04',
  username: 'sora.eats',
  avatarUrl: 'https://i.pravatar.cc/150?img=25',
  bio: 'Food is my love language. 🍜',
  postCount: 150,
  followerCount: 3200,
  followingCount: 890,
};

// ---------- Current logged-in user ----------

export const currentUser: User = {
  id: 'user_me',
  username: 'my_account',
  avatarUrl: 'https://i.pravatar.cc/150?img=5',
  bio: 'Just lurking and liking things.',
  postCount: 12,
  followerCount: 180,
  followingCount: 230,
};

// ---------- Mock Posts ----------

export const mockPosts: PostType[] = [
  {
    id: 'post_1',
    user: userAlex,
    imageUrl: 'https://picsum.photos/seed/citymorning/600/600',
    caption: 'Golden hour hit different today. Worth the 5am alarm. 🌅',
    likes: 342,
    timestamp: '2 hours ago',
    comments: [
      {
        id: 'comment_1a',
        user: userPriya,
        text: 'This colour grading is insane 🔥',
        timestamp: '1 hour ago',
      },
      {
        id: 'comment_1b',
        user: userKai,
        text: 'What lens did you use? The bokeh is gorgeous.',
        timestamp: '45 minutes ago',
      },
    ],
  },
  {
    id: 'post_2',
    user: userPriya,
    imageUrl: 'https://picsum.photos/seed/mountain99/600/600',
    caption: 'Day 3 of the Himalayan trail. Lungs burning, soul full. 🏔️',
    likes: 1204,
    timestamp: '5 hours ago',
    comments: [
      {
        id: 'comment_2a',
        user: userSora,
        text: 'I need this in my life immediately.',
        timestamp: '4 hours ago',
      },
      {
        id: 'comment_2b',
        user: userAlex,
        text: 'Take me with you next time please 🙏',
        timestamp: '3 hours ago',
      },
      {
        id: 'comment_2c',
        user: userKai,
        text: "The framing here is just *chef's kiss*",
        timestamp: '2 hours ago',
      },
    ],
  },
  {
    id: 'post_3',
    user: userKai,
    imageUrl: 'https://picsum.photos/seed/nightstreet/600/600',
    caption: 'Neon, rain, and empty streets at 2am. The city belongs to nobody.',
    likes: 876,
    timestamp: '8 hours ago',
    comments: [
      {
        id: 'comment_3a',
        user: userAlex,
        text: 'This is poster-worthy, no joke.',
        timestamp: '7 hours ago',
      },
    ],
  },
  {
    id: 'post_4',
    user: userSora,
    imageUrl: 'https://picsum.photos/seed/ramen2024/600/600',
    caption: 'Tonkotsu broth that took 18 hours. Worth every single minute. 🍜',
    likes: 521,
    timestamp: '12 hours ago',
    comments: [],
  },
  {
    id: 'post_5',
    user: userAlex,
    imageUrl: 'https://picsum.photos/seed/forestwalk/600/600',
    caption: 'Sometimes you need to get lost in the woods.',
    likes: 198,
    timestamp: '1 day ago',
    comments: [
      {
        id: 'comment_5a',
        user: userSora,
        text: 'The lighting through those trees 😍',
        timestamp: '20 hours ago',
      },
    ],
  },
];
