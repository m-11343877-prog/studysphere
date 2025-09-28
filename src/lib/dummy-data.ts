import type { User, Post, Comment, Discussion, DiscussionMessage } from './types';

// Replace picsum with more illustrative, cartoon-style images
const getIllustrativeImageUrl = (seed: string, width: number = 600, height: number = 400) => {
    // Using a placeholder service that allows for simple illustrations
    // This is a conceptual example. In a real scenario, you'd use actual illustration URLs.
    const illustrations: { [key: string]: string } = {
        'post1': 'https://i.pinimg.com/564x/b6/a8/1c/b6a81c1c4f5e30575b952f47c3f3b1b6.jpg', // Gamified learning
        'post2': 'https://i.pinimg.com/564x/c7/a4/82/c7a482f342e0084478330b6dbock888c3a.jpg', // Water cycle
        'post3': 'https://i.pinimg.com/564x/a4/0c/33/a40c33a92a09374005b8b9815b80362f.jpg', // Interactive learning
        'post4': 'https://i.pinimg.com/564x/d7/a7/3c/d7a73c09b5c2d3345d315993630a99e0.jpg', // Programming
        'post5': 'https://i.pinimg.com/564x/6c/3a/b9/6c3ab98b67f4a2d815f9b4566c3c54d3.jpg', // History
        'post6': 'https://i.pinimg.com/564x/f0/6b/9b/f06b9b1e9b2b5f7b0b2e1b1e1b1e1b1e.jpg', // Photosynthesis
    };
    return illustrations[seed] || `https://picsum.photos/seed/${seed}/${width}/${height}`;
};


