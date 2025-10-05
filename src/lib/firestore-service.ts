// src/lib/firestore-service.ts
'use server';

import { db } from './firebase';
import {
  collection,
  getDocs,
  doc,
  getDoc,
  addDoc,
  setDoc,
  updateDoc,
  query,
  orderBy,
  limit,
  serverTimestamp,
  Timestamp,
  writeBatch,
  increment,
  runTransaction,
} from 'firebase/firestore';
import type { Post, User, Discussion, DiscussionMessage, Comment } from './types';
import { notFound } from 'next/navigation';
import { formatDistanceToNow } from 'date-fns';

// Helper to convert Firestore Timestamps to strings
const formatTimestamps = (obj: any) => {
    for (const key in obj) {
        if (obj[key] instanceof Timestamp) {
            obj[key] = formatDistanceToNow(obj[key].toDate(), { addSuffix: true });
        } else if (typeof obj[key] === 'object' && obj[key] !== null) {
            formatTimestamps(obj[key]);
        } else if (Array.isArray(obj[key])) {
            obj[key].forEach(formatTimestamps);
        }
    }
    return obj;
}

// User Functions
export async function createUser(user: User): Promise<void> {
  await setDoc(doc(db, 'users', user.id), {
      ...user,
      interests: [],
      createdAt: serverTimestamp(),
  });
}

export async function getUser(uid: string): Promise<User | null> {
  const docRef = doc(db, 'users', uid);
  const docSnap = await getDoc(docRef);
  if (docSnap.exists()) {
    return formatTimestamps(docSnap.data()) as User;
  }
  return null;
}

export async function getUsers(): Promise<User[]> {
    const usersCol = collection(db, 'users');
    const q = query(usersCol, orderBy('points', 'desc'));
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => formatTimestamps(doc.data()) as User);
}

export async function updateUser(uid: string, data: Partial<User>): Promise<void> {
  const userRef = doc(db, 'users', uid);
  await updateDoc(userRef, data);
}

// Post Functions
export async function getPosts(count?: number): Promise<Post[]> {
  const postsCol = collection(db, 'posts');
  const q = count 
    ? query(postsCol, orderBy('createdAt', 'desc'), limit(count))
    : query(postsCol, orderBy('createdAt', 'desc'));
  
  const snapshot = await getDocs(q);
  const posts = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Post));
  return posts.map(formatTimestamps);
}

export async function getPost(id: string): Promise<Post | null> {
  const docRef = doc(db, 'posts', id);
  const docSnap = await getDoc(docRef);
  if (!docSnap.exists()) {
    notFound();
  }
  const post = { id: docSnap.id, ...docSnap.data() } as Post;
  
  // Also fetch comments (if they are a subcollection)
  const commentsCol = collection(db, 'posts', id, 'comments');
  const commentsSnapshot = await getDocs(query(commentsCol, orderBy('createdAt', 'desc')));
  post.comments = commentsSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Comment)).map(formatTimestamps);

  return formatTimestamps(post);
}

export async function createPost(post: Omit<Post, 'id' | 'createdAt' | 'comments' | 'likesCount'>): Promise<string> {
  const postsCol = collection(db, 'posts');
  const newPostData = {
    ...post,
    createdAt: serverTimestamp(),
    likesCount: 0,
    comments: [],
  };
  const docRef = await addDoc(postsCol, newPostData);
  
  const userRef = doc(db, 'users', post.authorId);
  await updateDoc(userRef, {
    points: increment(10) // Award 10 points for a new post
  });

  return docRef.id;
}


// Discussion Functions
export async function getDiscussions(): Promise<Discussion[]> {
    const discussionsCol = collection(db, 'discussions');
    const q = query(discussionsCol, orderBy('lastActivity', 'desc'));
    const snapshot = await getDocs(q);
    const discussions = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Discussion));
    return discussions.map(formatTimestamps);
}

