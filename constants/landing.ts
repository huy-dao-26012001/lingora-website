export interface ICoursePathway {
  id: "english" | "vietnamese";
  badge: string;
  title: string;
  description: string;
  highlights: string[];
  ctaLabel: string;
  image: string;
  imageAlt: string;
  modalTitle: string;
  modalSubtitle: string;
  modalDetails: string[];
}

export interface IFeatureItem {
  id: string;
  icon: "path" | "teachers" | "conversation" | "flexible" | "progress" | "culture";
  title: string;
  description: string;
}

export interface IStepItem {
  number: string;
  title: string;
  description: string;
}

export interface ITeacherItem {
  id: string;
  name: string;
  role: string;
  languages: string;
  bio: string;
  image: string;
  imageAlt: string;
}

export interface IArticleItem {
  id: string;
  category: string;
  title: string;
  excerpt: string;
  readTime: string;
  image: string;
  imageAlt: string;
  points: string[];
}

export interface IPricingPlan {
  id: "starter" | "standard" | "premium";
  badge: string;
  name: string;
  subtitle: string;
  price: string;
  unit: string;
  features: string[];
  ctaLabel: string;
  highlighted?: boolean;
}

export interface IFaqItem {
  id: string;
  question: string;
  answer: string;
}

export const HERO_CONTENT = {
  eyebrow: "ENGLISH & VIETNAMESE · REAL CONNECTIONS",
  title: "Learn a Language. Connect to a New World",
  description:
    "Master English or Vietnamese through real conversations, supportive teachers, and cultural moments designed around everyday life.",
  primaryCta: "Book a Free Trial",
  secondaryCta: "Explore Courses",
  welcomeText: "Different backgrounds. One shared language journey.",
  image: "/images/media-conversation.png",
  imageAlt: "A conversation worth starting at LINGORA",
  exchangeLeft: "Hello, world.",
  exchangeRight: "Xin chào, thế giới.",
};

export const SOCIAL_PROOF_CONTENT = {
  metrics: [
    { id: "students", value: "—", label: "Students welcomed" },
    { id: "teachers", value: "—", label: "Expert teachers" },
    { id: "satisfaction", value: "—", label: "Student satisfaction" },
    { id: "countries", value: "—", label: "Countries connected" },
  ],
  caption:
    "Our growing community, by the numbers. Figures are illustrative placeholders until live launch.",
};

export const LEARNING_JOURNEY_CONTENT = {
  eyebrow: "TWO LANGUAGES. LIMITLESS POSSIBILITIES.",
  title: "Choose Your Learning Journey",
  description: "A new language opens doors. Let’s find your pathway into natural conversation.",
  courses: [
    {
      id: "english",
      badge: "GLOBAL COMMUNICATION",
      title: "Learn English",
      description:
        "Build everyday fluency, workplace confidence, and natural pronunciation with guided conversation.",
      highlights: [
        "1-on-1 & small-group speaking sessions",
        "Practical business, travel & daily topics",
        "All CEFR levels welcome",
      ],
      ctaLabel: "Explore English",
      image: "/images/media-english.png",
      imageAlt: "English learning pathway at LINGORA",
      modalTitle: "A language for your world.",
      modalSubtitle: "English",
      modalDetails: [
        "Learn for work, study, travel, or everyday life with patient guidance.",
        "All levels welcome — from first conversations to polished fluency.",
        "Online & in-center options tailored to your weekly rhythm.",
      ],
    },
    {
      id: "vietnamese",
      badge: "CULTURE & CONNECTION",
      title: "Learn Vietnamese",
      description:
        "Feel at home in Vietnam—order coffee, chat with neighbors, and explore local culture naturally.",
      highlights: [
        "Southern & Northern accent guidance",
        "Tone confidence through real-life dialogues",
        "Cultural context for living & working in Vietnam",
      ],
      ctaLabel: "Explore Vietnamese",
      image: "/images/media-vietnamese.png",
      imageAlt: "Vietnamese learning pathway at LINGORA",
      modalTitle: "A language for your world.",
      modalSubtitle: "Vietnamese",
      modalDetails: [
        "Navigate cafés, neighborhoods, and meaningful local friendships with ease.",
        "All levels welcome — tones, everyday phrases, and cultural nuance.",
        "Online & in-center options led by warm native teachers.",
      ],
    },
  ] satisfies ICoursePathway[],
};

