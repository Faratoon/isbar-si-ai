/**
 * Isbar-Si AI — Koorsooyinka (Course catalog from all-koorso.json)
 * 4 courses / 69 lessons — Af-Soomaali — Author: Faratoon
 *
 * MUHIIM: Dhammaan links-ka casharrada waxay u wareejiyaan FORM_URL.
 * Kaliya "Resources & Community" ayaa leh links dhab ah oo shaqeynaya.
 */

/** Google Form — halka laga codsado gelitaanka casharrada */
export const FORM_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSdr2hqw7RfqSDRS-LiUCo32pIRgeoreLrIx3gGa7ozfuDKuuw/viewform?usp=header";

export type CourseType = "youtube" | "loom" | "links";

export interface CourseLesson {
  number: number;
  title: string;
  /** Real link — used ONLY for Resources & Community; other courses redirect to FORM_URL */
  link: string;
  description: string;
}

export interface Course {
  id: number;
  slug: string;
  name: string;
  nameEn: string;
  type: CourseType;
  totalLessons: number;
  summary: string;
  icon: string; // lucide icon name (WeekIcon map)
  color: string;
  badge: string;
  level: "Bilow" | "Dhexe" | "Sare";
  duration: string;
  /** true = lessons have real, clickable links; false = all buttons go to FORM_URL */
  openAccess: boolean;
  lessons: CourseLesson[];
}

export const CATALOG_META = {
  author: "Faratoon",
  totalCourses: 4,
  totalLessons: 68,
  language: "Af-Soomaali",
  description:
    "Koorsooyin AI oo dhammaystiran oo ku qoran Af-Soomaali — Chatbots, Video Editing, Dropshipping iyo Automation.",
};

