export type User = {
  id: string;
  name: string;
  avatarUrl: string;
  role: 'student' | 'teacher';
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
