import type { User, Post, Comment, Discussion, DiscussionMessage } from './types';
import { Timestamp } from 'firebase/firestore';

// This file is now primarily for seeding the database.
// The application will fetch data from Firestore directly.

const getIllustrativeImageUrl = (seed: string, width: number = 600, height: number = 400) => {
    const illustrations: { [key: string]: string } = {
        'post1': 'https://i.pinimg.com/564x/b6/a8/1c/b6a81c1c4f5e30575b952f47c3f3b1b6.jpg',
        'post2': 'https://i.pinimg.com/564x/c7/a4/82/c7a482f342e0084478330b6db888c3a.jpg',
        'post3': 'https://i.pinimg.com/564x/a4/0c/33/a40c33a92a09374005b8b9815b80362f.jpg',
        'post4': 'https://i.pinimg.com/564x/d7/a7/3c/d7a73c09b5c2d3345d315993630a99e0.jpg',
        'post5': 'https://i.pinimg.com/564x/6c/3a/b9/6c3ab98b67f4a2d815f9b4566c3c54d3.jpg',
        'post6': 'https://i.pinimg.com/564x/f0/6b/9b/f06b9b1e9b2b5f7b0b2e1b1e1b1e1b1e.jpg',
    };
    return illustrations[seed] || `https://picsum.photos/seed/${seed}/${width}/${height}`;
};

export const systemUser: User = { 
  id: 'system-admin', 
  name: 'StudySphere Admin', 
  displayName: 'StudySphere Admin', 
  email: 'admin@studysphere.com', 
  avatarUrl: 'https://picsum.photos/seed/admin/200/200', 
  role: 'teacher', 
  points: 0, 
  school: 'StudySphere Platform',
  aboutMe: 'The official system account for initial content and announcements.'
};

