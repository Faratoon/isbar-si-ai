/**
 * Manhajka AI Chatbot & Automation Mastery — 10 Todobaad (Af-Soomaali)
 * Course data: weeks, lessons (casharro), activities (xiisooyin), schedule (jadwal)
 */

export const VIDEO_PLACEHOLDER = "https://shorturl.at/omOCW";

export type LessonType = "cashar" | "xiiso";

export interface Lesson {
  id: string;
  number: number;
  type: LessonType;
  title: string;
  description: string;
  topics: string[];
  videoUrl: string;
  duration: string; // e.g. "45 daqiiqo"
}

export interface Week {
  id: number;
  slug: string;
  title: string;
  titleEn: string;
  summary: string;
  level: "Bilow" | "Dhexe" | "Sare";
  track: "No-Code" | "Coding" | "Automation" | "Aasaas" | "Mashruuc";
  icon: string; // lucide icon name key
  color: string;
  days: string; // jadwal: maalmaha
  lessons: Lesson[];
}

export const COURSE_META = {
  title: "Manhajka AI Chatbot & Automation Mastery",
  subtitle:
    "Koorso dhammaystiran oo Af-Soomaali ah — 10 todobaad oo lagu barto dhisidda AI Chatbots, Python, Telegram & WhatsApp Bots, iyo AI Automation.",
  weeks: 10,
  lessonsTotal: 20,
  activitiesTotal: 10,
  language: "Af-Soomaali",
  schedule: "2 cashar + 1 xiiso todobaad kasta",
};

