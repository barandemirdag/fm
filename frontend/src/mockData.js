// Mock data for Instagram clone

export const currentUser = {
  id: 1,
  username: 'johndoe',
  fullName: 'John Doe',
  avatar: 'https://images.unsplash.com/photo-1632491093482-8370c2bf84c8?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1NzR8MHwxfHNlYXJjaHw0fHxwb3J0cmFpdCUyMHBlb3BsZXxlbnwwfHx8fDE3NzA2NTcwNzF8MA&ixlib=rb-4.1.0&q=85',
  bio: 'Photographer | Travel Enthusiast',
  posts: 42,
  followers: 1250,
  following: 380
};

export const stories = [
  {
    id: 1,
    username: 'Your Story',
    avatar: currentUser.avatar,
    isOwn: true,
    hasNewStory: false
  },
  {
    id: 2,
    username: 'sarah_travels',
    avatar: 'https://images.unsplash.com/photo-1653691040409-793d2c22ed69?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1NzR8MHwxfHNlYXJjaHwxfHxwb3J0cmFpdCUyMHBlb3BsZXxlbnwwfHx8fDE3NzA2NTcwNzF8MA&ixlib=rb-4.1.0&q=85',
    hasNewStory: true
  },
  {
    id: 3,
    username: 'mike_fitness',
    avatar: 'https://images.unsplash.com/photo-1581132692174-a390c759b42c?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1NzR8MHwxfHNlYXJjaHwzfHxwb3J0cmFpdCUyMHBlb3BsZXxlbnwwfHx8fDE3NzA2NTcwNzF8MA&ixlib=rb-4.1.0&q=85',
    hasNewStory: true
  },
  {
    id: 4,
    username: 'foodie_jane',
    avatar: 'https://images.unsplash.com/photo-1647104441834-a06d63865c0a?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1NzR8MHwxfHNlYXJjaHwyfHxwb3J0cmFpdCUyMHBlb3BsZXxlbnwwfHx8fDE3NzA2NTcwNzF8MA&ixlib=rb-4.1.0&q=85',
    hasNewStory: true
  },
  {
    id: 5,
    username: 'alex_nature',
    avatar: 'https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjY2NzN8MHwxfHNlYXJjaHw0fHxsaWZlc3R5bGV8ZW58MHx8fHwxNzcwNjU3MDc2fDA&ixlib=rb-4.1.0&q=85',
    hasNewStory: true
  },
  {
    id: 6,
    username: 'lifestyle_emma',
    avatar: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjY2NzN8MHwxfHNlYXJjaHwxfHxsaWZlc3R5bGV8ZW58MHx8fHwxNzcwNjU3MDc2fDA&ixlib=rb-4.1.0&q=85',
    hasNewStory: false
  }
];

export const posts = [
  {
    id: 1,
    username: 'sarah_travels',
    userAvatar: 'https://images.unsplash.com/photo-1653691040409-793d2c22ed69?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1NzR8MHwxfHNlYXJjaHwxfHxwb3J0cmFpdCUyMHBlb3BsZXxlbnwwfHx8fDE3NzA2NTcwNzF8MA&ixlib=rb-4.1.0&q=85',
    image: 'https://images.pexels.com/photos/2325447/pexels-photo-2325447.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
    likes: 1234,
    caption: 'Paradise found! 🌴☀️ #travel #nature',
    comments: 45,
    timestamp: '2 hours ago',
    isLiked: false,
    isSaved: false
  },
  {
    id: 2,
    username: 'foodie_jane',
    userAvatar: 'https://images.unsplash.com/photo-1647104441834-a06d63865c0a?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1NzR8MHwxfHNlYXJjaHwyfHxwb3J0cmFpdCUyMHBlb3BsZXxlbnwwfHx8fDE3NzA2NTcwNzF8MA&ixlib=rb-4.1.0&q=85',
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Nzh8MHwxfHNlYXJjaHwzfHxmb29kfGVufDB8fHx8MTc3MDY1NzA4MXww&ixlib=rb-4.1.0&q=85',
    likes: 856,
    caption: 'Best pizza in town! 🍕 Who wants a slice?',
    comments: 32,
    timestamp: '5 hours ago',
    isLiked: true,
    isSaved: false
  },
  {
    id: 3,
    username: 'mike_fitness',
    userAvatar: 'https://images.unsplash.com/photo-1581132692174-a390c759b42c?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1NzR8MHwxfHNlYXJjaHwzfHxwb3J0cmFpdCUyMHBlb3BsZXxlbnwwfHx8fDE3NzA2NTcwNzF8MA&ixlib=rb-4.1.0&q=85',
    image: 'https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjY2NzN8MHwxfHNlYXJjaHw0fHxsaWZlc3R5bGV8ZW58MHx8fHwxNzcwNjU3MDc2fDA&ixlib=rb-4.1.0&q=85',
    likes: 2341,
    caption: 'Morning workout vibes 💪 #fitness #motivation',
    comments: 67,
    timestamp: '8 hours ago',
    isLiked: false,
    isSaved: true
  },
  {
    id: 4,
    username: 'lifestyle_emma',
    userAvatar: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjY2NzN8MHwxfHNlYXJjaHwxfHxsaWZlc3R5bGV8ZW58MHx8fHwxNzcwNjU3MDc2fDA&ixlib=rb-4.1.0&q=85',
    image: 'https://images.pexels.com/photos/1223649/pexels-photo-1223649.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
    likes: 987,
    caption: 'Coffee and contemplation ☕',
    comments: 28,
    timestamp: '1 day ago',
    isLiked: true,
    isSaved: false
  },
  {
    id: 5,
    username: 'alex_nature',
    userAvatar: 'https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjY2NzN8MHwxfHNlYXJjaHw0fHxsaWZlc3R5bGV8ZW58MHx8fHwxNzcwNjU3MDc2fDA&ixlib=rb-4.1.0&q=85',
    image: 'https://images.unsplash.com/photo-1518495973542-4542c06a5843?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzNzl8MHwxfHNlYXJjaHwyfHxuYXR1cmV8ZW58MHx8fHwxNzcwNjU3MDg1fDA&ixlib=rb-4.1.0&q=85',
    likes: 1567,
    caption: 'Nature never goes out of style 🌲',
    comments: 51,
    timestamp: '1 day ago',
    isLiked: false,
    isSaved: true
  },
  {
    id: 6,
    username: 'foodie_jane',
    userAvatar: 'https://images.unsplash.com/photo-1647104441834-a06d63865c0a?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1NzR8MHwxfHNlYXJjaHwyfHxwb3J0cmFpdCUyMHBlb3BsZXxlbnwwfHx8fDE3NzA2NTcwNzF8MA&ixlib=rb-4.1.0&q=85',
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Nzh8MHwxfHNlYXJjaHwxfHxmb29kfGVufDB8fHx8MTc3MDY1NzA4MXww&ixlib=rb-4.1.0&q=85',
    likes: 654,
    caption: 'Pancake paradise! 🥞 #breakfast #foodie',
    comments: 19,
    timestamp: '2 days ago',
    isLiked: true,
    isSaved: false
  }
];