export const COURSES: Course[] = [
  {
    id: 1,
    slug: "40-cashar-ai",
    name: "40 Cashar AI (YouTube)",
    nameEn: "40 AI Lessons (YouTube)",
    type: "youtube",
    totalLessons: 40,
    summary:
      "Koorsada ugu weyn — 40 cashar oo video ah oo Af-Soomaali ku qoran. Waxaad ku baran doontaa Chatbots, ManyChat, Botpress, Telegram Bots, Prompts, Canva AI, VEO 3, Linux, iyo qalab kale oo badan.",
    icon: "PlayCircle",
    color: "red",
    badge: "YouTube",
    level: "Bilow",
    duration: "40 cashar",
    openAccess: false,
    lessons: [
      { number: 1, title: "Chatbot Aasaaska", link: "", description: "Casharkan waxaad ku baran doontaa aasaaska chatbot-ka." },
      { number: 2, title: "Chatbots Noocyada", link: "", description: "Casharkan waxaad ku baran doontaa noocyada chatbots-ka." },
      { number: 3, title: "Knowledge Base Pipeline", link: "", description: "Casharkan waxaad ku baran doontaa sida loo dhiso knowledge base." },
      { number: 4, title: "ManyChat Bilow", link: "", description: "Casharkan waxaad ku baran doontaa sida loo bilowdo ManyChat." },
      { number: 5, title: "Bot Macallin Xisaab", link: "", description: "Casharkan waxaad ku baran doontaa sida loo sameeyo bot xisaabta." },
      { number: 6, title: "ManyChat Hordhac", link: "", description: "Casharkan waxaad ku baran doontaa hordhac ManyChat." },
      { number: 7, title: "Knowledge Base Manus AI", link: "", description: "Casharkan waxaad ku baran doontaa Manus AI knowledge base." },
      { number: 8, title: "Prompt Heer Sare", link: "", description: "Casharkan waxaad ku baran doontaa sida loo qoro prompts heer sare ah." },
      { number: 9, title: "Prompts Customization", link: "", description: "Casharkan waxaad ku baran doontaa sida loo customize-gareeyo prompts." },
      { number: 10, title: "Comet AI Browser", link: "", description: "Casharkan waxaad ku baran doontaa adeegsiga Comet AI Browser." },
      { number: 11, title: "Manus AI Shaqo Fudud", link: "", description: "Casharkan waxaad ku baran doontaa sida Manus AI kuugu fududeyn karo shaqooyinka." },
      { number: 12, title: "Paal AI Telegram Bot", link: "", description: "Casharkan waxaad ku baran doontaa sida loo sameeyo bot Telegram ah." },
      { number: 13, title: "Paal AI Part 2", link: "", description: "Casharkan waa qaybta labaad ee Paal AI." },
      { number: 14, title: "YouMind AI Waxbarasho", link: "", description: "Casharkan waxaad ku baran doontaa sida loo isticmaalo YouMind AI." },
      { number: 15, title: "WhatsApp vs Telegram Bot", link: "", description: "Casharkan waxaad ku baran doontaa farqiga u dhexeeya WhatsApp Bot iyo Telegram Bot." },
      { number: 16, title: "Custom ChatGPT", link: "", description: "Casharkan waxaad ku baran doontaa sida loo sameeyo Custom ChatGPT." },
      { number: 17, title: "Prompt Instructions", link: "", description: "Casharkan waxaad ku baran doontaa tilmaamaha loo qoro prompts." },
      { number: 18, title: "Gemini GEMS AI", link: "", description: "Casharkan waxaad ku baran doontaa sida loo isticmaalo Gemini GEMS AI." },
      { number: 19, title: "Perplexity AI Mobile", link: "", description: "Casharkan waxaad ku baran doontaa adeegsiga Perplexity AI mobile-ka." },
      { number: 20, title: "AI Quiz Tool", link: "", description: "Casharkan waxaad ku baran doontaa sida loo sameeyo quiz-yo AI." },
      { number: 21, title: "ManyChat 3", link: "", description: "Casharkan waa qaybta saddexaad ee ManyChat." },
      { number: 22, title: "FB Messenger Bot", link: "", description: "Casharkan waxaad ku baran doontaa sida loo sameeyo bot Facebook Messenger-ka." },
      { number: 23, title: "Messenger Customer Service", link: "", description: "Casharkan waxaad ku baran doontaa sida Messenger bot loogu isticmaalo adeegga macaamiisha." },
      { number: 24, title: "Botpress Knowledge Base", link: "", description: "Casharkan waxaad ku baran doontaa sida loo dhiso knowledge base Botpress." },
      { number: 25, title: "WhatsApp Telegram Marketing", link: "", description: "Casharkan waxaad ku baran doontaa sida loogu isticmaalo WhatsApp iyo Telegram suuqgeynta." },
      { number: 26, title: "Canva AI Sawirro", link: "", description: "Casharkan waxaad ku baran doontaa sida looga faa'iidaysto Canva AI." },
      { number: 27, title: "AI Sawir Samee", link: "", description: "Casharkan waxaad ku baran doontaa sida loo sameeyo sawirro AI." },
      { number: 28, title: "VEO 3 Google Video AI", link: "", description: "Casharkan waxaad ku baran doontaa sida loo isticmaalo VEO 3 Google Video AI." },
      { number: 29, title: "Quiz DeepSeek Telegram", link: "", description: "Casharkan waxaad ku baran doontaa sida loo sameeyo quiz DeepSeek ah oo ku yaal Telegram." },
      { number: 30, title: "Monica AI Af-Soomaali", link: "", description: "Casharkan waxaad ku baran doontaa sida loo isticmaalo Monica AI oo ah luuqadda Soomaaliga." },
      { number: 31, title: "Telegram Bot A to Z", link: "", description: "Casharkan waxaad ku baran doontaa dhammaan waxa ku saabsan Telegram Bot." },
      { number: 32, title: "Google Bard vs Meta AI", link: "", description: "Casharkan waxaad ku baran doontaa isbarbardhiga Google Bard iyo Meta AI." },
      { number: 33, title: "Offline AI Apps", link: "", description: "Casharkan waxaad ku baran doontaa barnaamijyada AI-ga ee shaqeeya internet la'aan." },
      { number: 34, title: "WhatsApp 2025", link: "", description: "Casharkan waxaad ku baran doontaa sida loo isticmaalo WhatsApp sannadka 2025." },
      { number: 35, title: "Linux Hordhac", link: "", description: "Casharkan waxaad ku baran doontaa hordhac ku saabsan Linux." },
      { number: 36, title: "Linux ku Soo Dag", link: "", description: "Casharkan waxaad ku baran doontaa sida Linux loogu soo dejiyo." },
      { number: 37, title: "Apps Internet Security", link: "", description: "Casharkan waxaad ku baran doontaa barnaamijyada ammaanka internetka." },
      { number: 38, title: "AI Video Editing Somalia", link: "", description: "Casharkan waxaad ku baran doontaa sida loo tafatiro videos-ka AI luuqadda Soomaaliga." },
      { number: 39, title: "Thumbnail Professional", link: "", description: "Casharkan waxaad ku baran doontaa sida loo sameeyo Thumbnail heer sare ah." },
      { number: 40, title: "AI Photo Animation", link: "", description: "Casharkan waxaad ku baran doontaa sida sawirrada looga dhigo animation AI." },
    ],
  },
  {
    id: 2,
    slug: "ai-video-editing",
    name: "AI Video Editing (Loom)",
    nameEn: "AI Video Editing (Loom)",
    type: "loom",
    totalLessons: 9,
    summary:
      "Baro sida loo tafatiro videos adigoo isticmaalaya qalabka AI — InVideo, Pictory.ai, iyo Lumen5. Casharro Loom ah oo tallaabo-tallaabo kuu baraya video editing casri ah.",
    icon: "Video",
    color: "sky",
    badge: "Loom",
    level: "Dhexe",
    duration: "9 cashar",
    openAccess: false,
    lessons: [
      { number: 1, title: "InVideo Fundamentals", link: "", description: "Master InVideo: templates, text-to-video, iyo AI layouts." },
      { number: 2, title: "InVideo – Creating Video from Text", link: "", description: "Text-to-video conversion, image integration, free vs paid." },
      { number: 3, title: "Pictory.ai Introduction", link: "", description: "Pictory for automation iyo social media." },
      { number: 4, title: "Pictory Professional Editing Techniques", link: "", description: "Detailed video editing iyo Pictory functionality." },
      { number: 5, title: "Pictory.ai – AI-Powered Video Editing", link: "", description: "AI video editing capabilities (Play Store & web)." },
      { number: 6, title: "Lumen5 – Utilizing Ready-made Templates", link: "", description: "Video template creation using Lumen5." },
      { number: 7, title: "Lumen5 Editing Interface", link: "", description: "In-depth review of Lumen5 web-based editing tools." },
      { number: 8, title: "Lumen5 – Audio and Visual Enhancements", link: "", description: "Integrating audio, imagery, iyo visual improvements." },
      { number: 9, title: "Audio Refinement and Cutting – Lumen5", link: "", description: "Techniques for audio refinement within Lumen5." },
    ],
  },
  {
    id: 3,
    slug: "dropshipping-zendrop",
    name: "Dropshipping iyo Zendrop AI",
    nameEn: "Dropshipping & Zendrop AI",
    type: "loom",
    totalLessons: 10,
    summary:
      "Baro ganacsiga Dropshipping-ka iyo sida AI-gu kuu fududeeyo — Zendrop, Telegram AI bots ganacsi, iyo automation dhammaystiran. 10 cashar oo Loom ah.",
    icon: "ShoppingCart",
    color: "emerald",
    badge: "Loom",
    level: "Dhexe",
    duration: "10 cashar",
    openAccess: false,
    lessons: [
      { number: 1, title: "Maxaa ku Doornay Zendrop", link: "", description: "Sababta Zendrop loogu doortay dropshipping-ka." },
      { number: 2, title: "Zendrop AI iyo Dropshipping-ka", link: "", description: "Isticmaalka Zendrop AI ee dropshipping-ka." },
      { number: 3, title: "Sida Loo Sameeyo Telegram AI Advanced ah", link: "", description: "Dhisidda Telegram AI bot heer sare ah." },
      { number: 4, title: "AI Dropshipping — Sida Hawsha u Fududeeyey", link: "", description: "Sida AI-gu u fududeeyo shaqada dropshipping-ka." },
      { number: 5, title: "Sida Loogu Shubo App-ka Zendrop", link: "", description: "Sida loo install gareeyo app-ka Zendrop." },
      { number: 6, title: "Qaabka AI Shaqada u Fududeeyey ee Igu Cajiibsan", link: "", description: "AI-ga cajiibka ah ee fududeeya dropshipping-ka." },
      { number: 7, title: "Isku Xidhka Halkii aan ka soo Bilownay — No Tech", link: "", description: "Isku xidhka meeshii aan ka soo bilownay No Tech." },
      { number: 8, title: "Dulmar Guud oo ku Saabsan Waxaan Barannay", link: "", description: "Dulmar guud oo waxbarashadii la soo maray ah." },
      { number: 9, title: "Adeegyada ugu Dambeeyey ee Dropshipping", link: "", description: "Dulmar guud oo adeegyada cusub (Everything AI) ah." },
      { number: 10, title: "Dhamaystir Guud — Sida AI Hawsha noogu Dhameeyey", link: "", description: "Soo koobid — sida AI-gu shaqada u dhammeeyey." },
    ],
  },
  {
    id: 4,
    slug: "resources-community",
    name: "Resources & Community",
    nameEn: "Resources & Community",
    type: "links",
    totalLessons: 9,
    summary:
      "Xiriirrada bulshada iyo agabka bilaashka ah — WhatsApp groups, Telegram channels, YouTube, Facebook iyo Substack. Kuwan waa links toos ah oo shaqeynaya!",
    icon: "Users",
    color: "amber",
    badge: "Links",
    level: "Bilow",
    duration: "9 xiriir",
    openAccess: true,
    lessons: [
      { number: 1, title: "WhatsApp Group (Quiz & Support)", link: "https://chat.whatsapp.com/BRk1xgsg4ohKAaWN7oDRIe", description: "Ku soo biir quiz-yada iyo taageerada." },
      { number: 2, title: "Telegram Channel (Updates & Files)", link: "https://t.me/+eJxxMKtunMcwODhk", description: "Ku soo biir updates iyo files." },
      { number: 3, title: "Free AI Channel (Tools & Tips)", link: "https://t.me/Farsamada", description: "Qalab AI bilaash ah iyo talooyin." },
      { number: 4, title: "AI-Chatbot Learning WhatsApp", link: "https://chat.whatsapp.com/KzkcjwraeYhCsUXaexgNyM", description: "Ku soo biir barashada AI & Chatbot." },
      { number: 5, title: "AI Video Editing WhatsApp", link: "https://chat.whatsapp.com/G9phNqLyJ3L2RV4lprLUb7", description: "Ku soo biir AI video editing." },
      { number: 6, title: "AI Automation WhatsApp", link: "https://chat.whatsapp.com/BRk1xgsg4ohKAaWN7oDRIe", description: "Ku soo biir AI automation." },
      { number: 7, title: "YouTube Channel", link: "https://m.youtube.com/user/MrFaraton", description: "Dhammaan casharrada video-ga ee YouTube." },
      { number: 8, title: "Facebook Community", link: "https://www.facebook.com/soomaalipodcast", description: "Bulshada Facebook & live sessions." },
      { number: 9, title: "Substack (Blog)", link: "https://mfaratoon.substack.com/", description: "Koorsooyin cusub iyo maqaallo AI ah." },
    ],
  },
];

