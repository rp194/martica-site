export interface RationaleCard {
  num: string;
  title: string;
  variant: 'soft' | 'green';
  text: string;
  ltrHighlight?: string;
  textAfter?: string;
}

export interface ProductPillarRow {
  pillar: string;
  capabilities: string;
  value: string;
  diagramSubtitle: string;
}

export interface IaModuleItem {
  num: string;
  title: string;
  description: string;
  accentLtr?: string;
  descriptionAfter?: string;
}

export interface ProcessFlowStep {
  num: string;
  title: string;
  detail: string;
}

export interface ServiceBlueprintRow {
  layer: string;
  isLtr?: boolean;
  connectDevice: string;
  publishResource: string;
  authorizedAccess: string;
  revokeProof: string;
  evidenceRow?: boolean;
}

export interface UxEdgeStateItem {
  title: string;
  variant?: 'soft' | 'green';
  description: string;
}

export const RATIONALE_CRITERIA: RationaleCard[] = [
  {
    num: '01',
    title: 'انطباق با نیاز کاربر (User Needs)',
    variant: 'soft',
    text: 'توسعه‌دهنده و QA به یک چرخه کوتاه و بدون اصطکاک نیاز دارند: «انتشار سرویس، اعطای دسترسی موقت، لغو فوری مجوز و مشاهده ردپای رخداد»؛ بدون تنظیمات پیچیده شبکه.',
  },
  {
    num: '02',
    title: 'امکان‌پذیری بالا در ۴۸ ساعت (Feasibility)',
    variant: 'green',
    text: 'تمرکز بر یک برش عمودی واقعی (Vertical Slice HTTP) با ۶ تعهد P0 اجازه می‌دهد به‌جای وعده‌های نیمه‌کاره، یک سیستم واقعی، قابل آزمون و با جداسازی دو Tenant تحویل دهیم.',
  },
  {
    num: '03',
    title: 'نوآوری و تمایز (چرا صرفاً Wrapper نیست؟)',
    variant: 'green',
    text: 'ماتریکا به جای تولید یک URL خام، مدل دامنه یکپارچه (',
    ltrHighlight: 'Tenant → Workspace → Node → Resource → Policy',
    textAfter: ') و چرخه قابل‌آزمون «انتشار تا ابطال و Audit» را مالکیت می‌کند.',
  },
  {
    num: '04',
    title: 'مقیاس‌پذیری و تکامل‌پذیری (Scalability)',
    variant: 'soft',
    text: 'قراردادن لایه انتقال پشت Adapterهای مستقل باعث می‌شود هسته دامنه ثابت بماند و پنج ستون محصول (Connect تا Observe) به‌تدریج روی همین هسته توسعه یابند.',
  },
];

export const PRODUCT_PILLAR_ROWS: ProductPillarRow[] = [
  {
    pillar: 'Connect',
    capabilities:
      'ثبت Node و وضعیت Online/Offline در نسخه اولیه؛ کشف گره، شبکه خصوصی، Private DNS و Mesh در نقشه راه',
    value: 'اتصال امن منابع پراکنده',
    diagramSubtitle: 'پیوند منابع و گره‌ها',
  },
  {
    pillar: 'Access',
    capabilities:
      'Endpoint عمومی، Reverse Tunnel، Gateway و دسترسی مجاز به Resource در سناریوی اولیه',
    value: 'دسترسی ساده و کنترل‌شده',
    diagramSubtitle: 'دسترسی عمومی و خصوصی',
  },
  {
    pillar: 'Control',
    capabilities:
      'مدیریت Session و لغو مجوز در هسته؛ ترمینال و پشتیبانی راه دور مبتنی بر رضایت در آینده',
    value: 'پشتیبانی و عملیات مدیریت‌شده',
    diagramSubtitle: 'نشست و کنترل مجاز',
  },
  {
    pillar: 'Share',
    capabilities:
      'اشتراک لینک سرویس در MVP از مسیر Access؛ اشتراک فایل با مجوز محدود و انقضاپذیر در آینده',
    value: 'همکاری بدون ابزار جداگانه',
    diagramSubtitle: 'اشتراک امن داده',
  },
  {
    pillar: 'Observe',
    capabilities:
      'نمایش وضعیت Node و Session و رخدادهای Audit؛ Inspector و Replay کامل در مراحل بعدی',
    value: 'تشخیص خطا و مشاهده‌پذیری یکپارچه',
    diagramSubtitle: 'مشاهده و ردگیری رخداد',
  },
];