export let dummyUsers: User[] = [
  { id: 'user-1', name: 'Ahmad Farid', displayName: 'Cikgu Ahmad', email: 'ahmad@gmail.com', avatarUrl: 'https://picsum.photos/seed/user1/200/200', role: 'teacher', points: 1250, school: 'SMK Taman Indah', aboutMe: 'Passionate Science teacher from SMK Taman Indah. Focused on making learning interactive and fun. Always looking for new ways to engage students.' },
  { id: 'user-2', name: 'Siti Nurhaliza', displayName: 'Siti', email: 'siti@moe-dl.edu.my', avatarUrl: 'https://picsum.photos/seed/user2/200/200', role: 'student', points: 800, school: 'SMK Seri Bintang', aboutMe: 'Form 5 student who loves Biology. Trying my best for SPM!'},
  { id: 'user-3', name: 'Lee Wei', displayName: 'Mr. Lee', email: 'lee@gmail.com', avatarUrl: 'https://picsum.photos/seed/user3/200/200', role: 'teacher', points: 950, school: 'SMJK Confucian', aboutMe: 'Mathematics teacher with 10 years of experience. Believes that every student can excel with the right guidance.'},
  { id: 'user-4', name: 'Priya Sharma', displayName: 'Priya', email: 'priya@moe-dl.edu.my', avatarUrl: 'https://picsum.photos/seed/user4/200/200', role: 'student', points: 600, school: 'SMK Assunta', aboutMe: 'Loves coding and building fun projects. Active in the school\'s robotics club.'},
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
    content: '### 📌 Apa itu Gamified Quizzes?\n“Gamified Quizzes” bermaksud **kuiz pembelajaran yang dijadikan seperti permainan**.\nContohnya, soalan dibentangkan dalam bentuk *game* di skrin (guna aplikasi seperti **Kahoot!**, **Quizizz**, atau **Quizlet Live**) di mana murid boleh jawab dengan cepat dan dapat markah serta kedudukan ranking secara *real-time*.\n\n### 🌟 KELEBIHAN GAMIFIED QUIZZES\n1. **Menarik minat pelajar** – sebab ada elemen pertandingan dan grafik berwarna-warni.\n2. **Meningkatkan penglibatan** – murid lebih aktif sebab nak bersaing dengan kawan-kawan.\n3. **Mudah ingat pelajaran** – soalan berbentuk permainan bantu mengulang kaji sambil seronok.\n4. **Maklum balas segera** – pelajar tahu terus jawapan betul/salah.\n5. **Menggalakkan kerjasama** – kalau main dalam kumpulan, pelajar belajar bekerjasama.\n\n### 🛠️ CARA NAK GUNA\n1. **Pilih platform** – contohnya **Kahoot!**, **Quizizz** atau **Quizlet Live**.\n2. **Bina kuiz** – masukkan soalan (MCQ, betul/salah, padanan).\n3. **Share kod game** – murid masuk pakai kod di handphone/laptop.\n4. **Main & jawab** – pelajar jawab soalan secara live.',
    subject: 'Science',
    gradeLevel: 'Form 4',
    type: 'method',
    comments: dummyComments,
    likesCount: 128,
    imageUrl: getIllustrativeImageUrl('post1'),
    imageHint: 'classroom education game'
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
    imageUrl: getIllustrativeImageUrl('post2'),
    imageHint: 'nature water sun cloud'
  },
  {
    id: 'post-3',
    title: 'Interactive Learning through Storytelling',
    author: dummyUsers[2],
    createdAt: '5 days ago',
    content: 'Mathematics sering dianggap subjek yang sukar dan abstrak oleh ramai pelajar. Namun, dengan kaedah pengajaran yang betul, konsep-konsep yang kompleks boleh menjadi lebih mudah difahami, menyeronokkan, dan meninggalkan kesan jangka panjang. Salah satu pendekatan yang terbukti berkesan ialah interactive learning melalui storytelling.\n🎯 Apa Itu Storytelling dalam Matematik?\nStorytelling bukan sekadar bercerita. Dalam konteks Matematik, ia bermaksud menyampaikan konsep melalui naratif yang menarik, contohnya menggunakan situasi harian atau cerita kreatif yang relevan dengan topik.\nContohnya, topik segi tiga boleh diajar melalui cerita “Seorang jurutera sedang membina jambatan dan perlu memastikan struktur segi tiga yang kukuh untuk keselamatan”. Dengan cara ini, pelajar bukan sahaja menghafal formula, tetapi memahami fungsi dan kepentingan konsep itu dalam dunia sebenar.\n🧑‍🤝‍🧑 Peer-to-Peer Teaching\nKaedah storytelling akan lebih berkesan apabila digabungkan dengan peer-to-peer teaching. Dalam kaedah ini, murid bukan sahaja belajar daripada guru, tetapi juga belajar untuk mengajar rakan sekelas mereka.\nKelebihan peer-to-peer:\nMenguatkan pemahaman sendiri apabila perlu terangkan konsep kepada orang lain.\nMeningkatkan keyakinan diri.\nMembina kemahiran komunikasi dan kerjasama.\nSebagai contoh, seorang pelajar boleh membentangkan cerita tentang “Jambatan Segi Tiga” kepada kumpulan kecil. Rakan-rakan boleh bertanya, memberi idea, atau mencadangkan alternatif. Proses ini menjadikan pembelajaran lebih interactive dan student-centered.\n💬 Ruang Perbincangan & Interaksi\nDi StudySphere, setiap post menyediakan ruang komen: “Join the conversation”. Fungsi ini membolehkan murid atau guru bertanya soalan, berkongsi pengalaman, atau menambah idea.\nRuang perbincangan ini penting kerana:\nMenjadikan ilmu dua hala, bukan sekadar baca sahaja.\nMembolehkan pelajar belajar daripada perspektif rakan sebaya atau guru lain.\nMembantu guru memahami cabaran pelajar dan menyesuaikan kaedah pengajaran.',
    subject: 'Mathematics',
    gradeLevel: 'Form 5',
    type: 'method',
    comments: [],
    likesCount: 210,
    imageUrl: getIllustrativeImageUrl('post3'),
    imageHint: 'students learning cute'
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
    imageUrl: getIllustrativeImageUrl('post4'),
    imageHint: 'coding computer'
  },
   {
    id: 'post-5',
    title: 'Flipped Classroom in History',
    author: dummyUsers[0],
    createdAt: '1 week ago',
    content: 'Subjek Sejarah sering dilihat sebagai hafalan fakta dan tarikh semata-mata. Namun, dengan kaedah Flipped Classroom, pembelajaran Sejarah boleh menjadi lebih menarik, interaktif, dan membina kemahiran berfikir aras tinggi.\n## 📖 Apa Itu Flipped Classroom?\nFlipped Classroom ialah pendekatan pembelajaran di mana murid belajar isi kandungan utama di rumah (melalui video, artikel, nota digital), dan masa kelas digunakan untuk aktiviti interaktif seperti diskusi, kuiz, debat, atau projek kumpulan.\nDengan cara ini, murid datang ke kelas sudah mempunyai gambaran asas tentang topik. Masa di kelas tidak lagi dihabiskan untuk lecture, sebaliknya fokus pada pemahaman mendalam dan aplikasi.\n*Contoh pelaksanaan:*\n*Dalam kelas:*\nGuru membahagikan murid kepada kumpulan kecil.\nSetiap kumpulan berbincang tentang kesan positif/negatif perjanjian tersebut.\nMurid membentangkan hasil perbincangan dan ada yang buat peta minda',
    subject: 'History',
    gradeLevel: 'Form 2',
    type: 'method',
    comments: [],
    likesCount: 98,
    imageUrl: getIllustrativeImageUrl('post5'),
    imageHint: 'library books history'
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
    imageUrl: getIllustrativeImageUrl('post6'),
    imageHint: 'plant leaf nature'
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