/**
 * Returns the URL a lesson button should open.
 * Non-open-access courses ALWAYS redirect to the Google Form.
 */
export function lessonHref(course: Course, lesson: CourseLesson): string {
  if (course.openAccess && lesson.link) return lesson.link;
  return FORM_URL;
}

/* ============================================================
 * PRIVATE FASAL — 3 arday (Maths, Programming, Manhajka Canada)
 * Jadwal: Jimce & Sabti, Habeenkii 9PM – 1AM (EAT, Geeska Afrika)
 * ============================================================ */

export interface FasalSession {
  time: string; // e.g. "9:00 PM – 10:15 PM"
  label: string;
}

export interface PrivateFasal {
  id: number;
  slug: string;
  name: string;
  nameEn: string;
  subject: string;
  icon: string;
  color: string;
  summary: string;
  topics: string[];
  days: string[];
  sessions: FasalSession[];
}

export const FASAL_META = {
  title: "Fasalka Gaarka ah (Private Classes)",
  subtitle:
    "3 fasalood oo gaar ah — Maths, Programming, iyo Manhajka Canada. Jimce iyo Sabti, habeenkii 9PM ilaa 1AM (Waqtiga Geeska Afrika).",
  days: "Jimce & Sabti",
  hours: "9:00 PM – 1:00 AM",
  timezone: "Waqtiga Geeska Afrika (EAT, UTC+3)",
};