export const FEATURES_CONTENT = {
  eyebrow: "LEARNING, BUILT AROUND YOU",
  title: "Everything You Need to Speak with Confidence",
  description: "Less memorizing. More moments that make a new language feel natural.",
  items: [
    {
      id: "personalized-paths",
      icon: "path",
      title: "Personalized Learning Paths",
      description:
        "Lessons shaped around your goals, current pace, and the real situations you care about most.",
    },
    {
      id: "expert-teachers",
      icon: "teachers",
      title: "Expert Native and Professional Teachers",
      description:
        "Warm, qualified guides who listen closely and give encouraging, actionable feedback.",
    },
    {
      id: "conversation-practice",
      icon: "conversation",
      title: "Real-Life Conversation Practice",
      description:
        "Speak from day one with natural dialogues, role-plays, and topics drawn from daily life.",
    },
    {
      id: "flexible-learning",
      icon: "flexible",
      title: "Flexible Online and Offline Learning",
      description:
        "Join from anywhere online or step into our welcoming studio spaces when it suits your schedule.",
    },
    {
      id: "progress-tracking",
      icon: "progress",
      title: "Progress Tracking",
      description:
        "Clear milestones and gentle check-ins so you can notice every step forward in your confidence.",
    },
    {
      id: "cultural-immersion",
      icon: "culture",
      title: "Cultural Immersion",
      description:
        "Connect vocabulary with idioms, customs, food, and stories from English and Vietnamese communities.",
    },
  ] satisfies IFeatureItem[],
};

export const HOW_IT_WORKS_CONTENT = {
  eyebrow: "A SIMPLE START",
  title: "Three steps. A whole new world.",
  steps: [
    {
      number: "01",
      title: "Choose Your Language",
      description: "Tell us what you want to say, and where you are starting from.",
    },
    {
      number: "02",
      title: "Meet Your Teacher",
      description: "Find the right guide for your goals and schedule.",
    },
    {
      number: "03",
      title: "Start Speaking with Confidence",
      description: "Bring your learning to life, one real conversation at a time.",
    },
  ] satisfies IStepItem[],
};

export const ABOUT_US_CONTENT = {
  image: "/images/media-team.png",
  imageAlt: "LINGORA studio and community space",
  imageCaption: "A place for open minds and new beginnings.",
  eyebrow: "THE LINGORA WAY",
  title: "Language Is More Than Words",
  lead: "It’s belonging. It’s possibility. It’s the bridge between two worlds.",
  paragraphs: [
    "LINGORA is a language-learning concept built around human connection—combining thoughtful teaching with genuine everyday conversation.",
    "Our vision is a world where language brings people closer, whether you are building a career in English or finding home in Vietnamese.",
  ],
  ctaLabel: "Meet Our Team",
};

export const TEACHERS_CONTENT = {
  eyebrow: "GOOD PEOPLE. GREAT CONVERSATIONS.",
  title: "Meet your guides to a new language.",
  description: "Supportive teachers who make room for your voice from the very first session.",
  footnote: "Concept portraits and teacher profiles are illustrative placeholders.",
  ctaLabel: "Meet All Teachers",
  teachers: [
    {
      id: "teacher-01",
      name: "Teacher name · 01",
      role: "English Conversation Guide",
      languages: "English · Vietnamese",
      bio: "Specializes in helping learners speak naturally at work and in daily life without overthinking grammar.",
      image: "/images/media-teacher-english.png",
      imageAlt: "English teacher portrait",
    },
    {
      id: "teacher-02",
      name: "Teacher name · 02",
      role: "Vietnamese Language & Culture",
      languages: "Vietnamese · English",
      bio: "Guides expats and travelers through Vietnamese tones, café banter, and cultural nuance.",
      image: "/images/media-teacher-vietnamese.png",
      imageAlt: "Vietnamese teacher portrait",
    },
    {
      id: "teacher-03",
      name: "Teacher name · 03",
      role: "Bilingual Fluency Mentor",
      languages: "English · Vietnamese",
      bio: "Focuses on confidence-building dialogues, pronunciation clarity, and personalized feedback.",
      image: "/images/media-teacher-conversation.png",
      imageAlt: "Conversation mentor portrait",
    },
  ] satisfies ITeacherItem[],
};