export const explorePosts = [
  'https://images.unsplash.com/photo-1592355591829-aaae33fcff1d?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjY2NzN8MHwxfHNlYXJjaHwzfHxsaWZlc3R5bGV8ZW58MHx8fHwxNzcwNjU3MDc2fDA&ixlib=rb-4.1.0&q=85',
  'https://images.unsplash.com/photo-1598468872842-d39d85892daf?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjY2NzN8MHwxfHNlYXJjaHwyfHxsaWZlc3R5bGV8ZW58MHx8fHwxNzcwNjU3MDc2fDA&ixlib=rb-4.1.0&q=85',
  'https://images.pexels.com/photos/1153369/pexels-photo-1153369.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
  'https://images.pexels.com/photos/5107181/pexels-photo-5107181.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
  'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Nzh8MHwxfHNlYXJjaHwzfHxmb29kfGVufDB8fHx8MTc3MDY1NzA4MXww&ixlib=rb-4.1.0&q=85',
  'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Nzh8MHwxfHNlYXJjaHwxfHxmb29kfGVufDB8fHx8MTc3MDY1NzA4MXww&ixlib=rb-4.1.0&q=85',
  'https://images.unsplash.com/photo-1518495973542-4542c06a5843?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzNzl8MHwxfHNlYXJjaHwyfHxuYXR1cmV8ZW58MHx8fHwxNzcwNjU3MDg1fDA&ixlib=rb-4.1.0&q=85',
  'https://images.pexels.com/photos/2325447/pexels-photo-2325447.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
  'https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjY2NzN8MHwxfHNlYXJjaHw0fHxsaWZlc3R5bGV8ZW58MHx8fHwxNzcwNjU3MDc2fDA&ixlib=rb-4.1.0&q=85',
  'https://images.pexels.com/photos/1223649/pexels-photo-1223649.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
  'https://images.unsplash.com/photo-1506126613408-eca07ce68773?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjY2NzN8MHwxfHNlYXJjaHwxfHxsaWZlc3R5bGV8ZW58MHx8fHwxNzcwNjU3MDc2fDA&ixlib=rb-4.1.0&q=85',
  'https://images.unsplash.com/photo-1632491093482-8370c2bf84c8?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1NzR8MHwxfHNlYXJjaHw0fHxwb3J0cmFpdCUyMHBlb3BsZXxlbnwwfHx8fDE3NzA2NTcwNzF8MA&ixlib=rb-4.1.0&q=85'
];

export const comments = [
  {
    id: 1,
    username: 'alex_nature',
    avatar: 'https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjY2NzN8MHwxfHNlYXJjaHw0fHxsaWZlc3R5bGV8ZW58MHx8fHwxNzcwNjU3MDc2fDA&ixlib=rb-4.1.0&q=85',
    text: 'Amazing shot! 😍',
    likes: 12,
    timestamp: '1h ago'
  },
  {
    id: 2,
    username: 'mike_fitness',
    avatar: 'https://images.unsplash.com/photo-1581132692174-a390c759b42c?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1NzR8MHwxfHNlYXJjaHwzfHxwb3J0cmFpdCUyMHBlb3BsZXxlbnwwfHx8fDE3NzA2NTcwNzF8MA&ixlib=rb-4.1.0&q=85',
    text: 'Beautiful place!',
    likes: 5,
    timestamp: '45m ago'
  }
];