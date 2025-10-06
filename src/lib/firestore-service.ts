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
  arrayUnion,
  arrayRemove,
  deleteDoc,
  runTransaction,
} from 'firebase/firestore';
import type { Post, User, Discussion, DiscussionMessage, Comment, TeacherApplication } from './types';
import { notFound } from 'next/navigation';
import { calculateLevel } from './level-system';

// Helper to convert Firestore Timestamps to serializable ISO strings
const formatTimestamps = (obj: any): any => {
    if (!obj) return obj;

    if (Array.isArray(obj)) {
        return obj.map(item => formatTimestamps(item));
    }

    if (typeof obj === 'object') {
        const newObj: { [key: string]: any } = {};
        for (const key in obj) {
            if (obj[key] instanceof Timestamp) {
                newObj[key] = obj[key].toDate().toISOString();
            } else if (typeof obj[key] === 'object' && obj[key] !== null) {
                newObj[key] = formatTimestamps(obj[key]);
            } else {
                newObj[key] = obj[key];
            }
        }
        return newObj;
    }

    return obj;
}


// User Functions
export async function createUser(user: User): Promise<void> {
  const userData = {
    ...user,
    createdAt: serverTimestamp(),
  };
  await setDoc(doc(db, 'users', user.id), userData);
}

export async function getUser(uid: string): Promise<User | null> {
  const docRef = doc(db, 'users', uid);
  const docSnap = await getDoc(docRef);
  if (docSnap.exists()) {
    const userData = { id: docSnap.id, ...docSnap.data() } as User;
    return formatTimestamps(userData);
  }
  return null;
}

export async function getUsers(): Promise<User[]> {
    const usersCol = collection(db, 'users');
    const q = query(usersCol, orderBy('points', 'desc'));
    const snapshot = await getDocs(q);
    const users = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as User));
    return formatTimestamps(users);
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
  return formatTimestamps(posts);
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
  post.comments = commentsSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Comment));

  return formatTimestamps(post);
}

export async function createPost(post: Omit<Post, 'id' | 'createdAt' | 'comments' | 'likesCount' | 'likers'>): Promise<string> {
  const userRef = doc(db, 'users', post.authorId);

  const newExp = (post.author.exp || 0) + 100;
  const newLevel = calculateLevel(newExp);

  const postsCol = collection(db, 'posts');
  const newPostData = {
    ...post,
    createdAt: serverTimestamp(),
    likesCount: 0,
    likers: [],
  };
  const docRef = await addDoc(postsCol, newPostData);
  
  await updateDoc(userRef, {
    exp: increment(100),
    points: increment(100),
    level: newLevel,
    studyBucks: increment(10) // Award 10 studyBucks for a new post
  });

  return docRef.id;
}


export async function addCommentToPost(data: { postId: string, text: string, author: User, authorId: string }): Promise<void> {
    const batch = writeBatch(db);
    const postRef = doc(db, 'posts', data.postId);

    // 1. Add new comment to the comments subcollection
    const commentRef = doc(collection(postRef, 'comments'));
    batch.set(commentRef, {
        author: data.author,
        authorId: data.authorId,
        text: data.text,
        createdAt: serverTimestamp(),
    });

    // 2. Award EXP to the user for commenting
    const userRef = doc(db, 'users', data.authorId);
    const newExp = (data.author.exp || 0) + 20;
    const newLevel = calculateLevel(newExp);
    batch.update(userRef, {
        exp: increment(20),
        points: increment(20),
        level: newLevel,
        studyBucks: increment(1) // Award 1 studybuck for a comment
    });

    await batch.commit();
}

export async function deletePost(postId: string, userId: string): Promise<void> {
    const postRef = doc(db, 'posts', postId);
    const postSnap = await getDoc(postRef);

    if (!postSnap.exists() || postSnap.data().authorId !== userId) {
        throw new Error("Post not found or user not authorized to delete.");
    }

    const batch = writeBatch(db);

    // 1. Delete the post document
    batch.delete(postRef);

    // 2. Decrement user exp and studybucks
    const userRef = doc(db, 'users', userId);
    batch.update(userRef, {
        exp: increment(-100),
        points: increment(-100),
        studyBucks: increment(-10) // Deduct 10 for deleting a post
    });
    
    // Note: Deleting subcollections (like comments) from the client/server-side SDK is complex.
    // A better approach is using a Firebase Cloud Function triggered on document deletion.
    // For this implementation, we will delete the main post and accept orphaned comments,
    // which won't be visible anyway once the post is gone.

    await batch.commit();
}

export async function updatePostLike(postId: string, userId: string): Promise<void> {
    const postRef = doc(db, 'posts', postId);
    const postSnap = await getDoc(postRef);

    if (!postSnap.exists()) {
        throw new Error("Post not found");
    }

    const postData = postSnap.data();
    const likers = postData.likers || [];
    const userHasLiked = likers.includes(userId);

    const batch = writeBatch(db);

    if (userHasLiked) {
        // User is unliking the post
        batch.update(postRef, { 
            likers: arrayRemove(userId),
            likesCount: increment(-1)
        });
        // Deduct from post author
        batch.update(doc(db, 'users', postData.authorId), { studyBucks: increment(-1) });
    } else {
        // User is liking the post
        batch.update(postRef, {
            likers: arrayUnion(userId),
            likesCount: increment(1)
        });
        // Award post author
        batch.update(doc(db, 'users', postData.authorId), { studyBucks: increment(1) });
    }

    await batch.commit();
}