export const LEARNING_EXPERIENCE_CONTENT = {
  eyebrow: "LESS TEXTBOOK. MORE REAL LIFE.",
  title: "Don’t just learn it. Live it.",
  description:
    "Practice a café order. Navigate a new neighborhood. Express yourself in moments that matter.",
  highlights: [
    { icon: "↔", text: "Conversation practice with real people" },
    { icon: "◎", text: "Interactive lessons & everyday scenarios" },
    { icon: "文", text: "Cultural activities that bring words to life" },
    { icon: "✓", text: "Personalized feedback, every step of the way" },
  ],
  ctaLabel: "Explore Courses",
  preview: {
    image: "/images/media-vietnam-culture.png",
    imageAlt: "Neighborhood café culture in Vietnam",
    eyebrow: "A LITTLE VIETNAMESE, A BIG CONNECTION",
    title: "At your neighborhood café",
    phrase: "“Cho mình một cà phê sữa đá.”",
    translation: "One iced coffee with milk, please.",
    feedbackLeft: "✓  Real-world practice",
    feedbackRight: "A little braver today.",
  },
};

export const TESTIMONIAL_CONTENT = {
  eyebrow: "SMALL MOMENTS. MEANINGFUL CHANGE.",
  quote:
    "“The best part isn’t getting every word perfect—it’s realizing you just had a real conversation, shared a laugh, and felt understood.”",
  footnote: "Illustrative testimonial — sample copy for concept preview.",
  studentName: "Student name",
  studentBackground: "[Country / background]\nVietnamese conversation learner",
  closingLine: "A little confidence changes everything.",
};

export const BLOG_CONTENT = {
  eyebrow: "THE LINGORA JOURNAL",
  title: "Learn Something New Every Day",
  description: "Fresh perspectives for curious people. Tips, stories, and cultural notes.",
  subNote: "Also in the journal: Travel & living in Vietnam · Everyday English habits",
  ctaLabel: "Explore All Articles",
  articles: [
    {
      id: "article-1",
      category: "LEARNING HABITS",
      title: "5 small habits for bigger conversations",
      excerpt:
        "Start small. Say hello, ask one question, and let consistency build confidence faster than cramming.",
      readTime: "4 min read",
      image: "/images/media-conversation.png",
      imageAlt: "Two people chatting over coffee",
      points: [
        "1. Make room for five minutes of speaking aloud every day.",
        "2. Keep three go-to follow-up questions ready.",
        "3. Celebrate being understood, not perfection.",
      ],
    },
    {
      id: "article-2",
      category: "VIETNAM CULTURE",
      title: "Beyond “xin chào”: finding connection in Vietnam",
      excerpt:
        "From morning iced coffee to warm neighborhood greetings, discover the phrases that open doors.",
      readTime: "5 min read",
      image: "/images/media-vietnam-culture.png",
      imageAlt: "Vietnamese street and café culture",
      points: [
        "1. Learn how pronouns show warmth and respect.",
        "2. Practice ordering your favorite street food naturally.",
        "3. Listen for rhythm and melody in everyday speech.",
      ],
    },
    {
      id: "article-3",
      category: "CONFIDENCE",
      title: "Find the words. Find your confidence.",
      excerpt:
        "Why supportive conversation partners help turn passive vocabulary into natural expression.",
      readTime: "3 min read",
      image: "/images/media-english.png",
      imageAlt: "English learning community session",
      points: [
        "1. Pair new words with real stories from your week.",
        "2. Ask for gentle corrections after you finish a thought.",
        "3. Track moments you felt proud speaking.",
      ],
    },
  ] satisfies IArticleItem[],
};

export const COMMUNITY_CONTENT = {
  eyebrow: "FIND YOUR PEOPLE",
  title: "Learn Together. Grow Together.",
  description:
    "Language is a team sport. Find a welcoming community where mistakes are part of the story.",
  highlights: "Language exchange  ·  Cultural events\nStudent meetups  ·  Conversation clubs",
  ctaLabel: "Join Our Community",
  image: "/images/media-team.png",
  imageAlt: "Our international community gathering",
  imageCaption: "Come for the language. Stay for the connection.",
};

