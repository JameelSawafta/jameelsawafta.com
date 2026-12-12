/**
 * All of the site's hand-written content lives in this file.
 *
 * Every user-facing string is a `T` ({ en, ar }) so both languages stay side by side.
 * Live data (repositories, stars, pull requests, contributions) comes from
 * src/data/github.json, which scripts/fetch-github.mjs writes at build time.
 */

export type Lang = 'en' | 'ar';
export type T = Record<Lang, string>;

/** Left-to-right mark: keeps tokens such as ".NET" intact inside Arabic text. */
const LRM = '‎';

export const profile = {
  name: { en: 'Jameel Sawafta', ar: 'جميل صوافطه' } as T,
  role: {
    en: 'Software Engineer — Backend, Linux, Rust',
    ar: 'مهندس برمجيات — أنظمة خلفية، Linux، Rust',
  } as T,
  tagline: {
    en: 'I build reliable backend systems and integrations, and spend my free time inside Linux, Rust and open source.',
    ar: 'أبني أنظمة خلفية وتكاملات موثوقة، وأقضي وقتي الحر بين Linux وRust والمصادر المفتوحة.',
  } as T,
  location: { en: 'Tubas, Palestine', ar: 'طوباس، فلسطين' } as T,
  email: 'jameel@jameelsawafta.com',
  github: 'JameelSawafta',
  links: {
    github: 'https://github.com/JameelSawafta',
    linkedin: 'https://www.linkedin.com/in/jameelsawafta',
  },
  /** Short "now" line shown in the hero. */
  now: [
    {
      en: 'Software Engineer at Foothill Technology Solutions',
      ar: 'مهندس برمجيات في Foothill Technology Solutions',
    },
    {
      en: 'Contributing to GPUI, the UI framework behind Zed',
      ar: 'أساهم في GPUI، إطار الواجهات الذي بُني عليه محرر Zed',
    },
  ] as T[],
};

/** Short professional summary used at the top of the CV page (/cv, English only). */
export const cvSummary: T = {
  en: 'Software engineer at Foothill Technology Solutions (Restaurant365 client), building production backend services with C#, .NET, Java, Spring Boot and PostgreSQL, and Model Context Protocol (MCP) integrations for AI tools. Open-source contributor to GPUI, the UI framework behind the Zed editor, and author of three published dwm patches. Arch Linux user focused on Rust and systems programming.',
  ar: `مهندس برمجيات في Foothill Technology Solutions لصالح Restaurant365، أطوّر خدمات خلفية تعمل في بيئة الإنتاج باستخدام C# و${LRM}.NET وJava وSpring Boot وPostgreSQL، وتكاملات Model Context Protocol (MCP) لأدوات الذكاء الاصطناعي. مساهم في GPUI، إطار الواجهات الذي بُني عليه محرر Zed، ومؤلف ثلاث إضافات منشورة لـdwm. أستخدم Arch Linux وأركّز على Rust وبرمجة الأنظمة.`,
};

export const bio: T[] = [
  {
    en: 'I’m a software engineer from Tubas, Palestine. I build backend systems for production software, and lately the integrations that let AI tools work with real business data.',
    ar: 'أنا مهندس برمجيات من طوباس في فلسطين. أبني أنظمة خلفية (Backend) لبرمجيات تعمل في بيئة الإنتاج، ومؤخراً التكاملات التي تتيح لأدوات الذكاء الاصطناعي العمل مع بيانات الأعمال الحقيقية.',
  },
  {
    en: 'At Foothill Technology Solutions I work with Restaurant365. I started on production backend services in the Payroll domain — C#, .NET, Java, Spring Boot and PostgreSQL — and I also design Model Context Protocol (MCP) integrations that let AI agents work with restaurant tools and contextual data.',
    ar: `في Foothill Technology Solutions أعمل مع Restaurant365. بدأت بتطوير خدمات خلفية تعمل في بيئة الإنتاج ضمن مجال الرواتب (Payroll) باستخدام C# و${LRM}.NET وJava وSpring Boot وPostgreSQL، كما أصمّم تكاملات Model Context Protocol (MCP) تتيح لوكلاء الذكاء الاصطناعي التعامل مع أدوات المطاعم وبياناتها.`,
  },
  {
    en: 'Outside work I live in Linux: Arch with dwm, three patches of mine published on suckless.org, and a growing love for Rust and systems programming — most recently through contributions to GPUI, the GPU-accelerated UI framework behind the Zed editor.',
    ar: 'خارج العمل، Linux هو بيئتي اليومية: أستخدم Arch مع dwm، ولي ثلاث إضافات (patches) منشورة على suckless.org، وشغف متزايد بلغة Rust وبرمجة الأنظمة، وآخر ذلك مساهماتي في GPUI، إطار الواجهات المسرَّع بالـGPU الذي بُني عليه محرر Zed.',
  },
];

