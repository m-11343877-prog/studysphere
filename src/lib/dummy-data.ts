
import type { User, Post, Comment, Discussion, DiscussionMessage } from './types';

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

const dummyTeachers: User[] = [
    {
        id: 'teacher-1',
        name: 'Fatimah Binti Abdullah',
        displayName: 'Cikgu Fatimah',
        email: 'fatimah@example.com',
        avatarUrl: 'https://picsum.photos/seed/teacher1/200/200',
        role: 'teacher',
        points: 1250,
        school: 'SMK Taman Indah',
        aboutMe: 'Passionate Science teacher with 10 years of experience. Loves finding creative ways to make learning fun and accessible for all students.',
    },
    {
        id: 'teacher-2',
        name: 'Tan Wei Ling',
        displayName: 'Mr. Tan',
        email: 'wl.tan@example.com',
        avatarUrl: 'https://picsum.photos/seed/teacher2/200/200',
        role: 'teacher',
        points: 980,
        school: 'SMJK Chung Hwa',
        aboutMe: 'Mathematics educator focused on building strong problem-solving skills. Believer in practice and perseverance.',
    },
    {
        id: 'teacher-3',
        name: 'Rajesh Kumar',
        displayName: 'Mr. Rajesh',
        email: 'rajesh.kumar@example.com',
        avatarUrl: 'https://picsum.photos/seed/teacher3/200/200',
        role: 'teacher',
        points: 1520,
        school: 'SMK Seri Mutiara',
        aboutMe: 'History and Geography enthusiast. I aim to bring stories from the past and the world to life in my classroom.',
    },
    {
        id: 'teacher-4',
        name: 'Siti Aisyah',
        displayName: 'Cikgu Aisyah',
        email: 'aisyah.s@example.com',
        avatarUrl: 'https://picsum.photos/seed/teacher4/200/200',
        role: 'teacher',
        points: 850,
        school: 'Sekolah Menengah Sains Hulu Selangor',
        aboutMe: 'Chemistry teacher who loves conducting experiments and seeing the spark of curiosity in my students\' eyes.',
    },
    {
        id: 'teacher-5',
        name: 'David Chen',
        displayName: 'Mr. David',
        email: 'david.chen@example.com',
        avatarUrl: 'https://picsum.photos/seed/teacher5/200/200',
        role: 'teacher',
        points: 1100,
        school: 'Sri KDU International School',
        aboutMe: 'English Literature teacher. I enjoy exploring classic novels and contemporary poetry with my students.',
    },
    {
        id: 'teacher-6',
        name: 'Nurul Huda',
        displayName: 'Cikgu Huda',
        email: 'nurulh@example.com',
        avatarUrl: 'https://picsum.photos/seed/teacher6/200/200',
        role: 'teacher',
        points: 1340,
        school: 'SMK Aminuddin Baki',
        aboutMe: 'Advocate for project-based learning and integrating technology in the classroom. Specializes in Biology.',
    },
];

const dummyStudents: User[] = [
    {
        id: 'student-1',
        name: 'Ahmad bin Ibrahim',
        displayName: 'Ahmad I.',
        email: 'ahmad.i@moe-dl.edu.my',
        avatarUrl: 'https://picsum.photos/seed/student1/200/200',
        role: 'student',
        points: 550,
        school: 'SMK Taman Indah',
        aboutMe: 'Form 5 student, aspiring engineer. I enjoy Physics and Add Maths.',
    },
    {
        id: 'student-2',
        name: 'Lee Mei Xin',
        displayName: 'Mei Xin',
        email: 'meixin.lee@moe-dl.edu.my',
        avatarUrl: 'https://picsum.photos/seed/student2/200/200',
        role: 'student',
        points: 720,
        school: 'SMJK Chung Hwa',
        aboutMe: 'I love Biology and participating in science fairs. My dream is to become a doctor.',
    },
    {
        id: 'student-3',
        name: 'Priya Devi',
        displayName: 'Priya',
        email: 'priya.d@moe-dl.edu.my',
        avatarUrl: 'https://picsum.photos/seed/student3/200/200',
        role: 'student',
        points: 480,
        school: 'SMK Seri Mutiara',
        aboutMe: 'Passionate about debate and public speaking. English and History are my favorite subjects.',
    },
    {
        id: 'student-4',
        name: 'Muhammad Alif',
        displayName: 'Alif',
        email: 'alif.m@moe-dl.edu.my',
        avatarUrl: 'https://picsum.photos/seed/student4/200/200',
        role: 'student',
        points: 810,
        school: 'SMK Aminuddin Baki',
        aboutMe: 'Future programmer. I like solving complex math problems and learning about new technologies.',
    },
    {
        id: 'student-5',
        name: 'Chloe Lim',
        displayName: 'Chloe',
        email: 'chloe.lim@moe-dl.edu.my',
        avatarUrl: 'https://picsum.photos/seed/student5/200/200',
        role: 'student',
        points: 620,
        school: 'Sri KDU International School',
        aboutMe: 'Art and design enthusiast. I believe creativity is as important as any other subject.',
    },
    {
        id: 'student-6',
        name: 'Amirul Hakim',
        displayName: 'Amirul',
        email: 'amirul.h@moe-dl.edu.my',
        avatarUrl: 'https://picsum.photos/seed/student6/200/200',
        role: 'student',
        points: 390,
        school: 'SMK Taman Indah',
        aboutMe: 'Loves sports and being active. Trying to balance my studies and my passion for football.',
    },
    {
        id: 'student-7',
        name: 'Siti Nurhaliza',
        displayName: 'Siti',
        email: 'siti.n@moe-dl.edu.my',
        avatarUrl: 'https://picsum.photos/seed/student7/200/200',
        role: 'student',
        points: 950,
        school: 'Sekolah Menengah Sains Hulu Selangor',
        aboutMe: 'Top scorer in Chemistry. I enjoy helping my friends understand difficult concepts.',
    },
    {
        id: 'student-8',
        name: 'Ganesh Rao',
        displayName: 'Ganesh',
        email: 'ganesh.r@moe-dl.edu.my',
        avatarUrl: 'https://picsum.photos/seed/student8/200/200',
        role: 'student',
        points: 410,
        school: 'SMK Seri Mutiara',
        aboutMe: 'Member of the school band. Music is my passion, but I am also working hard on my academics.',
    },
    {
        id: 'student-9',
        name: 'Isabelle Wong',
        displayName: 'Isabelle',
        email: 'isabelle.wong@moe-dl.edu.my',
        avatarUrl: 'https://picsum.photos/seed/student9/200/200',
        role: 'student',
        points: 680,
        school: 'SMJK Chung Hwa',
        aboutMe: 'I enjoy writing short stories and poems. Bahasa Melayu and English are my best subjects.',
    },
    {
        id: 'student-10',
        name: 'Zafirah binti Rosli',
        displayName: 'Zafirah',
        email: 'zafirah.r@moe-dl.edu.my',
        avatarUrl: 'https://picsum.photos/seed/student10/200/200',
        role: 'student',
        points: 750,
        school: 'SMK Aminuddin Baki',
        aboutMe: 'Librarian and bookworm. I love discovering new facts, especially from historical texts.',
    },
];