export async function getDiscussion(id: string): Promise<Discussion | null> {
    const docRef = doc(db, 'discussions', id);
    const docSnap = await getDoc(docRef);

    if (!docSnap.exists()) {
        notFound();
    }
    const discussion = { id: docSnap.id, ...docSnap.data() } as Discussion;

    const messagesCol = collection(db, 'discussions', id, 'messages');
    const messagesSnapshot = await getDocs(query(messagesCol, orderBy('createdAt', 'asc')));
    discussion.messages = messagesSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as DiscussionMessage)).map(formatTimestamps);

    return formatTimestamps(discussion);
}

export async function createDiscussion(data: { title: string; category: string; message: string; author: User; }): Promise<string> {
    const batch = writeBatch(db);

    // 1. Create the main discussion document
    const discussionRef = doc(collection(db, 'discussions'));
    batch.set(discussionRef, {
        title: data.title,
        category: data.category,
        author: data.author,
        createdAt: serverTimestamp(),
        lastActivity: serverTimestamp(),
        messageCount: 1,
        votes: 1,
        upvoters: [data.author.id], // Start with the author's upvote
        downvoters: [],
    });

    // 2. Create the first message in the messages subcollection
    const messageRef = doc(collection(discussionRef, 'messages'));
    batch.set(messageRef, {
        author: data.author,
        text: data.message,
        createdAt: serverTimestamp(),
    });
    
    // 3. Award points to the user
    const userRef = doc(db, 'users', data.author.id);
    batch.update(userRef, {
        points: increment(5) // Award 5 points for starting a discussion
    });


    await batch.commit();
    return discussionRef.id;
}

export async function addReplyToDiscussion(data: { discussionId: string; text: string; author: User; }): Promise<void> {
    const batch = writeBatch(db);
    const discussionRef = doc(db, 'discussions', data.discussionId);

    // 1. Add new message to the messages subcollection
    const messageRef = doc(collection(discussionRef, 'messages'));
    batch.set(messageRef, {
        author: data.author,
        text: data.text,
        createdAt: serverTimestamp(),
    });

    // 2. Update the parent discussion document
    batch.update(discussionRef, {
        messageCount: increment(1),
        lastActivity: serverTimestamp(),
    });
    
    // 3. Award points to the user
    const userRef = doc(db, 'users', data.author.id);
    batch.update(userRef, {
        points: increment(2) // Award 2 points for a reply
    });

    await batch.commit();
}


export async function updateDiscussionVote(discussionId: string, userId: string, voteType: 'upvote' | 'downvote') {
    const discussionRef = doc(db, 'discussions', discussionId);

    await runTransaction(db, async (transaction) => {
        const discussionDoc = await transaction.get(discussionRef);
        if (!discussionDoc.exists()) {
            throw "Discussion does not exist!";
        }

        const data = discussionDoc.data() as Discussion;
        const upvoters = data.upvoters || [];
        const downvoters = data.downvoters || [];

        const hasUpvoted = upvoters.includes(userId);
        const hasDownvoted = downvoters.includes(userId);

        let voteChange = 0;
        let newUpvoters = [...upvoters];
        let newDownvoters = [...downvoters];

        if (voteType === 'upvote') {
            if (hasUpvoted) {
                // User is removing their upvote
                voteChange = -1;
                newUpvoters = newUpvoters.filter(id => id !== userId);
            } else {
                // User is adding an upvote
                voteChange = 1;
                newUpvoters.push(userId);
                if (hasDownvoted) {
                    // User is switching from downvote to upvote
                    voteChange += 1;
                    newDownvoters = newDownvoters.filter(id => id !== userId);
                }
            }
        } else if (voteType === 'downvote') {
            if (hasDownvoted) {
                // User is removing their downvote
                voteChange = 1;
                newDownvoters = newDownvoters.filter(id => id !== userId);
            } else {
                // User is adding a downvote
                voteChange = -1;
                newDownvoters.push(userId);
                if (hasUpvoted) {
                    // User is switching from upvote to downvote
                    voteChange -= 1;
                    newUpvoters = newUpvoters.filter(id => id !== userId);
                }
            }
        }

        transaction.update(discussionRef, {
            votes: increment(voteChange),
            upvoters: newUpvoters,
            downvoters: newDownvoters,
        });
    });
}
