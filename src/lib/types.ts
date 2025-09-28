export type User = {
  id: string;
  name: string;
  displayName: string;
  email: string;
  avatarUrl: string;
  role: 'student' | 'teacher';
  points: number;
  school?: string;
  aboutMe?: string;
};

export type Comment = {
  id: string;
  author: User;
  createdAt: string;
  text: string;
};

export type Post = {
  id: string;
  title: string;
  author: User;
  createdAt: string;
  content: string;
  subject: string;
  gradeLevel: string;
  type: 'method' | 'knowledge';
  comments: Comment[];
  likesCount: number;
  imageUrl: string;
  imageHint: string;
};

export type DiscussionMessage = {
  id: string;
  author: User;
  createdAt: string;
  text: string;
};

export type Discussion = {
  id: string;
  title: string;
  author: User;
  createdAt: string;
  lastActivity: string;
  messageCount: number;
  messages: DiscussionMessage[];
  category: string;
};