/**
 * The neofetch-style card in the About section. Like real terminal output it is shown
 * in English, left to right, on both language versions. Keep values short (about 28
 * characters) so they fit beside the logo, and only list things that are true.
 */
export const neofetch = {
  user: 'jameel',
  host: 'arch',
  rows: [
    ['OS', 'Arch Linux'],
    ['WM', 'dwm + 3 published patches'],
    ['Work', 'Software Engineer @ Foothill'],
    ['Stack', 'C#/.NET, Java, PostgreSQL'],
    ['Learning', 'Rust, systems programming'],
    ['Contrib', 'GPUI (Zed), dwm'],
    ['Home', 'Tubas, Palestine'],
    ['Uni', 'B.Sc. Comp. Systems Eng.'],
  ] as [string, string][],
};

/**
 * Open-source work in other people's projects.
 * Pull requests listed under `repos` are pulled live from GitHub at build time.
 */
export const openSource = {
  gpui: {
    title: { en: 'GPUI', ar: 'GPUI' } as T,
    org: 'zed-industries',
    role: { en: 'Contributor', ar: 'مساهم' } as T,
    description: {
      en: 'GPUI is the GPU-accelerated UI framework in Rust that powers the Zed editor. My work focuses on the Windows platform layer and right-to-left text: laying out RTL paragraphs, caret placement, window activation and prompt layout.',
      ar: 'GPUI هو إطار واجهات مستخدم مكتوب بـRust ومسرَّع بالـGPU، وهو أساس محرر Zed. تتركّز مساهماتي على طبقة نظام Windows وعلى النصوص من اليمين إلى اليسار: ترتيب الفقرات العربية، وموضع المؤشر، وتفعيل النوافذ، وتخطيط مربعات الحوار.',
    } as T,
    repos: ['zed-industries/gpui', 'zed-industries/zed'],
    url: 'https://github.com/zed-industries/gpui/pulls?q=is%3Apr+author%3AJameelSawafta',
  },
  dwm: {
    title: { en: 'suckless dwm', ar: 'suckless dwm' } as T,
    role: { en: 'Patch author · 2025 – present', ar: 'مؤلف إضافات · 2025 – الآن' } as T,
    description: {
      en: 'Three published patches for dwm, the minimalist dynamic window manager for X11, written in C.',
      ar: 'ثلاث إضافات منشورة لـdwm، مدير النوافذ الديناميكي البسيط لـX11، مكتوبة بلغة C.',
    } as T,
    patches: [
      {
        name: 'swapwindows',
        url: 'https://dwm.suckless.org/patches/swapwindows/',
        description: {
          en: 'Swap windows across monitors while keeping focus and layout behaving correctly.',
          ar: 'تبديل النوافذ بين الشاشات مع الحفاظ على التركيز والتخطيط بشكل صحيح.',
        } as T,
      },
      {
        name: 'swapmonitors',
        url: 'https://dwm.suckless.org/patches/swapmonitors/',
        description: {
          en: 'Exchange tagsets and their clients between monitors.',
          ar: 'تبادل مجموعات الوسوم (tagsets) ونوافذها بين الشاشات.',
        } as T,
      },
      {
        name: 'clkanywhere',
        url: 'https://dwm.suckless.org/patches/clkanywhere/',
        description: {
          en: 'Location-independent mouse bindings and extra tag navigation.',
          ar: 'اختصارات فأرة تعمل في أي مكان، وتنقّل إضافي بين الوسوم.',
        } as T,
      },
    ],
  },
};

export interface FeaturedProject {
  /** "owner/name" on GitHub; its live stats are merged in at build time. */
  repo: string;
  title: string;
  role?: T;
  description: T;
  tags: string[];
  links?: { label: T; href: string }[];
}

