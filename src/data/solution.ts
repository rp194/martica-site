import type { SolutionPillar } from '../types/proposal';

export const SOLUTION_PILLARS: SolutionPillar[] = [
  {
    key: 'connect',
    title: 'Connect',
    subtitle: 'پیوند منابع و گره‌ها',
    description:
      'ثبت Node و وضعیت Online/Offline در نسخه اولیه؛ کشف گره، شبکه خصوصی گسترده، Private DNS و Mesh در نقشه راه',
    value: 'اتصال امن منابع پراکنده',
  },
  {
    key: 'access',
    title: 'Access',
    subtitle: 'دسترسی عمومی و خصوصی',
    description:
      'Endpoint عمومی، Reverse Tunnel، Gateway و دسترسی مجاز به Resource در سناریوی اولیه',
    value: 'دسترسی ساده و کنترل‌شده',
  },
  {
    key: 'control',
    title: 'Control',
    subtitle: 'نشست و کنترل مجاز',
    description:
      'مدیریت Session و لغو مجوز در هسته؛ ترمینال و پشتیبانی راه دورِ مبتنی بر رضایت در آینده',
    value: 'پشتیبانی و عملیات مدیریت‌شده',
  },
  {
    key: 'share',
    title: 'Share',
    subtitle: 'اشتراک امن داده',
    description:
      'اشتراک لینک سرویس در MVP از مسیر Access؛ اشتراک فایل با مجوز محدود و انقضاپذیر در آینده',
    value: 'همکاری بدون ابزار جداگانه',
  },
  {
    key: 'observe',
    title: 'Observe',
    subtitle: 'مشاهده و ردگیری رخداد',
    description:
      'نمایش وضعیت Node و Session و رخدادهای Audit؛ Inspector و Replay کامل در مراحل بعدی',
    value: 'تشخیص خطا و مشاهده‌پذیری یکپارچه',
  },
];
