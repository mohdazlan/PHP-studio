/**
 * curriculum.js
 * Single source of truth for the full navigation tree.
 * Each topic contains an ordered list of lessons.
 * lessonType: 'concept' = concept cards + quiz (T1, T5)
 *             'exercise' = Head First exercise set (T2–T4)
 */

export const curriculum = [
  {
    id: '1',
    slug: 'topic/1',
    number: '1.0',
    title: 'Advanced Web Development Concepts',
    weeks: 'W1–W2',
    lessonType: 'concept',
    description:
      'Understand the architecture of the modern web — front-end, back-end, full-stack, MVC, and your development environment.',
    lessons: [
      {
        slug: 'front-end-vs-back-end',
        title: 'Front-End vs Back-End vs Full Stack',
        lessonType: 'concept',
      },
      {
        slug: 'client-server-architecture',
        title: 'Client-Server Architecture & Request/Response Cycle',
        lessonType: 'concept',
      },
      {
        slug: 'mvc-pattern',
        title: 'MVC Pattern & Best Practices',
        lessonType: 'concept',
      },
      {
        slug: 'file-and-folder-naming',
        title: 'File & Folder Naming Conventions',
        lessonType: 'concept',
      },
      {
        slug: 'dev-environment-setup',
        title: 'Advanced Development Environment Setup',
        lessonType: 'concept',
      },
    ],
  },
  {
    id: '2',
    slug: 'topic/2',
    number: '2.0',
    title: 'Server-Side Development with PHP',
    weeks: 'W2–W4',
    lessonType: 'exercise',
    description:
      'Master procedural PHP through hands-on exercises — all built around a Student Management System portal. Each lesson scaffolds the next.',
    lessons: [
      {
        slug: 'php-syntax-fundamentals',
        title: 'PHP Syntax & Variables',
        lessonType: 'exercise',
      },
      {
        slug: 'control-flow-functions',
        title: 'Control Flow & Loops',
        lessonType: 'exercise',
      },
      {
        slug: 'functions',
        title: 'Functions, Arguments & Return Values',
        lessonType: 'exercise',
      },
      {
        slug: 'arrays',
        title: 'Arrays — Numeric, Associative & Multidimensional',
        lessonType: 'exercise',
      },
      {
        slug: 'forms-and-superglobals',
        title: 'Forms & Superglobals',
        lessonType: 'exercise',
      },
      {
        slug: 'modular-coding-and-reusability',
        title: 'Modular Coding & Reusability',
        lessonType: 'exercise',
      },
      {
        slug: 'sessions-and-cookies',
        title: 'Sessions & Cookies',
        lessonType: 'exercise',
      },
      {
        slug: 'secure-coding',
        title: 'Secure Coding Practices',
        lessonType: 'exercise',
      },
    ],
  },
  {
    id: '3',
    slug: 'topic/3',
    number: '3.0',
    title: 'Database Integration with MySQL',
    weeks: 'W5–W7',
    lessonType: 'exercise',
    description:
      'Design databases, connect PHP to MySQL with mysqli, perform CRUD operations, and use prepared statements to prevent SQL injection.',
    lessons: [
      {
        slug: 'database-design-setup',
        title: 'Database Design & Setup',
        lessonType: 'exercise',
      },
      {
        slug: 'crud-with-php',
        title: 'CRUD Operations with PHP',
        lessonType: 'exercise',
      },
      {
        slug: 'advanced-db-features',
        title: 'Advanced Database Features',
        lessonType: 'exercise',
      },
    ],
  },
  {
    id: '4',
    slug: 'topic/4',
    number: '4.0',
    title: 'Building Dynamic Web Applications',
    weeks: 'W8–W12',
    lessonType: 'exercise',
    description:
      'Build multi-page PHP applications with user authentication, form validation, and integrated front-end/back-end layers.',
    lessons: [
      {
        slug: 'user-authentication',
        title: 'User Authentication & Authorization',
        lessonType: 'exercise',
      },
      {
        slug: 'frontend-backend-integration',
        title: 'Integration of Front-End & Back-End',
        lessonType: 'exercise',
      },
      {
        slug: 'form-processing-validation',
        title: 'Form Processing and Validation',
        lessonType: 'exercise',
      },
      {
        slug: 'multi-page-application',
        title: 'Multi-Page Application Development',
        lessonType: 'exercise',
      },
    ],
  },
  {
    id: '5',
    slug: 'topic/5',
    number: '5.0',
    title: 'Advanced Features, AJAX & Deployment',
    weeks: 'W12–W14',
    lessonType: 'concept',
    description:
      'Explore AJAX for async communication, file handling and upload, then deploy your application with version control.',
    lessons: [
      {
        slug: 'ajax-development',
        title: 'AJAX Development',
        lessonType: 'concept',
      },
      {
        slug: 'file-handling-upload',
        title: 'File Handling & Upload',
        lessonType: 'concept',
      },
      {
        slug: 'deployment-version-control',
        title: 'Deployment & Version Control',
        lessonType: 'concept',
      },
    ],
  },
];

/** Flat map of topicId/lessonSlug → lesson for quick lookup */
export const lessonMap = curriculum.reduce((map, topic) => {
  topic.lessons.forEach((lesson) => {
    map[`${topic.id}/${lesson.slug}`] = { ...lesson, topicId: topic.id, topicNumber: topic.number, topicTitle: topic.title };
  });
  return map;
}, {});

/** All lesson keys in order, used for sequential unlock checks */
export const orderedLessonKeys = curriculum.flatMap((topic) =>
  topic.lessons.map((lesson) => `${topic.id}/${lesson.slug}`)
);