export const PRIVATE_FASALO: PrivateFasal[] = [
  {
    id: 1,
    slug: "maths",
    name: "Xisaabta (Maths)",
    nameEn: "Mathematics",
    subject: "Maths",
    icon: "Calculator",
    color: "violet",
    summary:
      "Fasalka xisaabta — aljebra, geometry, trigonometry iyo xisaabta heerka dugsiga sare. Casharro gaar ah oo lagu xoojinayo aasaaska.",
    topics: ["Aljebra & Isla'egyada", "Geometry & Trigonometry", "Functions & Graphs", "Su'aalo imtixaan & tababar"],
    days: ["Jimce", "Sabti"],
    sessions: [
      { time: "9:00 PM – 10:15 PM", label: "Kalfadhiga 1aad" },
    ],
  },
  {
    id: 2,
    slug: "programming",
    name: "Programming",
    nameEn: "Programming",
    subject: "Programming",
    icon: "Code2",
    color: "emerald",
    summary:
      "Fasalka programming-ka — Python aasaaskiisa, logic building, iyo mashaariic yaryar oo dhab ah. Barashada koodhka tallaabo-tallaabo.",
    topics: ["Python Aasaaska", "Variables, Loops & Functions", "Problem Solving & Logic", "Mashaariic yaryar (mini projects)"],
    days: ["Jimce", "Sabti"],
    sessions: [
      { time: "10:30 PM – 11:45 PM", label: "Kalfadhiga 2aad" },
    ],
  },
  {
    id: 3,
    slug: "manhajka-canada",
    name: "Manhajka Canada",
    nameEn: "Canadian Curriculum",
    subject: "Manhajka Canada",
    icon: "GraduationCap",
    color: "sky",
    summary:
      "Fasalka manhajka Canada — caawimaad waxbarasho oo ku salaysan manhajka dugsiyada Canada: English, Science, iyo Social Studies.",
    topics: ["English (Reading & Writing)", "Science", "Social Studies", "Diyaarinta imtixaannada"],
    days: ["Jimce", "Sabti"],
    sessions: [
      { time: "12:00 AM – 1:00 AM", label: "Kalfadhiga 3aad" },
    ],
  },
];
