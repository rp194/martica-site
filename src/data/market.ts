import type { CompetitorRow, JtbdCard, PricingTier, ReferenceLink } from '../types/proposal';

export const COMPETITOR_ROWS: CompetitorRow[] = [
  {
    name: 'ngrok',
    category: 'API & Developer Tunnel',
    capabilities: 'انتشار سرویس محلی، سیاست ترافیک و احراز هویت، Traffic Inspector و Replay.',
    hypothesis: 'یک جریان ساده تیمی برای انتشار سرویس، دعوت موقت، لغو مجوز و گزارش رخداد در Workspace مشخص.',
  },
  {
    name: 'Tailscale',
    category: 'Private Network & Funnel',
    capabilities:
      'اتصال دستگاه‌ها در Tailnet، سیاست دسترسی؛ Serve برای دسترسی خصوصی، Funnel برای انتشار عمومی، اشتراک فایل و SSH.',
    hypothesis:
      'تمرکز بر اشتراک سریع API آزمایشی و مدیریت سطح Resource، بدون نیاز به توضیح مفاهیم گسترده شبکه به کاربر آغازین.',
  },
  {
    name: 'Cloudflare Tunnel + Access',
    category: 'Zero Trust & Public Routes',
    capabilities: 'انتشار برنامه محلی از مسیر Tunnel و تعریف سیاست‌های دسترسی برای کاربران و برنامه‌ها.',
    hypothesis: 'جریان سبک ویژه توسعه و QA با تنظیمات حداقلی و مشاهده چرخه دسترسی در یک محیط کاری.',
  },
  {
    name: 'DNSLab',
    category: 'DDNS & Reverse Proxy',
    capabilities:
      'انتشار سرویس محلی بدون IP ثابت با Reverse Proxy (معرفی پشتیبانی HTTP، HTTPS، TCP و UDP در وب‌سایت رسمی).',
    hypothesis: 'فرضیه تمایز در چرخه تیمی Resource، دعوت، ابطال مجوز و Audit چندمستاجری؛ نیازمند مقایسه عملی است.',
  },
];

export const COMPETITOR_SOURCES: ReferenceLink[] = [
  { label: 'ngrok Endpoints', url: 'https://ngrok.com/docs/gateway/endpoints/http' },
  { label: 'ngrok Inspector', url: 'https://ngrok.com/docs/obs/traffic-inspection/http-requests' },
  { label: 'Tailscale Funnel', url: 'https://tailscale.com/docs/features/tailscale-funnel' },
  { label: 'Tailscale Access', url: 'https://tailscale.com/docs/features/access-control' },
  { label: 'Cloudflare Tunnel', url: 'https://developers.cloudflare.com/tunnel/get-started/' },
  {
    label: 'Cloudflare Access',
    url: 'https://developers.cloudflare.com/cloudflare-one/access-controls/policies/policy-management/',
  },
  { label: 'DNSLab', url: 'https://dnslab.link/' },
];

export const JTBD_CARDS: JtbdCard[] = [
  {
    role: 'Developer',
    statement: 'می‌خواهم سرویس محلی را بدون Deploy تازه برای بازبینی منتشر کنم و دسترسی را کنترل کنم.',
  },
  {
    role: 'QA Member',
    statement: 'می‌خواهم بدون تنظیمات شبکه یا نصب Agent، با مجوز مشخص سرویس را تست کنم.',
  },
  {
    role: 'Team Lead / DevOps',
    statement: 'می‌خواهم مجوزها را یکجا ببینم، ابطال کنم و ردپای رخدادها را بررسی کنم.',
  },
];

export const PRICING_TIERS: PricingTier[] = [
  {
    tier: 'Free',
    audience: 'توسعه‌دهنده مستقل',
    valueAxis: 'یک Workspace، تعداد محدود Endpoint و سقف ترافیک Relay؛ جذب و تجربه اولیه',
  },
  {
    tier: 'Team',
    audience: 'تیم‌های نرم‌افزاری',
    valueAxis: 'اشتراک ماهانه بر اساس اعضای فعال و Endpoint؛ Workspace مشترک و سیاست دسترسی',
  },
  {
    tier: 'Business',
    audience: 'شرکت‌ها',
    valueAxis: 'اشتراک ماهانه + سهمیه ترافیک و نگهداری Audit؛ دسترسی پیشرفته و پشتیبانی',
  },
  {
    tier: 'Enterprise',
    audience: 'سازمان‌های بزرگ',
    valueAxis: 'قرارداد سازمانی بر مبنای ظرفیت، SLA، SSO و گزینه استقرار اختصاصی احتمالی',
  },
];

export const SUCCESS_METRICS = [
  {
    label: 'زمان اولین اتصال موفق:',
    text: 'فاصله شروع راه‌اندازی Workspace و Agent تا دریافت اولین پاسخ موفق از یک دستگاه خارج از شبکه محلی.',
  },
  {
    label: 'کیفیت و پایداری مسیر داده:',
    text: 'نسبت درخواست‌های موفق و تأخیر رفت‌وبرگشت در مجموعه آزمون تکرارپذیر؛ ثبت قطع و وصل Agent.',
  },
  {
    label: 'امنیت و جداسازی:',
    text: 'آزمون پذیرش و رد دسترسی، لغو توکن و جلوگیری از خواندن یا تغییر Resource بین دو Tenant.',
  },
  {
    label: 'بهره‌وری اقتصادی:',
    text: 'اندازه‌گیری ترافیک عبوری از Relay و هزینه زیرساخت به‌ازای Workspace فعال، بدون فرض حاشیه سود.',
  },
  {
    label: 'مرز ادعا:',
    text: 'تا زمان اجرای آزمایش و پایلوت، هیچ عددی درباره سرعت، پایداری، درآمد یا صرفه‌جویی به‌عنوان نتیجه واقعی ارائه نمی‌شود.',
  },
] as const;