// Discussion Functions
export async function getDiscussions(): Promise<Discussion[]> {
    const discussionsCol = collection(db, 'discussions');
    const q = query(discussionsCol, orderBy('lastActivity', 'desc'));
    const snapshot = await getDocs(q);
    const discussions = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Discussion));
    return formatTimestamps(discussions);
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
    discussion.messages = messagesSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as DiscussionMessage));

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
        votes: 0,
        upvoters: [],
        downvoters: [],
    });

    // 2. Create the first message in the messages subcollection
    const messageRef = doc(collection(discussionRef, 'messages'));
    batch.set(messageRef, {
        author: data.author,
        text: data.message,
        createdAt: serverTimestamp(),
    });
    
    // 3. Award EXP to the user
    const userRef = doc(db, 'users', data.author.id);
    const newExp = (data.author.exp || 0) + 50;
    const newLevel = calculateLevel(newExp);
    batch.update(userRef, {
        exp: increment(50),
        points: increment(50),
        level: newLevel,
        studyBucks: increment(5) // Award 5 studybucks for starting a discussion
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
    
    // 3. Award EXP to the user
    const userRef = doc(db, 'users', data.author.id);
    const newExp = (data.author.exp || 0) + 20;
    const newLevel = calculateLevel(newExp);
    batch.update(userRef, {
        exp: increment(20),
        points: increment(20),
        level: newLevel,
        studyBucks: increment(2) // Award 2 studybucks for a reply
    });

    await batch.commit();
}


export async function updateDiscussionVote(discussionId: string, userId: string, voteType: 'upvote' | 'downvote') {
    const discussionRef = doc(db, 'discussions', discussionId);
    const discussionSnap = await getDoc(discussionRef);
    
    if (!discussionSnap.exists()) {
        throw new Error("Discussion not found");
    }

    const discussionData = discussionSnap.data();
    const upvoters = discussionData.upvoters || [];
    const downvoters = discussionData.downvoters || [];
    const userHasUpvoted = upvoters.includes(userId);
    const userHasDownvoted = downvoters.includes(userId);

    const batch = writeBatch(db);
    let voteChange = 0;

    if (voteType === 'upvote') {
        if (userHasUpvoted) {
            // User is removing their upvote
            batch.update(discussionRef, { upvoters: arrayRemove(userId) });
            voteChange = -1;
        } else {
            // User is adding an upvote
            batch.update(discussionRef, { upvoters: arrayUnion(userId) });
            voteChange = 1;
            if (userHasDownvoted) {
                // User is changing from downvote to upvote
                batch.update(discussionRef, { downvoters: arrayRemove(userId) });
                voteChange = 2; // +1 for removing downvote, +1 for adding upvote
            }
        }
    } else if (voteType === 'downvote') {
        if (userHasDownvoted) {
            // User is removing their downvote
            batch.update(discussionRef, { downvoters: arrayRemove(userId) });
            voteChange = 1;
        } else {
            // User is adding a downvote
            batch.update(discussionRef, { downvoters: arrayUnion(userId) });
            voteChange = -1;
            if (userHasUpvoted) {
                // User is changing from upvote to downvote
                batch.update(discussionRef, { upvoters: arrayRemove(userId) });
                voteChange = -2; // -1 for removing upvote, -1 for adding downvote
            }
        }
    }

    if (voteChange !== 0) {
        batch.update(discussionRef, { votes: increment(voteChange) });
    }

    await batch.commit();
}


// Teacher Application Functions
export async function createTeacherApplication(application: Omit<TeacherApplication, 'id' | 'createdAt'>): Promise<string> {
    const applicationsCol = collection(db, 'applications');
    const newApplicationData = {
        ...application,
        createdAt: serverTimestamp(),
    };
    const docRef = await addDoc(applicationsCol, newApplicationData);
    return docRef.id;
}


// Shop Functions
export async function purchaseItem(userId: string, itemId: string, itemPrice: number): Promise<void> {
    const userRef = doc(db, 'users', userId);
    
    try {
        await runTransaction(db, async (transaction) => {
            const userDoc = await transaction.get(userRef);
            if (!userDoc.exists()) {
                throw new Error("User not found.");
            }

            const userData = userDoc.data();
            const currentStudyBucks = userData.studyBucks || 0;

            if (currentStudyBucks < itemPrice) {
                throw new Error("Not enough StudyBucks to purchase this item.");
            }
            
            const inventory = userData.inventory || [];
            if (inventory.includes(itemId)) {
                throw new Error("You already own this item.");
            }

            transaction.update(userRef, {
                studyBucks: increment(-itemPrice),
                inventory: arrayUnion(itemId)
            });
        });
    } catch (e: any) {
        console.error("Purchase transaction failed: ", e);
        // Re-throw the specific error message to be displayed to the user
        throw e;
    }
}