export let dummyUsers: User[] = [systemUser, ...dummyTeachers, ...dummyStudents];

export const dummyComments: Comment[] = [
  {
    id: 'c1',
    author: dummyTeachers[0],
    createdAt: '2 days ago',
    text: 'This is a great starting point. Can we elaborate on the types of questions that work best?',
  },
  {
    id: 'c2',
    author: dummyTeachers[1],
    createdAt: '1 day ago',
    text: 'I agree! I have tried this in my class and the engagement was amazing. I used open-ended questions to spark more discussion.',
  },
];

export const dummyPosts: Post[] = [
  {
    id: 'p1',
    title: 'Gamified Quizzes for Active Learning',
    author: dummyTeachers[2],
    authorId: dummyTeachers[2].id,
    createdAt: '2024-07-28T10:00:00Z',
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
    id: 'p2',
    title: 'The Water Cycle Explained',
    author: dummyTeachers[3],
    authorId: dummyTeachers[3].id,
    createdAt: '2024-07-29T11:00:00Z',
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
    id: 'p3',
    title: 'Interactive Learning through Storytelling',
    author: dummyTeachers[0],
    authorId: dummyTeachers[0].id,
    createdAt: '2024-07-25T14:00:00Z',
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


const discussionMessages: DiscussionMessage[] = [
    {id: 'm1', author: dummyStudents[0], createdAt: '2 days ago', text: 'Does anyone have a good mind map for the key themes in Sejarah Paper 3?'},
    {id: 'm2', author: dummyStudents[1], createdAt: '2 days ago', text: 'I have one from last year, let me find it and I will upload it here.'},
    {id: 'm3', author: dummyStudents[0], createdAt: '1 day ago', text: 'That would be amazing, thank you!'},
    {id: 'm4', author: dummyStudents[2], createdAt: '3 days ago', text: 'Looking for a reliable online calculator for Add Maths. Any suggestions?'},
    {id: 'm5', author: dummyTeachers[1], createdAt: '3 days ago', text: 'I use Desmos, it\'s great for graphing functions.'},
    {id: 'm6', author: dummyStudents[3], createdAt: '2 days ago', text: 'Symbolab is also great for step-by-step solutions.'},
    {id: 'm7', author: dummyStudents[2], createdAt: '1 day ago', text: 'Thanks! I will check both out.'},
];

export const dummyDiscussions: Discussion[] = [
    {
        id: 'd1',
        title: 'Tips for SPM Physics Paper 2',
        author: dummyTeachers[0],
        createdAt: '3 days ago',
        lastActivity: '1 day ago',
        messageCount: 3,
        messages: discussionMessages.slice(0,3),
        category: 'SPM Prep'
    },
    {
        id: 'd2',
        title: 'Best resources for learning Additional Mathematics?',
        author: dummyStudents[2],
        createdAt: '4 days ago',
        lastActivity: '1 day ago',
        messageCount: 4,
        messages: discussionMessages.slice(3),
        category: 'Resource Sharing'
    },
];

    