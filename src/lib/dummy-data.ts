import type { User, Post, Comment, Discussion, DiscussionMessage } from './types';

export const dummyUsers: User[] = [
  { id: 'user-1', name: 'Ahmad Farid', displayName: 'Cikgu Ahmad', avatarUrl: 'https://picsum.photos/seed/user1/200/200', role: 'teacher', points: 1250 },
  { id: 'user-2', name: 'Siti Nurhaliza', displayName: 'Siti', avatarUrl: 'https://picsum.photos/seed/user2/200/200', role: 'student', points: 800 },
  { id: 'user-3', name: 'Lee Wei', displayName: 'Mr. Lee', avatarUrl: 'https://picsum.photos/seed/user3/200/200', role: 'teacher', points: 950 },
  { id: 'user-4', name: 'Priya Sharma', displayName: 'Priya', avatarUrl: 'https://picsum.photos/seed/user4/200/200', role: 'student', points: 600 },
];

export const dummyComments: Comment[] = [
    { id: 'comment-1', author: dummyUsers[1], createdAt: '2 hours ago', text: 'This is a great method, I will try it in my class!'},
    { id: 'comment-2', author: dummyUsers[3], createdAt: '1 hour ago', text: 'Very insightful, thanks for sharing.'},
];

export const dummyPosts: Post[] = [
  {
    id: 'post-1',
    title: 'Gamified Quizzes for Active Learning',
    author: dummyUsers[0],
    createdAt: '2 days ago',
    content: 'Detailed explanation of how to use gamified quizzes to increase student engagement and retention. This method involves using platforms like Kahoot! or Quizlet Live to create a competitive and fun learning environment.',
    subject: 'Science',
    gradeLevel: 'Form 4',
    type: 'method',
    comments: dummyComments,
    likesCount: 128,
    imageUrl: 'https://picsum.photos/seed/post1/600/400',
    imageHint: 'classroom education'
  },
  {
    id: 'post-2',
    title: 'The Water Cycle Explained',
    author: dummyUsers[1],
    createdAt: '1 day ago',
    content: 'A summary of the water cycle, including evaporation, condensation, precipitation, and collection. Includes a helpful diagram and links to further reading.',
    subject: 'Geography',
    gradeLevel: 'Form 1',
    type: 'knowledge',
    comments: [],
    likesCount: 72,
    imageUrl: 'https://picsum.photos/seed/post2/600/400',
    imageHint: 'nature water'
  },
  {
    id: 'post-3',
    title: 'Peer-to-Peer Teaching Strategy',
    author: dummyUsers[2],
    createdAt: '5 days ago',
    content: 'Implementing a peer-to-peer teaching model where students teach concepts to each other. This reinforces their own understanding and develops communication skills.',
    subject: 'Mathematics',
    gradeLevel: 'Form 5',
    type: 'method',
    comments: [],
    likesCount: 210,
    imageUrl: 'https://picsum.photos/seed/post3/600/400',
    imageHint: 'students collaborating'
  },
  {
    id: 'post-4',
    title: 'Introduction to Python Programming',
    author: dummyUsers[3],
    createdAt: '3 days ago',
    content: 'A beginner-friendly guide to Python. Covers basic syntax, variables, data types, and simple functions. Perfect for anyone starting their coding journey.',
    subject: 'Computer Science',
    gradeLevel: 'Form 3',
    type: 'knowledge',
    comments: [],
    likesCount: 150,
    imageUrl: 'https://picsum.photos/seed/post4/600/400',
    imageHint: 'coding computer'
  },
   {
    id: 'post-5',
    title: 'Flipped Classroom in History',
    author: dummyUsers[0],
    createdAt: '1 week ago',
    content: 'My experience with flipping the classroom for Sejarah. Students watch lectures at home and we use class time for in-depth discussions, debates, and source analysis. Engagement has skyrocketed!',
    subject: 'History',
    gradeLevel: 'Form 2',
    type: 'method',
    comments: [],
    likesCount: 98,
    imageUrl: 'https://picsum.photos/seed/post5/600/400',
    imageHint: 'library books'
  },
  {
    id: 'post-6',
    title: 'Understanding Photosynthesis',
    author: dummyUsers[1],
    createdAt: '6 days ago',
    content: 'Here are my notes on photosynthesis, simplified for easy understanding. I broke down the light-dependent and light-independent stages with mnemonics.',
    subject: 'Biology',
    gradeLevel: 'Form 4',
    type: 'knowledge',
    comments: [],
    likesCount: 180,
    imageUrl: 'https://picsum.photos/seed/post6/600/400',
    imageHint: 'plant leaf'
  },
];

const dummyDiscussionMessages: DiscussionMessage[] = [
    { id: 'msg-1', author: dummyUsers[1], createdAt: '3 hours ago', text: 'I\'m having trouble with question 5 on the latest SPM practice paper. Can anyone help explain the best way to approach it?'},
    { id: 'msg-2', author: dummyUsers[0], createdAt: '2 hours ago', text: 'Sure! For question 5, you need to apply the concept of kinematics. Remember the SUVAT equations? Start by listing what you know (s, u, v, a, t).'},
    { id: 'msg-3', author: dummyUsers[1], createdAt: '1 hour ago', text: 'Oh, right! I forgot about `v^2 = u^2 + 2as`. That makes so much more sense now. Thanks, Cikgu Ahmad!'},
];

export const dummyDiscussions: Discussion[] = [
    {
        id: 'discussion-1',
        title: 'Tips for SPM Physics Paper 2',
        author: dummyUsers[1],
        createdAt: '1 day ago',
        lastActivity: '1 hour ago',
        messageCount: 3,
        messages: dummyDiscussionMessages,
        category: 'SPM Prep'
    },
    {
        id: 'discussion-2',
        title: 'Best resources for learning Additional Mathematics?',
        author: dummyUsers[3],
        createdAt: '3 days ago',
        lastActivity: '1 day ago',
        messageCount: 5,
        messages: [],
        category: 'Resource Sharing'
    },
     {
        id: 'discussion-3',
        title: 'Ideas for National Day classroom activities',
        author: dummyUsers[2],
        createdAt: '2 days ago',
        lastActivity: 'Yesterday',
        messageCount: 8,
        messages: [],
        category: 'Activities & Events'
    },
];