export const WEEKS: Week[] = [
  {
    id: 1,
    slug: "todobaad-1",
    title: "Hordhac ku saabsan AI iyo Chatbots",
    titleEn: "Introduction to AI & Chatbots",
    summary:
      "Waxaan ku bilaabaynaa safarkeenna adduunka AI. Waxaad baran doontaa waxa uu yahay Sirdoonka Macmalka ah (AI), taariikhdiisa, iyo sida chatbots-ku u shaqeeyaan.",
    level: "Bilow",
    track: "Aasaas",
    icon: "Brain",
    color: "violet",
    days: "Isniin & Arbaco",
    lessons: [
      {
        id: "c1",
        number: 1,
        type: "cashar",
        title: "Hordhac ku saabsan AI iyo Chatbots",
        description:
          "Faham guud oo ku saabsan Sirdoonka Macmalka ah (AI), taariikhdiisa, iyo sida chatbots-ku uga mid yihiin qaybaha muhiimka ah ee AI.",
        topics: [
          "Waa maxay AI?",
          "Taariikhda iyo horumarka AI",
          "Noocyada AI (Narrow, General, Super AI)",
          "Waa maxay Chatbot?",
          "Tusaalooyinka chatbots-ka nolosha dhabta ah",
        ],
        videoUrl: VIDEO_PLACEHOLDER,
        duration: "45 daqiiqo",
      },
      {
        id: "c2",
        number: 2,
        type: "cashar",
        title: "Hababka Barashada Mashiinka (Machine Learning)",
        description:
          "Baro noocyada kala duwan ee Machine Learning iyo sida loogu isticmaalo dhisidda chatbots-ka casriga ah.",
        topics: [
          "Waa maxay Machine Learning?",
          "Supervised, Unsupervised, Reinforcement Learning",
          "Algorithms-ka aasaasiga ah (Regression, Classification, Clustering)",
          "Sida ML loogu isticmaalo chatbots-ka",
        ],
        videoUrl: VIDEO_PLACEHOLDER,
        duration: "50 daqiiqo",
      },
      {
        id: "x1",
        number: 1,
        type: "xiiso",
        title: "Xiiso 1: Qalabka AI ee Maanta",
        description:
          "Si ficil ah u baro qalabka AI ee hadda jira sida ChatGPT, Google Gemini, iyo Bing AI — sida loo isticmaalo iyo xaddidaadahooda.",
        topics: [
          "Hordhac ku saabsan ChatGPT",
          "Su'aalo iyo jawaabo ficil ah",
          "Qalabka kale ee AI (Gemini, Bing AI)",
          "Dood: mustaqbalka qalabka AI",
        ],
        videoUrl: VIDEO_PLACEHOLDER,
        duration: "30 daqiiqo",
      },
    ],
  },
  {
    id: 2,
    slug: "todobaad-2",
    title: "Chatbots-ka No-Code (ManyChat)",
    titleEn: "No-Code Chatbots (ManyChat)",
    summary:
      "Baro aasaaska chatbots-ka iyo sida loo dhiso chatbot fudud adigoo isticmaalaya ManyChat — qalab No-Code ah oo aan u baahnayn koodh.",
    level: "Bilow",
    track: "No-Code",
    icon: "MessageSquare",
    color: "blue",
    days: "Isniin & Arbaco",
    lessons: [
      {
        id: "c3",
        number: 3,
        type: "cashar",
        title: "Qeexidda Chatbot-yada iyo Qaybahooda",
        description:
          "Faham dhammaystiran oo ku saabsan chatbots-ka, qaybahooda aasaasiga ah, iyo sida ay u wada shaqeeyaan.",
        topics: [
          "Qeexidda dhammaystiran ee Chatbot",
          "Qaybaha aasaasiga ah (UI, NLP Engine, Knowledge Base, Response Generator)",
          "Sida chatbots-ku u shaqeeyaan (workflow)",
          "Faa'iidooyinka ganacsiga",
        ],
        videoUrl: VIDEO_PLACEHOLDER,
        duration: "45 daqiiqo",
      },
      {
        id: "c4",
        number: 4,
        type: "cashar",
        title: "Dhisidda Chatbot ManyChat ah (Tallaabo-Tallaabo)",
        description:
          "Si ficil ah u dhis chatbot-kaaga ugu horreeya adigoo isticmaalaya ManyChat — laga bilaabo akoon furitaanka ilaa daabacaadda.",
        topics: [
          "Furitaanka akoonka ManyChat",
          "Naqshadaynta socodka wada hadalka (Flow Builder)",
          "Ku xirista Facebook Messenger & Instagram",
          "Jawaabaha otomaatiga ah iyo Keywords",
          "Tijaabinta iyo daabacaadda",
        ],
        videoUrl: VIDEO_PLACEHOLDER,
        duration: "60 daqiiqo",
      },
      {
        id: "x2",
        number: 2,
        type: "xiiso",
        title: "Xiiso 2: Rule-Based vs AI-Based Chatbots",
        description:
          "Isbarbardhig ficil ah oo u dhexeeya chatbots-ka xeerarka ku saleysan iyo kuwa AI-ga ku saleysan.",
        topics: [
          "Rule-Based Chatbots — sida ay u shaqeeyaan",
          "AI-Based Chatbots — NLP iyo ML",
          "Goorta la isticmaalo nooc kasta",
          "Hawl: qorsheynta chatbot-kaaga",
        ],
        videoUrl: VIDEO_PLACEHOLDER,
        duration: "30 daqiiqo",
      },
    ],
  },
  {
    id: 3,
    slug: "todobaad-3",
    title: "Chatbots-ka No-Code (Botpress)",
    titleEn: "No-Code Chatbots (Botpress)",
    summary:
      "U gudub heerka xiga: dhis chatbot AI ah oo caqli badan adigoo isticmaalaya Botpress, kuna hirgeli website-yada iyo baraha bulshada.",
    level: "Bilow",
    track: "No-Code",
    icon: "Bot",
    color: "cyan",
    days: "Isniin & Arbaco",
    lessons: [
      {
        id: "c5",
        number: 5,
        type: "cashar",
        title: "Qorsheynta iyo Dhisidda Chatbot Botpress ah",
        description:
          "Baro sida loo qorsheeyo chatbot-ka (ujeeddooyin, dhagaystayaal, conversation flow) kadibna ku dhis Botpress.",
        topics: [
          "Qeexidda ujeeddooyinka chatbot-ka",
          "Naqshadaynta Conversation Flow (flowcharts)",
          "Botpress Studio — hordhac",
          "Ku darista Knowledge Base iyo AI",
          "Shakhsiyadda chatbot-ka (persona)",
        ],
        videoUrl: VIDEO_PLACEHOLDER,
        duration: "55 daqiiqo",
      },
      {
        id: "c6",
        number: 6,
        type: "cashar",
        title: "Hirgelinta Chatbot-yada (Integration)",
        description:
          "Ku hirgeli chatbot-kaaga website-yada, Messenger, WhatsApp, iyo Telegram — hababka isku xirka ee kala duwan.",
        topics: [
          "API Integration iyo Webhooks",
          "Embedded Chat & Pop-up Chat website-ka",
          "Facebook Messenger, WhatsApp, Telegram",
          "Isku xirka CRM-yada",
          "Talooyin hirgelin guuleysata",
        ],
        videoUrl: VIDEO_PLACEHOLDER,
        duration: "50 daqiiqo",
      },
      {
        id: "x3",
        number: 3,
        type: "xiiso",
        title: "Xiiso 3: Kiisas Daraasadeed — Dhimista Waqtiga",
        description:
          "Tusaalooyin dhab ah oo muujinaya sida chatbots-ku u yareeyaan waqtiga iyo dadaalka ganacsiyada.",
        topics: [
          "Chatbots-ka adeegga macaamiisha",
          "Chatbots-ka suuqgeynta iyo iibka",
          "Automation-ka hawlaha maamulka",
          "Fikrado mashruuc oo shakhsi ah",
        ],
        videoUrl: VIDEO_PLACEHOLDER,
        duration: "30 daqiiqo",
      },
    ],
  },
  {
    id: 4,
    slug: "todobaad-4",
    title: "Hordhaca Python Programming",
    titleEn: "Introduction to Python Programming",
    summary:
      "Bilow barashada Python — luqadda barnaamijyada ee ugu caansan adduunka AI. Baro aasaaska: variables, loops, functions, iyo NLP libraries.",
    level: "Dhexe",
    track: "Coding",
    icon: "Code2",
    color: "green",
    days: "Isniin & Arbaco",
    lessons: [
      {
        id: "c7",
        number: 7,
        type: "cashar",
        title: "Aasaaska Python (Variables, Loops, Functions)",
        description:
          "Baro aasaaska Python: rakibidda, variables, data types, if/else, loops, iyo functions — tallaabo-tallaabo.",
        topics: [
          "Rakibidda Python iyo VS Code",
          "Variables iyo Data Types",
          "If/Else iyo Loops (for, while)",
          "Functions iyo Modules",
          "Layli ficil ah: barnaamij fudud",
        ],
        videoUrl: VIDEO_PLACEHOLDER,
        duration: "60 daqiiqo",
      },
      {
        id: "c8",
        number: 8,
        type: "cashar",
        title: "Python iyo NLP (Natural Language Processing)",
        description:
          "Sida Python loogu isticmaalo habaynta luqadda dabiiciga ah (NLP) — tokenization, sentiment analysis, iyo maktabadaha NLTK/SpaCy.",
        topics: [
          "Waa maxay NLP?",
          "Tokenization, POS Tagging, NER",
          "Maktabadaha NLP (NLTK, SpaCy)",
          "Word Embeddings iyo Transformers",
          "Layli: falanqaynta qoraalka",
        ],
        videoUrl: VIDEO_PLACEHOLDER,
        duration: "55 daqiiqo",
      },
      {
        id: "x4",
        number: 4,
        type: "xiiso",
        title: "Xiiso 4: Layli Python ah oo Ficil ah",
        description:
          "Ku celceli aqoontaada Python adigoo qoraya barnaamij yar oo falanqeeya qoraal Af-Soomaali ah.",
        topics: [
          "Qorista script Python ah",
          "Isticmaalka NLTK falanqaynta qoraalka",
          "Sentiment analysis fudud",
          "Wadaagista natiijooyinka",
        ],
        videoUrl: VIDEO_PLACEHOLDER,
        duration: "40 daqiiqo",
      },
    ],
  },
  {
    id: 5,
    slug: "todobaad-5",
    title: "Python iyo APIs",
    titleEn: "Python & APIs",
    summary:
      "Baro sida Python loogu xiro APIs-ka — requests library, REST APIs, JSON, iyo sida chatbot-kaagu ula xiriiro adeegyada dibadda.",
    level: "Dhexe",
    track: "Coding",
    icon: "Plug",
    color: "amber",
    days: "Isniin & Arbaco",
    lessons: [
      {
        id: "c9",
        number: 9,
        type: "cashar",
        title: "Waa maxay API? (REST, JSON, Requests)",
        description:
          "Faham qoto dheer oo ku saabsan APIs-ka: sida ay u shaqeeyaan, Request/Response cycle, iyo noocyada (REST, GraphQL).",
        topics: [
          "Waa maxay API?",
          "Request/Response Cycle",
          "REST, SOAP, GraphQL",
          "JSON iyo sida loo akhriyo",
          "HTTP Methods (GET, POST, PUT, DELETE)",
        ],
        videoUrl: VIDEO_PLACEHOLDER,
        duration: "50 daqiiqo",
      },
      {
        id: "c10",
        number: 10,
        type: "cashar",
        title: "Isticmaalka APIs Python (requests library)",
        description:
          "Si ficil ah ugu isticmaal APIs-ka Python: ka soo qaado xogta cimilada, sarifka lacagta, iyo AI APIs sida OpenAI.",
        topics: [
          "Python requests library",
          "Ka soo qaadashada xogta API (cimilada, lacagta)",
          "API Keys iyo Authentication",
          "Isticmaalka AI APIs (OpenAI, Gemini)",
          "Layli: barnaamij API isticmaalaya",
        ],
        videoUrl: VIDEO_PLACEHOLDER,
        duration: "60 daqiiqo",
      },
      {
        id: "x5",
        number: 5,
        type: "xiiso",
        title: "Xiiso 5: Mashaariicda Chatbot ee Guuleystay",
        description:
          "Falanqee mashaariicda chatbot ee ugu wanaagsan adduunka — waxa ka dhigay kuwo guuleysta iyo casharrada laga barto.",
        topics: [
          "Kiisas daraasadeed warshado kala duwan",
          "Falanqaynta guusha",
          "Fikradaha mashruucaaga",
          "Dood: isbeddellada cusub",
        ],
        videoUrl: VIDEO_PLACEHOLDER,
        duration: "30 daqiiqo",
      },
    ],
  },
  {
    id: 6,
    slug: "todobaad-6",
    title: "Dhisidda Telegram Bot (Python)",
    titleEn: "Building a Telegram Bot (Python)",
    summary:
      "Dhis Telegram Bot dhab ah adigoo isticmaalaya Python — BotFather, python-telegram-bot library, commands, iyo ku darista AI.",
    level: "Dhexe",
    track: "Coding",
    icon: "Send",
    color: "sky",
    days: "Isniin & Arbaco",
    lessons: [
      {
        id: "c11",
        number: 11,
        type: "cashar",
        title: "Abuurista Telegram Bot (BotFather + Python)",
        description:
          "Tallaabo-tallaabo: ka abuuro bot BotFather, hel token-ka, kuna qor koodhka Python ee bot-kaaga ugu horreeya.",
        topics: [
          "BotFather iyo abuurista bot-ka",
          "python-telegram-bot library",
          "Commands (/start, /help)",
          "Jawaabaha fariimaha",
          "Keyboards iyo Buttons",
        ],
        videoUrl: VIDEO_PLACEHOLDER,
        duration: "60 daqiiqo",
      },
      {
        id: "c12",
        number: 12,
        type: "cashar",
        title: "Ku Darista AI iyo Deploy-ga Bot-ka",
        description:
          "Ku dar caqli AI ah bot-kaaga (LLM APIs), tijaabi, kadibna deploy garee server si uu 24/7 u shaqeeyo.",
        topics: [
          "Isku xirka LLM API (OpenAI/Gemini)",
          "Maaraynta wada hadalka (context)",
          "Tijaabinta iyo hagaajinta",
          "Deploy: VPS/Cloud + PM2",
          "Kormeerida bot-ka",
        ],
        videoUrl: VIDEO_PLACEHOLDER,
        duration: "60 daqiiqo",
      },
      {
        id: "x6",
        number: 6,
        type: "xiiso",
        title: "Xiiso 6: Suuqgeynta Chatbot-kaaga",
        description:
          "Baro sida chatbot-kaaga loogu isticmaalo suuqgeynta: lead generation, taageerada macaamiisha, iyo kordhinta iibka.",
        topics: [
          "Chatbots-ka suuqgeynta digital-ka",
          "Lead Generation",
          "Kordhinta iibka (conversion)",
          "Ololeyaal suuqgeyn oo chatbot ah",
        ],
        videoUrl: VIDEO_PLACEHOLDER,
        duration: "30 daqiiqo",
      },
    ],
  },
  {
    id: 7,
    slug: "todobaad-7",
    title: "Dhisidda WhatsApp Bot",
    titleEn: "Building a WhatsApp Bot",
    summary:
      "Dhis WhatsApp Bot ganacsi — WhatsApp Business API, Twilio/Meta Cloud API, jawaabaha otomaatiga ah, iyo adeegga macaamiisha.",
    level: "Dhexe",
    track: "Coding",
    icon: "Smartphone",
    color: "emerald",
    days: "Isniin & Arbaco",
    lessons: [
      {
        id: "c13",
        number: 13,
        type: "cashar",
        title: "WhatsApp Business API iyo Meta Cloud API",
        description:
          "Faham nidaamka WhatsApp Business: API-ga rasmiga ah, Twilio, iyo sida loo helo ogolaanshaha iyo nambarka ganacsiga.",
        topics: [
          "WhatsApp Business API — hordhac",
          "Meta Cloud API vs Twilio",
          "Diiwaangelinta iyo verification",
          "Message Templates",
          "Qiimaha iyo xeerarka",
        ],
        videoUrl: VIDEO_PLACEHOLDER,
        duration: "50 daqiiqo",
      },
      {
        id: "c14",
        number: 14,
        type: "cashar",
        title: "Dhisidda WhatsApp Bot AI ah (Ficil)",
        description:
          "Si ficil ah u dhis WhatsApp bot ka jawaaba su'aalaha macaamiisha adigoo isticmaalaya Python iyo webhooks.",
        topics: [
          "Webhooks-ka WhatsApp",
          "Qorista koodhka Python (Flask/FastAPI)",
          "Ku darista AI jawaabaha",
          "Jawaabo otomaatig ah + Media",
          "Deploy iyo tijaabin",
        ],
        videoUrl: VIDEO_PLACEHOLDER,
        duration: "65 daqiiqo",
      },
      {
        id: "x7",
        number: 7,
        type: "xiiso",
        title: "Xiiso 7: Qalabka Automation ee No-Code",
        description:
          "Hordhac ficil ah oo ku saabsan qalabka automation ee No-Code: n8n, Zapier, iyo Make — dhis workflow-gaaga ugu horreeya.",
        topics: [
          "Hordhac: n8n, Zapier, Make",
          "Triggers iyo Actions",
          "Workflow fudud oo ficil ah",
          "Talooyin isticmaal wax ku ool ah",
        ],
        videoUrl: VIDEO_PLACEHOLDER,
        duration: "35 daqiiqo",
      },
    ],
  },
  {
    id: 8,
    slug: "todobaad-8",
    title: "AI Automation (Zapier, Make)",
    titleEn: "AI Automation (Zapier, Make)",
    summary:
      "Baro sida loo dhiso automation workflows adigoo isticmaalaya Zapier iyo Make — isku xir apps-ka, otomaatig hawlaha, kuna dar AI.",
    level: "Dhexe",
    track: "Automation",
    icon: "Zap",
    color: "orange",
    days: "Isniin & Arbaco",
    lessons: [
      {
        id: "c15",
        number: 15,
        type: "cashar",
        title: "Abuurista Automation Workflows (Zapier & Make)",
        description:
          "Tallaabo-tallaabo: aqoonso hawlaha la otomaatigayn karo, naqshadee workflow-ga, kuna dhis Zapier ama Make.",
        topics: [
          "Aqoonsiga hawlaha la otomaatigayn karo",
          "Zapier: Zaps, Triggers, Actions",
          "Make: Scenarios iyo Modules",
          "Ku darista AI (ChatGPT steps)",
          "Tusaalooyin ficil ah",
        ],
        videoUrl: VIDEO_PLACEHOLDER,
        duration: "60 daqiiqo",
      },
      {
        id: "c16",
        number: 16,
        type: "cashar",
        title: "Tijaabinta iyo Kormeerida Automation",
        description:
          "Hubi in workflows-kaagu si sax ah u shaqeeyaan: tijaabinta, kormeerida, dashboards, iyo alerts.",
        topics: [
          "Noocyada tijaabada automation-ka",
          "Monitoring Tools iyo Dashboards",
          "Aqoonsiga khaladaadka",
          "Hagaajinta waxqabadka",
          "Error handling iyo retries",
        ],
        videoUrl: VIDEO_PLACEHOLDER,
        duration: "50 daqiiqo",
      },
      {
        id: "x8",
        number: 8,
        type: "xiiso",
        title: "Xiiso 8: KPI-yada Automation-ka",
        description:
          "Baro sida loo cabbiro guusha automation-ka: KPIs, falanqaynta xogta, iyo go'aan qaadasho xog ku saleysan.",
        topics: [
          "Waa maxay KPI?",
          "KPIs-ka automation (Time Saved, Cost Reduction, Error Rate)",
          "Qalabka cabbirka",
          "Go'aan qaadasho xog ku saleysan",
        ],
        videoUrl: VIDEO_PLACEHOLDER,
        duration: "30 daqiiqo",
      },
    ],
  },
  {
    id: 9,
    slug: "todobaad-9",
    title: "Mashruucyo Isticmaalaya AI Automation",
    titleEn: "Real Projects with AI Automation",
    summary:
      "Ku dabaq wax kasta oo aad baratay: mashaariic dhab ah oo AI Automation ah, SDLC, iyo qorshaha mashruucaaga kama dambaysta ah.",
    level: "Sare",
    track: "Mashruuc",
    icon: "Rocket",
    color: "pink",
    days: "Isniin & Arbaco",
    lessons: [
      {
        id: "c17",
        number: 17,
        type: "cashar",
        title: "Mashaariic Dhab ah oo AI Automation ah",
        description:
          "Falanqee mashaariic dhab ah oo isticmaalaya AI iyo Automation warshado kala duwan: adeegga macaamiisha, caafimaadka, waxbarashada, maaliyadda.",
        topics: [
          "Mashaariicda guuleystay ee AI Automation",
          "Dhibaatooyinka ay xalliyaan",
          "Fursadaha ganacsi",
          "Doorka AI ee horumarinta bulshada",
        ],
        videoUrl: VIDEO_PLACEHOLDER,
        duration: "55 daqiiqo",
      },
      {
        id: "c18",
        number: 18,
        type: "cashar",
        title: "Horumarinta Software (SDLC, Agile, DevOps)",
        description:
          "Faham habka horumarinta software-ka marka la dhisayo nidaamyada AI: SDLC, Agile, DevOps, amniga iyo dayactirka.",
        topics: [
          "Software Development Life Cycle (SDLC)",
          "Planning → Design → Implementation → Testing → Maintenance",
          "Agile, Waterfall, DevOps",
          "Amniga iyo miisaanka nidaamyada",
        ],
        videoUrl: VIDEO_PLACEHOLDER,
        duration: "50 daqiiqo",
      },
      {
        id: "x9",
        number: 9,
        type: "xiiso",
        title: "Xiiso 9: Qorshaha Mashruucaaga",
        description:
          "Qorshee mashruucaaga AI Automation ee kama dambaysta ah: ujeeddooyin, qalab, jadwal, iyo miisaaniyad.",
        topics: [
          "Aqoonsiga dhibaato dhab ah",
          "Qeexidda ujeeddooyinka",
          "Xulashada qalabka",
          "Jadwalka iyo miisaaniyadda mashruuca",
        ],
        videoUrl: VIDEO_PLACEHOLDER,
        duration: "40 daqiiqo",
      },
    ],
  },
  {
    id: 10,
    slug: "todobaad-10",
    title: "Soo Koobida iyo Mustaqbalka",
    titleEn: "Summary & The Future",
    summary:
      "Soo koobida koorsada oo dhan, bandhigga mashaariicda ardayda, ikhtiyaarada mustaqbalka (shaqo, freelancing), iyo shahaado bixin.",
    level: "Sare",
    track: "Mashruuc",
    icon: "GraduationCap",
    color: "purple",
    days: "Isniin & Arbaco",
    lessons: [
      {
        id: "c19",
        number: 19,
        type: "cashar",
        title: "Soo Koobida: Horumarka iyo Fursadaha Mustaqbalka",
        description:
          "Dib u eegis guud oo koorsada: horumarka laga gaaray, ikhtiyaarada mustaqbalka (shaqooyin, freelancing), iyo fursadaha cusub.",
        topics: [
          "Dib u eegis dhammaan casharrada",
          "Shaqooyinka AI & Automation",
          "Freelancing (Upwork, Fiverr)",
          "Barashada dheeraadka ah",
          "Talooyin sii wadista horumarka",
        ],
        videoUrl: VIDEO_PLACEHOLDER,
        duration: "50 daqiiqo",
      },
      {
        id: "c20",
        number: 20,
        type: "cashar",
        title: "Bandhigga Mashaariicda iyo Shahaado Bixin",
        description:
          "Ardaydu waxay soo bandhigayaan mashaariicdooda AI Automation, la wadaagayaan khibradaha, waxaana la qabanayaa shahaado bixin.",
        topics: [
          "Bandhigyada mashaariicda ardayda",
          "Wadaagista khibradaha iyo caqabadaha",
          "Dhisidda bulsho barasho joogto ah",
          "Shahaado bixin iyo dabaaldeg",
        ],
        videoUrl: VIDEO_PLACEHOLDER,
        duration: "60 daqiiqo",
      },
      {
        id: "x10",
        number: 10,
        type: "xiiso",
        title: "Xiiso 10: Wadaagista Khibradaha iyo Guulaha",
        description:
          "Fursad aad ku wadaagto khibradahaaga, mashruucaaga, iyo guulahaaga — kuna xiriirto ardayda kale.",
        topics: [
          "Wadaagista mashruucaaga",
          "Feedback iyo dood",
          "Xiriirka bulshada ardayda",
          "Tallaabooyinka xiga",
        ],
        videoUrl: VIDEO_PLACEHOLDER,
        duration: "30 daqiiqo",
      },
    ],
  },
];

