import { initializeApp } from 'firebase/app';
import { getFirestore, collection, writeBatch, doc, serverTimestamp } from 'firebase/firestore';
import { dummyPosts, dummyDiscussions, systemUser } from '../lib/dummy-data';

// IMPORTANT: Replace with your actual Firebase project configuration
const firebaseConfig = {
  apiKey: "AIzaSyCMsmIyoDFMrIpEObZEBa0IPvDqwcyp34c",
  authDomain: "studysphere-411b2.firebaseapp.com",
  projectId: "studysphere-411b2",
  storageBucket: "studysphere-411b2.firebasestorage.app",
  messagingSenderId: "876125431081",
  appId: "1:876125431081:web:1338ae715bc8b9bc880338",
  measurementId: "G-2C7HSKDXK1"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

async function seedDatabase() {
  console.log('Starting to seed database...');
  const batch = writeBatch(db);

  // Seed system user
  const userRef = doc(db, 'users', systemUser.id);
  batch.set(userRef, systemUser);
  console.log('Added system user to batch.');

  // Seed posts
  dummyPosts.forEach(post => {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { id, author, comments, createdAt, ...postData } = post;
    const postRef = doc(db, 'posts', id);
    batch.set(postRef, {
      ...postData,
      createdAt: serverTimestamp(), // Use server timestamp for creation
    });
    console.log(`Added post "${post.title}" to batch.`);
  });

  // Seed discussions
  dummyDiscussions.forEach(discussion => {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { id, author, messages, createdAt, lastActivity, ...discussionData } = discussion;
    const discussionRef = doc(db, 'discussions', id);
    batch.set(discussionRef, {
      ...discussionData,
      author,
      createdAt: serverTimestamp(),
      lastActivity: serverTimestamp(),
    });
    console.log(`Added discussion "${discussion.title}" to batch.`);

    // Seed discussion messages
    messages.forEach(message => {
        const {id: msgId, ...msgData} = message;
        const messageRef = doc(collection(discussionRef, 'messages'));
        batch.set(messageRef, {
            ...msgData,
            createdAt: serverTimestamp(),
        });
    });
     console.log(`Added ${messages.length} messages to discussion "${discussion.title}".`);
  });

  try {
    await batch.commit();
    console.log('Database seeded successfully!');
  } catch (error) {
    console.error('Error seeding database:', error);
  }
}

seedDatabase().then(() => {
    // The process will exit automatically when the script is done.
    // We explicitly call process.exit to ensure it terminates in all environments.
    process.exit(0);
}).catch(error => {
    console.error("Seeding failed with unhandled error:", error);
    process.exit(1);
});