export const PRICING_CONTENT = {
  eyebrow: "ROOM FOR EVERY KIND OF LEARNER",
  title: "Find the Right Learning Plan",
  description: "A clear next step, whatever your starting point or weekly rhythm.",
  footnote:
    "All prices, lesson quantities, and inclusions shown above are sample placeholders for prototype preview.",
  plans: [
    {
      id: "starter",
      badge: "LEARN YOUR WAY",
      name: "Starter",
      subtitle: "Build a strong foundation.",
      price: "[Price]",
      unit: "/ [lesson package]",
      features: [
        "✓  [Lessons per package]",
        "✓  [Lesson duration & format]",
        "✓  Personalized study notes",
        "✓  Community meetup access",
      ],
      ctaLabel: "Choose Starter",
    },
    {
      id: "standard",
      badge: "RECOMMENDED FOR STEADY PROGRESS",
      name: "Standard",
      subtitle: "Make learning a regular part of life.",
      price: "[Price]",
      unit: "/ [lesson package]",
      features: [
        "✓  [Lessons per package]",
        "✓  [Lesson duration & format]",
        "✓  Dedicated teacher matching",
        "✓  Weekly conversation club access",
      ],
      ctaLabel: "Choose Standard",
      highlighted: true,
    },
    {
      id: "premium",
      badge: "LEARN YOUR WAY",
      name: "Premium",
      subtitle: "More focus. More personal support.",
      price: "[Price]",
      unit: "/ [lesson package]",
      features: [
        "✓  [Lessons per package]",
        "✓  [Lesson duration & format]",
        "✓  1-on-1 custom curriculum",
        "✓  Priority scheduling & cultural coaching",
      ],
      ctaLabel: "Choose Premium",
    },
  ] satisfies IPricingPlan[],
};

export const FAQ_CONTENT = {
  eyebrow: "A LITTLE CLARITY GOES A LONG WAY",
  title: "Good Questions. Clear Answers.",
  description: "Still curious? We’re always happy to help you choose the right starting point.",
  ctaLabel: "Contact Us",
  items: [
    {
      id: "faq-1",
      question: "Which languages can I learn?",
      answer:
        "LINGORA focuses on English and Vietnamese, with pathways tailored for everyday conversation, work, study, and cultural immersion.",
    },
    {
      id: "faq-2",
      question: "Are classes online or offline?",
      answer:
        "Both options are available. You can learn live online from anywhere or join in-center sessions and community meetups.",
    },
    {
      id: "faq-3",
      question: "Can beginners join?",
      answer:
        "Yes! Whether you are starting from your very first hello or building toward confident fluency, we match lessons to your level.",
    },
    {
      id: "faq-4",
      question: "How do I choose a teacher?",
      answer:
        "During your free trial, we learn about your goals and preferred style and pair you with a guide who fits your pace.",
    },
    {
      id: "faq-5",
      question: "Can I book a trial lesson?",
      answer:
        "Yes—every new learner can book a free trial conversation to experience our approach before choosing a plan.",
    },
    {
      id: "faq-6",
      question: "What is the cancellation policy?",
      answer:
        "Flexible rescheduling is built into every plan so life’s surprises never derail your momentum.",
    },
    {
      id: "faq-7",
      question: "How do I join the community?",
      answer:
        "Click “Join Our Community” or attend any of our weekly language exchanges and cultural workshops.",
    },
  ] satisfies IFaqItem[],
};

export const FINAL_CTA_CONTENT = {
  eyebrow: "A NEW CHAPTER STARTS WITH HELLO.",
  title: "Your Next Conversation Starts Here.",
  description:
    "Take the first step toward a new language with a friendly trial session—no pressure, just real conversation.",
  primaryCta: "Book Your Free Trial",
  secondaryCta: "Contact Us",
};

export const FOOTER_CONTENT = {
  tagline: "A world of conversation.\nA community to belong to.",
  contactDetails: ["[Contact email]", "[Phone number]", "[Center address]"],
  columns: [
    {
      title: "Learn",
      links: [
        { label: "English courses", href: "#courses" },
        { label: "Vietnamese courses", href: "#courses" },
        { label: "Our teachers", href: "#teachers" },
        { label: "Plans & pricing", href: "#pricing" },
      ],
    },
    {
      title: "LINGORA",
      links: [
        { label: "About us", href: "#about-us" },
        { label: "Our community", href: "#community" },
        { label: "Contact us", href: "#faq" },
        { label: "Book a free trial", href: "#pricing" },
      ],
    },
    {
      title: "Explore",
      links: [
        { label: "Learning resources", href: "#blog" },
        { label: "Vietnamese culture", href: "#experience" },
        { label: "Student stories", href: "#testimonials" },
        { label: "Events & meetups", href: "#community" },
      ],
    },
  ],
  socials: [
    { label: "Instagram ↗", href: "https://instagram.com" },
    { label: "Facebook ↗", href: "https://facebook.com" },
    { label: "LinkedIn ↗", href: "https://linkedin.com" },
  ],
  copyright: "© [Year] LINGORA. All rights reserved.",
  disclaimer:
    "Concept design. Photography is illustrative and copy/metrics are prototype placeholders.",
};