export const initialPosts: Omit<Post, 'id'>[] = [
  {
    title: 'Gamified Quizzes for Active Learning',
    author: systemUser,
    authorId: systemUser.id,
    createdAt: Timestamp.fromDate(new Date('2024-07-28T10:00:00Z')),
    content: '### 📌 Apa itu Gamified Quizzes?\n“Gamified Quizzes” bermaksud **kuiz pembelajaran yang dijadikan seperti permainan**.\nContohnya, soalan dibentangkan dalam bentuk *game* di skrin (guna aplikasi seperti **Kahoot!**, **Quizizz**, atau **Quizlet Live**) di mana murid boleh jawab dengan cepat dan dapat markah serta kedudukan ranking secara *real-time*.\n\n### 🌟 KELEBIHAN GAMIFIED QUIZZES\n1. **Menarik minat pelajar** – sebab ada elemen pertandingan dan grafik berwarna-warni.\n2. **Meningkatkan penglibatan** – murid lebih aktif sebab nak bersaing dengan kawan-kawan.\n3. **Mudah ingat pelajaran** – soalan berbentuk permainan bantu mengulang kaji sambil seronok.\n4. **Maklum balas segera** – pelajar tahu terus jawapan betul/salah.\n5. **Menggalakkan kerjasama** – kalau main dalam kumpulan, pelajar belajar bekerjasama.\n\n### 🛠️ CARA NAK GUNA\n1. **Pilih platform** – contohnya **Kahoot!**, **Quizizz** atau **Quizlet Live**.\n2. **Bina kuiz** – masukkan soalan (MCQ, betul/salah, padanan).\n3. **Share kod game** – murid masuk pakai kod di handphone/laptop.\n4. **Main & jawab** – pelajar jawab soalan secara live.',
    subject: 'Science',
    gradeLevel: 'Form 4',
    type: 'method',
    comments: [],
    likesCount: 128,
    imageUrl: getIllustrativeImageUrl('post1'),
    imageHint: 'classroom education game'
  },
  {
    title: 'The Water Cycle Explained',
    author: systemUser,
    authorId: systemUser.id,
    createdAt: Timestamp.fromDate(new Date('2024-07-29T11:00:00Z')),
    content: 'A summary of the water cycle, including evaporation, condensation, precipitation, and collection. Includes a helpful diagram and links to further reading.',
    subject: 'Geography',
    gradeLevel: 'Form 1',
    type: 'knowledge',
    comments: [],
    likesCount: 72,
    imageUrl: getIllustrativeImageUrl('post2'),
    imageHint: 'nature water sun cloud'
  },
  {
    title: 'Interactive Learning through Storytelling',
    author: systemUser,
    authorId: systemUser.id,
    createdAt: Timestamp.fromDate(new Date('2024-07-25T14:00:00Z')),
    content: 'Mathematics sering dianggap subjek yang sukar dan abstrak oleh ramai pelajar. Namun, dengan kaedah pengajaran yang betul, konsep-konsep yang kompleks boleh menjadi lebih mudah difahami, menyeronokkan, dan meninggalkan kesan jangka panjang. Salah satu pendekatan yang terbukti berkesan ialah interactive learning melalui storytelling.\n🎯 Apa Itu Storytelling dalam Matematik?\nStorytelling bukan sekadar bercerita. Dalam konteks Matematik, ia bermaksud menyampaikan konsep melalui naratif yang menarik, contohnya menggunakan situasi harian atau cerita kreatif yang relevan dengan topik.\nContohnya, topik segi tiga boleh diajar melalui cerita “Seorang jurutera sedang membina jambatan dan perlu memastikan struktur segi tiga yang kukuh untuk keselamatan”. Dengan cara ini, pelajar bukan sahaja menghafal formula, tetapi memahami fungsi dan kepentingan konsep itu dalam dunia sebenar.\n🧑‍🤝‍🧑 Peer-to-Peer Teaching\nKaedah storytelling akan lebih berkesan apabila digabungkan dengan peer-to-peer teaching. Dalam kaedah ini, murid bukan sahaja belajar daripada guru, tetapi juga belajar untuk mengajar rakan sekelas mereka.\nKelebihan peer-to-peer:\nMenguatkan pemahaman sendiri apabila perlu terangkan konsep kepada orang lain.\nMeningkatkan keyakinan diri.\nMembina kemahiran komunikasi dan kerjasama.\nSebagai contoh, seorang pelajar boleh membentangkan cerita tentang “Jambatan Segi Tiga” kepada kumpulan kecil. Rakan-rakan boleh bertanya, memberi idea, atau mencadangkan alternatif. Proses ini menjadikan pembelajaran lebih interactive dan student-centered.\n💬 Ruang Perbincangan & Interaksi\nDi StudySphere, setiap post menyediakan ruang komen: “Join the conversation”. Fungsi ini membolehkan murid atau guru bertanya soalan, berkongsi pengalaman, atau menambah idea.\nRuang perbincangan ini penting kerana:\nMenjadikan ilmu dua hala, bukan sekadar baca sahaja.\nMembolehkan pelajar belajar daripada perspektif rakan sebaya atau guru lain.\nMembantu guru memahami cabaran pelajar dan menyesuaikan kaedah pengajaran.',
    subject: 'Mathematics',
    gradeLevel: 'Form 5',
    type: 'method',
    comments: [],
    likesCount: 210,
    imageUrl: getIllustrativeImageUrl('post3'),
    imageHint: 'students learning cute'
  },
];


export const initialDiscussions: Omit<Discussion, 'id'>[] = [
    {
        title: 'Tips for SPM Physics Paper 2',
        author: systemUser,
        authorId: systemUser.id,
        createdAt: Timestamp.fromDate(new Date('2024-07-29T09:00:00Z')),
        lastActivity: Timestamp.fromDate(new Date('2024-07-30T12:00:00Z')),
        messageCount: 3,
        category: 'SPM Prep'
    },
    {
        title: 'Best resources for learning Additional Mathematics?',
        author: systemUser,
        authorId: systemUser.id,
        createdAt: Timestamp.fromDate(new Date('2024-07-27T18:00:00Z')),
        lastActivity: Timestamp.fromDate(new Date('2024-07-29T15:00:00Z')),
        messageCount: 5,
        category: 'Resource Sharing'
    },
];