/** Knowledge Base categories built from course reference material */
export interface KBArticle {
  id: string;
  title: string;
  description: string;
  content: string; // markdown
  category: string;
  weekRef?: number;
}

export interface KBCategory {
  id: string;
  title: string;
  description: string;
  icon: string;
  articles: KBArticle[];
}

export const KNOWLEDGE_BASE: KBCategory[] = [
  {
    id: "ai-basics",
    title: "Aasaaska AI & ML",
    description: "Fahamka Sirdoonka Macmalka ah iyo Barashada Mashiinka",
    icon: "Brain",
    articles: [
      {
        id: "what-is-ai",
        title: "Waa maxay AI (Sirdoonka Macmalka ah)?",
        description: "Qeexidda AI, taariikhdiisa, iyo noocyadiisa",
        category: "ai-basics",
        weekRef: 1,
        content: `## Waa maxay AI?

Sirdoonka Macmalka ah (Artificial Intelligence - AI) waa tignoolajiyad u ogolaata kombiyuutarrada inay sameeyaan hawlo u baahan caqli aadane, sida fahamka luqadda, aqoonsiga sawirrada, iyo go'aan qaadashada.

### Noocyada AI

| Nooca | Sharaxaad | Tusaale |
|---|---|---|
| **Narrow AI** | AI u shaqeeya hal hawl oo gaar ah | Siri, ChatGPT, Google Translate |
| **General AI** | AI la mid ah caqliga aadanaha (weli lama gaarin) | — |
| **Super AI** | AI ka sarreeya caqliga aadanaha (aragti) | — |

### Taariikhda Gaaban
- **1950:** Alan Turing wuxuu soo bandhigay "Turing Test"
- **1956:** Ereyga "Artificial Intelligence" ayaa la abuuray (Dartmouth Conference)
- **2012:** Deep Learning ayaa kacaan ku sameeyay AI
- **2022:** ChatGPT ayaa AI u keenay dadweynaha`,
      },
      {
        id: "machine-learning",
        title: "Machine Learning — Hababka Barashada Mashiinka",
        description: "Supervised, Unsupervised, iyo Reinforcement Learning",
        category: "ai-basics",
        weekRef: 1,
        content: `## Machine Learning (ML)

Barashada Mashiinka waa qayb ka mid ah AI oo u ogolaata nidaamyada inay si toos ah uga bartaan xogta iyagoon si cad loo barnaamijayn.

### Saddexda Nooc ee ML

1. **Supervised Learning (Barasho la kormeeray):** Mashiinka waxaa lagu tababaraa xog leh jawaabo sax ah (labeled data). Tusaale: aqoonsiga email spam ah.
2. **Unsupervised Learning (Barasho aan la kormeerin):** Mashiinku wuxuu ka helaa qaabab xog aan calaamadaysnayn. Tusaale: kala qaybinta macaamiisha.
3. **Reinforcement Learning (Barasho xoojin):** Mashiinku wuxuu wax ku bartaa abaalmarin iyo ciqaab. Tusaale: AI ciyaaraha.

### Algorithms-ka Aasaasiga ah
- **Regression** — saadaalinta qiyam (tusaale: qiimaha guryaha)
- **Classification** — kala saarista noocyada (tusaale: spam/ma-spam)
- **Clustering** — kooxaynta xogta isku midka ah`,
      },
      {
        id: "nlp-basics",
        title: "NLP — Habaynta Luqadda Dabiiciga ah",
        description: "Sida kombiyuutarradu u fahmaan luqadda aadanaha",
        category: "ai-basics",
        weekRef: 4,
        content: `## Natural Language Processing (NLP)

NLP waa qayb ka mid ah AI oo u ogolaata kombiyuutarrada inay fahmaan, fasiraan, oo abuuraan luqadda aadanaha.

### Hawlaha Aasaasiga ah ee NLP
- **Tokenization** — kala jarista qoraalka ereyada
- **Part-of-Speech Tagging** — aqoonsiga nooca erey kasta (magac, fal...)
- **Named Entity Recognition (NER)** — aqoonsiga magacyada (dad, meelo, shirkado)
- **Sentiment Analysis** — falanqaynta dareenka qoraalka
- **Intent Recognition** — fahamka ujeedada isticmaalaha

### Maktabadaha NLP ee Caanka ah
| Maktabad | Isticmaal |
|---|---|
| **NLTK** | Barasho iyo cilmi baaris |
| **SpaCy** | Production-ready NLP |
| **Transformers (HuggingFace)** | Models-ka casriga ah (BERT, GPT) |`,
      },
    ],
  },
  {
    id: "no-code",
    title: "Qalabka No-Code",
    description: "ManyChat, Botpress, Chatbase — dhis chatbot koodh la'aan",
    icon: "Blocks",
    articles: [
      {
        id: "manychat-guide",
        title: "Hagaha ManyChat",
        description: "Sida loo dhiso chatbot Messenger/Instagram ah",
        category: "no-code",
        weekRef: 2,
        content: `## ManyChat — Hage Degdeg ah

ManyChat waa qalab No-Code ah oo lagu dhiso chatbots-ka Facebook Messenger, Instagram, WhatsApp, iyo SMS.

### Tallaabooyinka
1. Fur akoon [manychat.com](https://manychat.com)
2. Ku xir bogga Facebook-gaaga
3. Isticmaal **Flow Builder** si aad u naqshadayso wada hadalka
4. Samee **Keywords** — ereyada kicinaya jawaabaha
5. Tijaabi oo daabac

### Waxyaabaha Muhiimka ah
- **Growth Tools** — sida loo helo subscribers
- **Sequences** — fariimo taxane ah
- **Live Chat** — la wareegista wada hadalka
- **Free plan:** ilaa 1,000 contacts`,
      },
      {
        id: "botpress-guide",
        title: "Hagaha Botpress",
        description: "Chatbot AI ah oo Knowledge Base leh",
        category: "no-code",
        weekRef: 3,
        content: `## Botpress — Hage Degdeg ah

Botpress waa platform casri ah oo lagu dhiso chatbots AI ku shaqeeya (LLM-powered), leh Knowledge Base iyo flows.

### Tallaabooyinka
1. Fur akoon [botpress.com](https://botpress.com)
2. Abuur bot cusub **Botpress Studio**
3. Ku dar **Knowledge Base** (dokumentiyo, websites)
4. Naqshadee **Workflows** — nodes iyo transitions
5. Ku hirgeli website (Webchat), Telegram, ama WhatsApp

### Faa'iidooyinka
- AI built-in (GPT-powered)
- Knowledge Base si fudud loo buuxiyo
- Hirgelin fudud (embed code)
- Free tier wanaagsan`,
      },
      {
        id: "automation-tools",
        title: "Zapier, Make, iyo n8n",
        description: "Qalabka automation ee No-Code",
        category: "no-code",
        weekRef: 8,
        content: `## Qalabka Automation ee No-Code

### Isbarbardhig

| Qalab | Fiican u | Qiimo |
|---|---|---|
| **Zapier** | Bilowga, apps badan (6000+) | Free: 100 tasks/bil |
| **Make** | Workflows adag, visual builder | Free: 1000 ops/bil |
| **n8n** | Self-hosted, xor, developers | Free (open-source) |

### Erayada Muhiimka ah
- **Trigger** — dhacdada bilowda workflow-ga (tusaale: email cusub)
- **Action** — waxa la sameeyo (tusaale: ku dar Google Sheets)
- **Scenario/Zap** — workflow dhammaystiran

### Tusaale Workflow
Email cusub (Gmail) → Soo saar xogta (AI) → Ku dar (Google Sheets) → Dir ogeysiis (Telegram)`,
      },
    ],
  },
  {
    id: "python-dev",
    title: "Python & Bot Development",
    description: "Python, APIs, Telegram Bots, WhatsApp Bots",
    icon: "Code2",
    articles: [
      {
        id: "python-basics",
        title: "Aasaaska Python",
        description: "Variables, loops, functions — bilowga Python",
        category: "python-dev",
        weekRef: 4,
        content: `## Aasaaska Python

### Variables iyo Data Types
\`\`\`python
magac = "Cali"        # string
da = 25               # integer
qiimo = 19.99         # float
waa_arday = True      # boolean
\`\`\`

### If/Else
\`\`\`python
if da >= 18:
    print("Waad qaan gaartay")
else:
    print("Weli yar")
\`\`\`

### Loops
\`\`\`python
for i in range(5):
    print(f"Tirada: {i}")
\`\`\`

### Functions
\`\`\`python
def salaan(magac):
    return f"Salaan, {magac}!"

print(salaan("Cali"))  # Salaan, Cali!
\`\`\``,
      },
      {
        id: "python-apis",
        title: "Python iyo APIs (requests)",
        description: "Sida loo isticmaalo APIs-ka Python",
        category: "python-dev",
        weekRef: 5,
        content: `## Python iyo APIs

### Rakibidda
\`\`\`bash
pip install requests
\`\`\`

### GET Request
\`\`\`python
import requests

r = requests.get("https://api.exchangerate-api.com/v4/latest/USD")
data = r.json()
print(data["rates"]["KES"])
\`\`\`

### POST Request (API Key)
\`\`\`python
import requests

headers = {"Authorization": "Bearer API_KEY_KAAGA"}
payload = {"model": "gpt-4o-mini", "messages": [{"role": "user", "content": "Salaan!"}]}
r = requests.post("https://api.openai.com/v1/chat/completions", json=payload, headers=headers)
print(r.json()["choices"][0]["message"]["content"])
\`\`\`

### Talooyin
- Marnaba API key-gaaga ha ku qorin koodhka — isticmaal environment variables
- Isticmaal \`try/except\` si aad u maarayso khaladaadka`,
      },
      {
        id: "telegram-bot",
        title: "Dhisidda Telegram Bot",
        description: "BotFather + python-telegram-bot",
        category: "python-dev",
        weekRef: 6,
        content: `## Dhisidda Telegram Bot (Python)

### 1. Ka abuuro bot BotFather
1. Fur Telegram, raadi **@BotFather**
2. Dir \`/newbot\` — bixi magac iyo username
3. Kaydso **token-ka** la ku siiyay

### 2. Rakib maktabadda
\`\`\`bash
pip install python-telegram-bot
\`\`\`

### 3. Koodhka Bot-ka
\`\`\`python
from telegram import Update
from telegram.ext import Application, CommandHandler, MessageHandler, filters, ContextTypes

async def start(update: Update, context: ContextTypes.DEFAULT_TYPE):
    await update.message.reply_text("Salaan! Waan ku caawin karaa.")

async def echo(update: Update, context: ContextTypes.DEFAULT_TYPE):
    await update.message.reply_text(f"Waxaad tiri: {update.message.text}")

app = Application.builder().token("TOKEN_KAAGA").build()
app.add_handler(CommandHandler("start", start))
app.add_handler(MessageHandler(filters.TEXT, echo))
app.run_polling()
\`\`\`

### 4. Deploy (24/7)
\`\`\`bash
pm2 start bot.py --interpreter python3
pm2 save
\`\`\``,
      },
      {
        id: "whatsapp-bot",
        title: "Dhisidda WhatsApp Bot",
        description: "Meta Cloud API + webhooks",
        category: "python-dev",
        weekRef: 7,
        content: `## Dhisidda WhatsApp Bot

### Xulashooyinka
| Hab | Faa'iido | Xaddidaad |
|---|---|---|
| **Meta Cloud API** | Rasmi, bilaash bilowga | Verification loo baahan yahay |
| **Twilio** | Fudud, docs wanaagsan | Qiimo dheeri ah |

### Tallaabooyinka (Meta Cloud API)
1. Fur akoon [developers.facebook.com](https://developers.facebook.com)
2. Abuur App → ku dar **WhatsApp product**
3. Hel **test number** iyo **access token**
4. Deji **webhook** (URL server-kaaga)

### Webhook Python (Flask)
\`\`\`python
from flask import Flask, request
import requests

app = Flask(__name__)

@app.route("/webhook", methods=["POST"])
def webhook():
    data = request.json
    # ka jawaab fariinta halkan
    return "OK", 200

app.run(port=5000)
\`\`\`

### Talooyin
- Isticmaal **Message Templates** fariimaha ganacsiga
- Ilaali xeerarka WhatsApp (spam ma ogola)`,
      },
    ],
  },
  {
    id: "career",
    title: "Mashaariic & Xirfad",
    description: "KPIs, SDLC, freelancing, iyo fursadaha shaqo",
    icon: "TrendingUp",
    articles: [
      {
        id: "kpis",
        title: "KPI-yada Automation-ka",
        description: "Sida loo cabbiro guusha automation-ka",
        category: "career",
        weekRef: 8,
        content: `## KPI-yada Automation-ka

KPI (Key Performance Indicator) waa tilmaame lagu cabbiro guusha.

### KPIs-ka Muhiimka ah
| KPI | Sharaxaad |
|---|---|
| **Time Saved** | Waqtiga la badbaadiyay (saacado/todobaad) |
| **Cost Reduction** | Kharashka la dhimay |
| **Error Rate** | Heerka khaladaadka (kahor/kadib) |
| **Response Time** | Waqtiga jawaabta macaamiisha |
| **Conversion Rate** | Boqolkiiba beddelka iibka |

### Sida loo isticmaalo
1. Qeex KPI-yada ka hor bilowga mashruuca
2. Cabbir xaaladda hore (baseline)
3. Kormeer si joogto ah (dashboard)
4. Hagaaji iyadoo lagu saleynayo xogta`,
      },
      {
        id: "sdlc",
        title: "SDLC — Horumarinta Software",
        description: "Planning ilaa Maintenance",
        category: "career",
        weekRef: 9,
        content: `## Software Development Life Cycle (SDLC)

### Lixda Tallaabo
1. **Planning** — qeexidda baahida iyo baaxadda
2. **Analysis** — falanqaynta shuruudaha
3. **Design** — naqshadaynta nidaamka
4. **Implementation** — qorista koodhka
5. **Testing** — tijaabinta (unit, integration, UAT)
6. **Maintenance** — dayactirka joogtada ah

### Hababka Casriga ah
- **Agile** — horumar degdeg ah, sprints gaagaaban, feedback joogto ah
- **Waterfall** — tallaabo-tallaabo toos ah
- **DevOps** — isku dhafka development iyo operations (CI/CD)`,
      },
      {
        id: "freelancing",
        title: "Freelancing iyo Fursadaha Shaqo",
        description: "Sida looga shaqeysto xirfadaha AI & Automation",
        category: "career",
        weekRef: 10,
        content: `## Fursadaha Shaqo ee AI & Automation

### Meelaha Freelancing-ka
| Platform | Nooca shaqada |
|---|---|
| **Upwork** | Mashaariic waaweyn, clients joogto ah |
| **Fiverr** | Adeegyo gaagaaban (gigs) |
| **Toptal** | Heer sare (imtixaan loo baahan) |

### Adeegyada aad iibin karto
- Dhisidda chatbots (ManyChat, Botpress) — $200–$2,000/mashruuc
- Telegram/WhatsApp bots (Python) — $300–$3,000/mashruuc
- Automation workflows (Zapier, Make) — $150–$1,500/mashruuc
- AI integration adeegyada ganacsiga

### Talooyin Guul
1. Dhis portfolio — 3-5 mashruuc oo muuqda
2. Bilow qiimo yar, kor u qaad markaad reviews hesho
3. Ku takhasus niche gaar ah (tusaale: bots-ka ganacsiga Soomaalida)
4. Baro sida loo qoro proposals wanaagsan`,
      },
    ],
  },
];

