// src/lib/firestore-service.ts
import { db } from './firebase';
import {
  collection,
  doc,
  getDoc,
  getDocs,
  setDoc,
  addDoc,
  query,
  where,
  Timestamp,
  orderBy,
} from 'firebase/firestore';
import type { User, Post, Discussion } from './types';

const USER_COLLECTION = 'users';
const POST_COLLECTION = 'posts';
const DISCUSSION_COLLECTION = 'discussions';

// --- User Functions ---

/**
 * Creates a new user profile in Firestore.
 */
export async function createUserProfile(userId: string, data: Omit<User, 'id' | 'points' | 'avatarUrl' | 'aboutMe' | 'createdAt'>): Promise<User> {
  const newUser: Omit<User, 'id'> = {
    ...data,
    points: 0,
    avatarUrl: `https://picsum.photos/seed/${userId}/200/200`,
    aboutMe: '',
    createdAt: Timestamp.now(),
  };
  await setDoc(doc(db, USER_COLLECTION, userId), newUser);
  return { ...newUser, id: userId };
}

/**
 * Fetches a single user profile from Firestore.
 */
export async function getUserProfile(userId: string): Promise<User | null> {
  const docRef = doc(db, USER_COLLECTION, userId);
  const docSnap = await getDoc(docRef);

  if (docSnap.exists()) {
    return { id: docSnap.id, ...docSnap.data() } as User;
  } else {
    return null;
  }
}

/**
 * Fetches all users from Firestore.
 */
export async function getUsers(): Promise<User[]> {
  const q = query(collection(db, USER_COLLECTION), orderBy('createdAt', 'desc'));
  const querySnapshot = await getDocs(q);
  return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as User));
}

// --- Post Functions ---

type CreatePostData = Omit<Post, 'id' | 'createdAt' | 'comments' | 'likesCount'>;

/**
 * Creates a new post in Firestore.
 */
export async function createPost(data: CreatePostData): Promise<Post> {
    const newPostData = {
        ...data,
        createdAt: Timestamp.now(),
        comments: [], // Initially no comments
        likesCount: 0, // Initial likes
    };
    const docRef = await addDoc(collection(db, POST_COLLECTION), newPostData);
    return { ...newPostData, id: docRef.id }
}


/**
 * Fetches all posts from Firestore, ordered by creation date.
 */
export async function getPosts(): Promise<Post[]> {
  const q = query(collection(db, POST_COLLECTION), orderBy('createdAt', 'desc'));
  const querySnapshot = await getDocs(q);
  return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Post));
}

/**
 * Fetches a single post by its ID.
 */
export async function getPostById(postId: string): Promise<Post | null> {
  const docRef = doc(db, POST_COLLECTION, postId);
  const docSnap = await getDoc(docRef);

  if (docSnap.exists()) {
    return { id: docSnap.id, ...docSnap.data() } as Post;
  } else {
    return null;
  }
}

/**
 * Fetches all posts by a specific author.
 */
export async function getPostsByAuthor(authorId: string): Promise<Post[]> {
    const q = query(collection(db, POST_COLLECTION), where("authorId", "==", authorId), orderBy('createdAt', 'desc'));
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Post));
}


// --- Discussion Functions (for future use) ---

/**
 * Fetches all discussions.
 */
export async function getDiscussions(): Promise<Discussion[]> {
    const q = query(collection(db, DISCUSSION_COLLECTION), orderBy('lastActivity', 'desc'));
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => {
        const data = doc.data();
        // The dates are Firestore Timestamps, which are objects.
        // We can pass them directly to our component.
        return {
            id: doc.id,
            ...data,
            createdAt: data.createdAt, 
            lastActivity: data.lastActivity,
        } as Discussion;
    });
}