export const IA_MODULES: IaModuleItem[] = [
  {
    num: '01',
    title: 'Overview',
    description: 'سلامت اتصال، فعالیت اخیر و اقدام اصلی ',
    accentLtr: 'Publish Resource',
    descriptionAfter: '.',
  },
  {
    num: '02',
    title: 'Nodes',
    description: 'اتصال Agent با توکن قابل ابطال، وضعیت Online/Offline و مدیریت دستگاه.',
  },
  {
    num: '03',
    title: 'Resources',
    description: 'ثبت سرویس‌های محلی، تعریف Endpoint و بررسی سلامت پاسخگویی.',
  },
  {
    num: '04',
    title: 'Access',
    description: 'تعریف مجوز، اعضای مجاز Workspace و ابطال آنی دسترسی.',
  },
  {
    num: '05',
    title: 'Topology',
    description: 'نمایش زنده ارتباط Gateway، Node، Resource و Sessionهای فعال.',
  },
  {
    num: '06',
    title: 'Audit',
    description: 'تاریخچه رخدادهای مجاز، غیرمجاز و ابطال مجوز در محدوده Tenant.',
  },
];

export const DEV_FLOW_STEPS: ProcessFlowStep[] = [
  { num: '01', title: 'ورود', detail: 'انتخاب Workspace' },
  { num: '02', title: 'اتصال Agent', detail: 'توکن قابل ابطال' },
  { num: '03', title: 'انتشار Resource', detail: 'ثبت سرویس و Endpoint' },
  { num: '04', title: 'اعطای مجوز', detail: 'تعریف Policy برای QA' },
  { num: '05', title: 'اشتراک لینک', detail: 'ارسال به همکار' },
];

export const QA_FLOW_STEPS: ProcessFlowStep[] = [
  { num: '01', title: 'باز کردن لینک', detail: 'بدون نصب Agent' },
  { num: '02', title: 'احراز هویت', detail: 'هویت کاربر مجاز' },
  { num: '03', title: 'بررسی مجوز', detail: 'ارزیابی Policy در Gateway' },
  { num: '04', title: 'دسترسی به سرویس', detail: 'آزمون API محلی' },
  { num: '05', title: 'بازخورد', detail: 'ثبت نتیجه آزمون' },
];

export const SERVICE_BLUEPRINT_ROWS: ServiceBlueprintRow[] = [
  {
    layer: 'کاربر',
    connectDevice: 'اجرای Agent',
    publishResource: 'انتخاب سرویس محلی',
    authorizedAccess: 'دعوت همکار QA',
    revokeProof: 'لغو مجوز دسترسی',
  },
  {
    layer: 'رابط (UI)',
    isLtr: true,
    connectDevice: 'Nodes',
    publishResource: 'Publish Resource',
    authorizedAccess: 'Access Policy',
    revokeProof: 'Revoke & Audit',
  },
  {
    layer: 'پشت صحنه',
    connectDevice: 'اعتبارسنجی توکن Node',
    publishResource: 'ایجاد Endpoint امن',
    authorizedAccess: 'ارزیابی Policy در Gateway',
    revokeProof: 'ابطال Policy در Control Plane',
  },
  {
    layer: 'شواهد قابل دیدن',
    connectDevice: 'Online',
    publishResource: 'آدرس Endpoint فعال',
    authorizedAccess: 'Allowed',
    revokeProof: 'Denied',
    evidenceRow: true,
  },
];

export const UX_EDGE_STATES: UxEdgeStateItem[] = [
  {
    title: 'Empty State (شروع بدون اصطکاک)',
    variant: 'soft',
    description:
      'اگر هنوز هیچ Node یا Resource ثبت نشده باشد، راهنمای سه‌مرحله‌ای اتصال Agent و دکمه ساخت نخستین منبع نمایش داده می‌شود.',
  },
  {
    title: 'Agent Offline (قطع دستگاه)',
    description:
      'وضعیت آفلاین دستگاه به‌روشنی نشان داده می‌شود و راهنمای بررسی توکن قابل ابطال یا اجرای مجدد Agent ارائه می‌گردد.',
  },
  {
    title: 'Local Service Unavailable',
    description:
      'اتصال Agent با سلامت سرویس محلی اشتباه گرفته نمی‌شود؛ در صورت پاسخ ندادن پورت محلی، خطای دقیق به مالک اعلام می‌شود.',
  },
  {
    title: 'Access Denied / Revoked',
    variant: 'green',
    description:
      'پیام روشن برای گیرنده لینک (عدم مجوز یا ابطال دسترسی) بدون افشای جزئیات حساس داخلی منبع و ثبت آنی در Audit.',
  },
];