/** Public info links */
export interface InfoLink {
  title: string;
  description: string;
  url: string;
  icon: string;
  category: string;
}

export const INFO_LINKS: InfoLink[] = [
  { title: "ManyChat", description: "Qalabka No-Code ee Messenger & Instagram bots", url: "https://manychat.com", icon: "MessageSquare", category: "Qalab" },
  { title: "Botpress", description: "Platform AI chatbot oo casri ah", url: "https://botpress.com", icon: "Bot", category: "Qalab" },
  { title: "Zapier", description: "Automation — isku xir 6000+ apps", url: "https://zapier.com", icon: "Zap", category: "Qalab" },
  { title: "Make", description: "Visual automation builder", url: "https://make.com", icon: "Workflow", category: "Qalab" },
  { title: "n8n", description: "Automation open-source oo xor ah", url: "https://n8n.io", icon: "GitBranch", category: "Qalab" },
  { title: "Python.org", description: "Barta rasmiga ah ee Python", url: "https://python.org", icon: "Code2", category: "Barasho" },
  { title: "python-telegram-bot", description: "Maktabadda Telegram bots ee Python", url: "https://python-telegram-bot.org", icon: "Send", category: "Barasho" },
  { title: "WhatsApp Business API", description: "Docs-ka rasmiga ah ee Meta", url: "https://developers.facebook.com/docs/whatsapp", icon: "Smartphone", category: "Barasho" },
  { title: "OpenAI Platform", description: "API-ga ChatGPT ee developers-ka", url: "https://platform.openai.com", icon: "Sparkles", category: "AI" },
  { title: "Google AI Studio", description: "Gemini API — bilaash ku bilow", url: "https://aistudio.google.com", icon: "Brain", category: "AI" },
  { title: "HuggingFace", description: "Models-ka AI ee open-source", url: "https://huggingface.co", icon: "Boxes", category: "AI" },
  { title: "GitHub — Somalibot", description: "Koodhka mashruuca Somalibot", url: "https://github.com/Caawiyebot/Somalibot", icon: "Github", category: "Mashruuc" },
];
