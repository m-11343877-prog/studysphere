
import { Timestamp } from 'firebase/firestore';

export type User = {
  id: string;
  name: string; // Government name
  displayName: string;
  email: string;
  avatarUrl: string;
  role: 'student' | 'teacher';
  points: number;
  school?: string;
  aboutMe?: string;
  interests?: string[];
};

export type Comment = {
  id: string;
  author: User; // This might be a reference string or a sub-collection in Firestore
  createdAt: string | Timestamp;
  text: string;
};

export type Post = {
  id: string;
  title: string;
  author: User; // Store author snapshot
  authorId: string; // Store author ID for querying
  createdAt: string | Timestamp;
  content: string;
  subject: string;
  gradeLevel: string;
  type: 'method' | 'knowledge';
  comments: Comment[]; // This would likely be a sub-collection
  likesCount: number;
  imageUrl: string;
  imageHint: string;
};

export type DiscussionMessage = {
  id: string;
  author: User;
  createdAt: string | Timestamp;
  text: string;
};

export type Discussion = {
  id:string;
  title: string;
  author: User;
  createdAt: string | Timestamp;
  lastActivity: string | Timestamp;
  messageCount: number;
  votes: number;
  messages: DiscussionMessage[]; // This will be a subcollection
  category: string;
  upvoters: string[];
  downvoters: string[];
};

