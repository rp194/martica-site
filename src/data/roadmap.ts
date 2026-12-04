import type { CommitmentRow, RoadmapPhase, TimelinePhase } from '../types/proposal';

export const COMMITMENT_ROWS: CommitmentRow[] = [
  {
    priority: 'P0',
    tagVariant: 'mvp',
    feature: 'Tenant & Workspace',
    acceptance: 'ایجاد دو Tenant مستقل با عضویت و فضای کاری مجزا',
    status: 'تعهد قطعی ۴۸ ساعت',
  },
  {
    priority: 'P0',
    tagVariant: 'mvp',
    feature: 'Agent Registry',
    acceptance: 'ثبت معتبر Node با توکن قابل ابطال و نمایش Online/Offline',
    status: 'تعهد قطعی ۴۸ ساعت',
  },
  {
    priority: 'P0',
    tagVariant: 'mvp',
    feature: 'Public Gateway',
    acceptance: 'عبور درخواست HTTP واقعی از درگاه اینترنتی به سرویس محلی مجاز',
    status: 'تعهد قطعی ۴۸ ساعت',
  },
  {
    priority: 'P0',
    tagVariant: 'mvp',
    feature: 'Private Access',
    acceptance: 'اتصال کاربر احرازشده با مجوز منبع و رد دسترسی بدون مجوز',
    status: 'تعهد قطعی ۴۸ ساعت',
  },
  {
    priority: 'P0',
    tagVariant: 'mvp',
    feature: 'Tenant Isolation',
    acceptance: 'رد قطعی تلاش خواندن یا تغییر Resource بین دو Tenant',
    status: 'تعهد قطعی ۴۸ ساعت',
  },
  {
    priority: 'P0',
    tagVariant: 'mvp',
    feature: 'Topology & Audit',
    acceptance: 'نمایش زنده Node و Session، ثبت رخداد و لغو دسترسی',
    status: 'تعهد قطعی ۴۸ ساعت',
  },
  {
    priority: 'P1',
    tagVariant: 'stretch',
    feature: 'Inspector سبک / تکمیلی',
    acceptance: 'متادیتای درخواست (روش، وضعیت، زمان) بدون رازها؛ فایل یا ترمینال فقط در صورت ظرفیت',
    status: 'تکمیلی مشروط به P0',
  },
  {
    priority: 'آینده',
    tagVariant: 'future',
    feature: 'Full Mesh، Billing، Site-to-Site، Remote Desktop کامل',
    acceptance: 'خارج از تعهد اجرایی مسابقه',
    status: 'نقشه راه توسعه',
  },
];

export const EXECUTION_TIMELINE: TimelinePhase[] = [
  {
    num: '01',
    hours: 'ساعت ۰ تا ۴',
    title: 'قفل Scope و قراردادها',
    description: 'تثبیت قراردادهای هسته، مدل دامنه و تست پایه اتصال.',
  },
  {
    num: '02',
    hours: 'ساعت ۴ تا ۱۶',
    title: 'هسته Agent و Gateway',
    description: 'ثبت Tenant/Agent و نخستین ارتباط واقعی End-to-End.',
  },
  {
    num: '03',
    hours: 'ساعت ۱۶ تا ۲۸',
    title: 'Policy و مسیر خصوصی',
    description: 'اعمال دسترسی عمومی/خصوصی، ابطال مجوز و ثبت رخداد.',
  },
  {
    num: '04',
    hours: 'ساعت ۲۸ تا ۳۸',
    title: 'UI، Topology و جداسازی',
    description: 'اتصال داشبورد، نمایش Audit و آزمون منفی دو Tenant.',
    accent: true,
  },
  {
    num: '05',
    hours: 'ساعت ۳۸ تا ۴۴',
    title: 'استقرار و Contract Test',
    description: 'پایدارسازی، تست قرارداد Adapterها و قابلیت P1 در صورت ظرفیت.',
    accent: true,
  },
  {
    num: '06',
    hours: 'ساعت ۴۴ تا ۴۸',
    title: 'توقف فیچر و تمرین دمو',
    description: 'تمرین دموی زنده، گردآوری شواهد و ضبط ویدئوی پشتیبان.',
    accent: true,
  },
];

export const POST_HACKATHON_ROADMAP: RoadmapPhase[] = [
  {
    phase: 'فاز ۱',
    title: 'Hackathon MVP',
    description: 'Vertical Slice چندمستاجری، Gateway و Audit',
    accent: true,
  },
  {
    phase: 'فاز ۲',
    title: 'Private Connectivity',
    description: 'شبکه خصوصی، Private DNS و P2P/Relay',
  },
  {
    phase: 'فاز ۳',
    title: 'Collaboration',
    description: 'انتقال فایل پیشرفته، ترمینال و پشتیبانی با رضایت',
  },
  {
    phase: 'فاز ۴',
    title: 'Enterprise',
    description: 'SSO، سیاست پیشرفته، Gateway منطقه‌ای و Billing',
  },
  {
    phase: 'فاز ۵',
    title: 'Intelligent',
    description: 'هویت سرویس برای عامل‌های هوشمند و اتوماسیون',
  },
];
