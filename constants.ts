import { NavLink, Member, Event, Project, Resource, Experiment, Competition, HallOfFameMember, QuizQuestion } from './types';

export const NAV_LINKS: NavLink[] = [
  { label: 'الرئيسية', path: '/' },
  { label: 'من نحن', path: '/about' },
  { label: 'الأخبار والفعاليات', path: '/events' },
  { label: 'المشاريع', path: '/projects' },
  { label: 'المكتبة', path: '/resources' },
  { label: 'التجارب', path: '/experiments' },
  { label: 'المسابقات', path: '/competitions' },
  { label: 'لوحة الشرف', path: '/hall-of-fame' },
  // FIX: Add navigation link for the Quiz page.
  { label: 'اختبر معلوماتك', path: '/quiz' },
  { label: 'اتصل بنا', path: '/contact' },
];

export const MEMBERS: Member[] = [
  { name: 'أ. غالب النخيلي', role: 'مشرف النادي', imageUrl: 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQEAYABgAAD/4QAiRXhpZgAATU0AKgAAAAgAAQESAAMAAAABAAEAAAAAAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAHMAcwDASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwD9U6KKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooA//Z' },
];

export const EVENTS: Event[] = [
  {
    id: 1,
    title: 'مشاركة النادي في فعالية علمية',
    description: 'مقتطفات من مشاركة أعضاء النادي العلمي في إحدى الفعاليات الهامة.',
    videoUrl: 'https://www.instagram.com/reel/DI_y28XMEuA/',
  },
  {
    id: 2,
    title: 'ورشة عمل تفاعلية',
    description: 'لقطات من ورشة عمل أقامها النادي لتعزيز المهارات العملية للطلاب.',
    videoUrl: 'https://www.instagram.com/reel/DCMQRvpoQC1/',
  },
];

export const PROJECTS: Project[] = [
    // المحتوى سيتم إضافته لاحقاً
];

export const RESOURCES: Resource[] = [
    // المحتوى سيتم إضافته لاحقاً
];

export const EXPERIMENTS: Experiment[] = [
    // المحتوى سيتم إضافته لاحقاً
];

export const COMPETITIONS: Competition[] = [
    // المحتوى سيتم إضافته لاحقاً
];

export const HALL_OF_FAME: HallOfFameMember[] = [
    // المحتوى سيتم إضافته لاحقاً
];

// FIX: Define and export QUIZ_QUESTIONS to resolve the import error.
export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    question: 'ما هو الكوكب الأقرب إلى الشمس؟',
    options: ['الأرض', 'المريخ', 'عطارد', 'الزهرة'],
    correctAnswer: 'عطارد',
  },
  {
    question: 'ما هو الغاز الذي يشكل معظم غلاف الأرض الجوي؟',
    options: ['الأكسجين', 'النيتروجين', 'ثاني أكسيد الكربون', 'الهيدروجين'],
    correctAnswer: 'النيتروجين',
  },
  {
    question: 'ما هي العملية التي تستخدمها النباتات لتحويل ضوء الشمس إلى طاقة؟',
    options: ['التنفس', 'النتح', 'التمثيل الضوئي', 'الامتصاص'],
    correctAnswer: 'التمثيل الضوئي',
  },
  {
    question: 'ما هو رمز عنصر الذهب في الجدول الدوري؟',
    options: ['Ag', 'Au', 'Fe', 'Pb'],
    correctAnswer: 'Au',
  },
  {
    question: 'من هو العالم الذي طور نظرية النسبية؟',
    options: ['إسحاق نيوتن', 'غاليليو غاليلي', 'ألبرت أينشتاين', 'ماري كوري'],
    correctAnswer: 'ألبرت أينشتاين',
  },
];