/** Shown first, in this order. Pinned repositories (if any) follow in the list below. */
export const featured: FeaturedProject[] = [
  {
    repo: 'JameelSawafta/rust-inline-diagnostics',
    title: 'Rust Inline Diagnostics',
    description: {
      en: 'A JetBrains IDE plugin that keeps Rust errors and warnings visible right under the affected line — no more hovering to read a diagnostic. Published on the JetBrains Marketplace.',
      ar: 'إضافة لبيئات JetBrains تُظهر أخطاء Rust وتحذيراتها مباشرة تحت السطر المعني، دون الحاجة لتمرير الفأرة لقراءتها. منشورة على JetBrains Marketplace.',
    },
    tags: ['Kotlin', 'IntelliJ Platform', 'Rust'],
    links: [
      {
        label: { en: 'Marketplace', ar: 'المتجر' },
        href: 'https://plugins.jetbrains.com/plugin/33671-rust-inline-diagnostics',
      },
    ],
  },
  {
    repo: 'nepthass/nepthass',
    title: 'NeptHass',
    description: {
      en: 'A secure, self-hosted bridge between Discord and Home Assistant: control lights and switches, monitor sensors and get real-time alerts, with per-entity permissions and an audit log. Ships as a Docker image.',
      ar: 'جسر آمن ومُستضاف ذاتياً بين Discord وHome Assistant: تحكّم بالأضواء والمفاتيح، وراقب الحساسات، واستقبل التنبيهات لحظياً، مع صلاحيات لكل جهاز وسجل تدقيق. يُوزَّع كصورة Docker.',
    },
    tags: ['Go', 'Home Assistant', 'Discord', 'Docker'],
  },
  {
    repo: 'JameelSawafta/arch-soundpad',
    title: 'Arch Soundpad',
    description: {
      en: 'A Soundpad-style app for Arch Linux: play clips into a virtual microphone mixed with your real mic, global per-clip hotkeys, a clip editor with waveform preview, and profiles.',
      ar: 'تطبيق على طريقة Soundpad لـArch Linux: تشغيل مقاطع صوتية عبر ميكروفون افتراضي ممزوج بميكروفونك الحقيقي، واختصارات عامة لكل مقطع، ومحرر مقاطع مع معاينة الموجة الصوتية، وملفات تعريف.',
    },
    tags: ['Python', 'PipeWire', 'X11'],
  },
  {
    repo: 'JameelSawafta/Travel-And-Accommodation-Booking-Platform',
    title: 'Travel & Accommodation Booking',
    description: {
      en: 'A production-style hotel booking REST API following Clean Architecture: authentication, role-based workflows, search, availability, bookings, email notifications, PDF invoices, tests and Docker.',
      ar: 'واجهة REST لحجز الفنادق بأسلوب جاهز للإنتاج وفق Clean Architecture: مصادقة، وصلاحيات حسب الدور، وبحث، وتوفّر الغرف، وحجوزات، وإشعارات بالبريد، وفواتير PDF، واختبارات، وDocker.',
    },
    tags: ['C#', 'ASP.NET Core', 'EF Core', 'SQL Server'],
  },
  {
    repo: 'JameelSawafta/CardiovascularDiseaseClassification',
    title: 'Cardiovascular Disease Classification',
    description: {
      en: 'A machine-learning classifier built with Pandas and XGBoost, with a FastAPI service that serves the trained model for inference.',
      ar: 'نموذج تعلّم آلي للتصنيف مبني بـPandas وXGBoost، مع خدمة FastAPI تتيح استخدام النموذج المدرَّب للتنبؤ.',
    },
    tags: ['Python', 'XGBoost', 'FastAPI'],
    links: [
      {
        label: { en: 'API', ar: 'الواجهة البرمجية' },
        href: 'https://github.com/JameelSawafta/ApiForCardiovascularDiseaseClassification',
      },
    ],
  },
  {
    repo: 'JameelSawafta/doctorApp',
    title: 'Doctor App',
    description: {
      en: 'A Flutter application built with GetX and Firebase, integrating external APIs and PayPal payments.',
      ar: 'تطبيق Flutter مبني بـGetX وFirebase، مع تكامل مع واجهات خارجية ومدفوعات PayPal.',
    },
    tags: ['Flutter', 'Dart', 'Firebase'],
  },
];

/** Repositories never shown in the "More on GitHub" list (forks are always hidden). */
export const hiddenRepos = ['JameelSawafta/JameelSawafta', 'JameelSawafta/test'];

/** How many other repositories to list under "More on GitHub". */
export const moreReposCount = 8;

