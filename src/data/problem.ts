import type { FlowStep, ProblemTile, ScenarioRow } from '../types/proposal';

export const PROBLEM_TILES: ProblemTile[] = [
  {
    num: '01',
    title: 'پراکندگی ابزارها و هویت‌ها',
    description: 'ممکن است انتشار سرویس، تعریف کاربر و بررسی فعالیت‌ها در چند پنل و حساب جدا انجام شود.',
  },
  {
    num: '02',
    title: 'سیاست‌گذاری و نظارت جزیره‌ای',
    description: 'هماهنگ‌کردن اجازه دسترسی، زمان انقضا و ردپای رویداد میان سامانه‌های متفاوت پیچیده می‌شود.',
  },
  {
    num: '03',
    title: 'اصطکاک در همکاری، تست و پشتیبانی',
    description: 'برای هر بازبینی ممکن است لینک تازه، مجوز تازه و توضیح دستی درباره وضعیت اتصال لازم باشد.',
  },
  {
    num: '04',
    title: 'هزینه عملیاتی در مقیاس تیم و سازمان',
    description: 'با افزایش منابع و کاربران، کنترل مجوزها و رسیدگی به خطاها دشوارتر می‌شود.',
  },
];

export const SCENARIO_ROWS: ScenarioRow[] = [
  {
    title: '۱. انتشار سریع برای QA',
    tagLabel: 'محدوده MVP',
    tagVariant: 'mvp',
    workflow: 'توسعه‌دهنده Agent را به API محلی متصل می‌کند، Endpoint دریافت می‌کند و دسترسی QA را در Workspace تعریف می‌کند.',
    outcome: 'بازبینی سرویس بدون Deploy تازه، با امکان لغو دسترسی و مشاهده رخداد.',
  },
  {
    title: '۲. دسترسی خصوصی تیمی',
    tagLabel: 'محدوده MVP',
    tagVariant: 'mvp',
    workflow: 'کاربر مجاز از مسیر کنترل‌شده به Resource تعیین‌شده وصل می‌شود؛ درخواست خارج از مجوز یا متعلق به Tenant دیگر رد می‌شود.',
    outcome: 'مرز دسترسی قابل آزمون در سطح Resource و Tenant.',
  },
  {
    title: '۳. پشتیبانی و انتقال فایل',
    tagLabel: 'نقشه راه',
    tagVariant: 'future',
    workflow: 'در نسخه‌های بعدی، نشست پشتیبانی با رضایت کاربر ایجاد و تبادل فایل با مجوز موقت انجام می‌شود.',
    outcome: 'همکاری و پشتیبانی بدون پراکندگی هویت و رویداد.',
  },
  {
    title: '۴. مدیریت چندمحیطی',
    tagLabel: 'پایه در MVP · گسترش آینده',
    tagVariant: 'blue',
    workflow: 'وضعیت Node و Session در MVP دیده می‌شود؛ مدیریت منابع چندمحیطی، گزارش پیشرفته و سیاست‌های گسترده‌تر توسعه می‌یابد.',
    outcome: 'دید متمرکز به منابع و وضعیت دسترسی در مقیاس بالاتر.',
  },
];

export const DEVELOPER_FLOW_STEPS: FlowStep[] = [
  { num: '01', title: 'ورود', subtitle: 'انتخاب Workspace' },
  { num: '02', title: 'اتصال Agent', subtitle: 'توکن قابل ابطال' },
  { num: '03', title: 'انتشار Resource', subtitle: 'ثبت سرویس و Endpoint' },
  { num: '04', title: 'اعطای مجوز', subtitle: 'تعریف Policy برای QA' },
  { num: '05', title: 'اشتراک لینک', subtitle: 'ارسال به همکار' },
];

export const QA_FLOW_STEPS: FlowStep[] = [
  { num: '01', title: 'باز کردن لینک', subtitle: 'بدون نصب Agent' },
  { num: '02', title: 'احراز هویت', subtitle: 'هویت کاربر مجاز' },
  { num: '03', title: 'بررسی مجوز', subtitle: 'ارزیابی Policy در Gateway' },
  { num: '04', title: 'دسترسی به سرویس', subtitle: 'آزمون API محلی' },
  { num: '05', title: 'بازخورد', subtitle: 'ثبت نتیجه آزمون' },
];