export const skills: { group: T; items: string[] }[] = [
  { group: { en: 'Languages', ar: 'اللغات' }, items: ['C#', 'Rust', 'Java', 'Python', 'C', 'Go', 'Kotlin', 'SQL'] },
  {
    group: { en: 'Backend', ar: 'الأنظمة الخلفية' },
    items: ['.NET', 'ASP.NET Core', 'Spring Boot', 'REST APIs', 'EF Core', 'Async programming', 'API design'],
  },
  {
    group: { en: 'AI & Data', ar: 'الذكاء الاصطناعي والبيانات' },
    items: ['Model Context Protocol', 'LLM integrations', 'AI tooling', 'Data pipelines', 'Pandas', 'Machine learning'],
  },
  {
    group: { en: 'Databases', ar: 'قواعد البيانات' },
    items: ['PostgreSQL', 'SQL Server', 'Relational design', 'Query optimization', 'NoSQL'],
  },
  {
    group: { en: 'Linux & Systems', ar: 'Linux والأنظمة' },
    items: ['Arch Linux', 'dwm', 'X11', 'Shell scripting', 'Unix tooling', 'GPUI'],
  },
  {
    group: { en: 'Engineering', ar: 'الهندسة' },
    items: ['Git', 'xUnit', 'Moq', 'Automated testing', 'SOLID', 'Design patterns', 'System design', 'Docker'],
  },
];

export interface TimelineItem {
  /** "work" items go under Experience on the CV page, "education" under Education. */
  kind: 'work' | 'education';
  title: T;
  org: T;
  meta: T;
  period: T;
  points?: T[];
}

export const experience: TimelineItem[] = [
  {
    kind: 'work',
    title: { en: 'Software Engineer', ar: 'مهندس برمجيات' },
    org: { en: 'Foothill Technology Solutions', ar: 'Foothill Technology Solutions' },
    meta: { en: 'Restaurant365 client · Remote', ar: 'لصالح Restaurant365 · عن بُعد' },
    period: { en: 'Aug 2024 – Present', ar: 'آب 2024 – الآن' },
    points: [
      {
        en: 'Grew from a backend engineering internship into a full software engineering role supporting Restaurant365.',
        ar: 'تدرّجت من تدريب في هندسة الأنظمة الخلفية إلى دور مهندس برمجيات كامل يدعم Restaurant365.',
      },
      {
        en: 'Built and maintained production services in the Payroll domain with C#, .NET, ASP.NET Core, Java, Spring Boot, PostgreSQL and EF Core.',
        ar: `طوّرت وصنت خدمات إنتاجية في مجال الرواتب باستخدام C# و${LRM}.NET وASP.NET Core وJava وSpring Boot وPostgreSQL وEF Core.`,
      },
      {
        en: 'Designed Model Context Protocol (MCP) integrations that give AI applications and agents structured access to restaurant tools and data.',
        ar: 'صمّمت تكاملات Model Context Protocol (MCP) تمنح تطبيقات الذكاء الاصطناعي ووكلاءه وصولاً منظّماً إلى أدوات المطاعم وبياناتها.',
      },
      {
        en: 'Worked across LLMs, data pipelines, APIs and backend services, plus code reviews, testing and production investigations in a large codebase.',
        ar: 'عملت مع نماذج اللغة الكبيرة وخطوط البيانات والواجهات البرمجية والخدمات الخلفية، إلى جانب مراجعة الشيفرة والاختبار وتتبّع مشاكل الإنتاج في قاعدة شيفرة كبيرة.',
      },
    ],
  },
  {
    kind: 'education',
    title: { en: 'B.Sc. Computer Systems Engineering', ar: 'بكالوريوس هندسة أنظمة الحاسوب' },
    org: { en: 'Arab American University', ar: 'الجامعة العربية الأمريكية' },
    meta: { en: 'Palestine', ar: 'فلسطين' },
    period: { en: 'Oct 2019 – Jul 2024', ar: 'تشرين الأول 2019 – تموز 2024' },
  },
];

export const achievements: T[] = [
  { en: '3rd place, IEEEXtreme 2022 (university level)', ar: 'المركز الثالث في IEEEXtreme 2022 على مستوى الجامعة' },
  { en: 'Problem Solving instructor and content creator', ar: 'مدرّب ومُعدّ محتوى في حل المشكلات البرمجية' },
  {
    en: 'Organized programming contests with the Competitive Programming Club',
    ar: 'ساهمت في تنظيم مسابقات برمجية مع نادي البرمجة التنافسية',
  },
];
