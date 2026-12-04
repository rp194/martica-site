import { ChartIcon } from '../components/Icons';
import { PageShell } from '../components/PageShell';
import { PRICING_TIERS, SUCCESS_METRICS } from '../data/market';

export default function BusinessModelSection() {
  return (
    <PageShell
      id="n11"
      dataSource="p8+p7"
      pageNumber={11}
      headerSubtitle="مخاطبان هدف، مدل اقتصادی و شاخص‌های موفقیت"
    >
      <div className="sectionlabel">07 / TARGET USERS &amp; BUSINESS MODEL</div>
      <h2>
        <ChartIcon />
        ۷. مخاطبان هدف و مدل کسب‌وکار
      </h2>
      <p className="lead">
        تمرکز اولیه بر توسعه‌دهندگان، تیم‌های QA و تیم‌های نرم‌افزاری است که انتشار موقت، دسترسی
        کنترل‌شده و بازبینی سرویس‌های محلی برایشان ارزش عملیاتی دارد.
      </p>

      <table>
        <thead>
          <tr>
            <th className="w-[16%]">سطح</th>
            <th className="w-[22%]">مخاطب هدف</th>
            <th className="w-[62%]">محور ارزش و معیار قیمت‌گذاری فرضی</th>
          </tr>
        </thead>
        <tbody>
          {PRICING_TIERS.map((tier) => (
            <tr key={tier.tier}>
              <td>
                <strong className="ltr">{tier.tier}</strong>
              </td>
              <td>{tier.audience}</td>
              <td>{tier.valueAxis}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="note">
        <strong>فرضیه درآمد، هزینه و اعتبارسنجی اقتصادی:</strong> درآمد از اشتراک Workspace تیمی،
        تعداد اعضا/Endpoint فعال و مصرف مازاد Relay حاصل می‌شود (نرخ نهایی تعیین نشده است). هزینه‌های
        مستقیم شامل ترافیک Relay، سرور Gateway، دامنه و TLS، نگهداری گزارش، پیشگیری از سوءاستفاده
        Endpoint عمومی و پشتیبانی‌اند. رشد مصرف بدون سقف می‌تواند حاشیه سود را کاهش دهد؛ لذا سهمیه
        منصفانه و پایش هزینه مستقیم هر Tenant ضروری است. <strong>گام آتی پس از مسابقه:</strong> پایلوت
        با ۳ تیم هدف و مقایسه درآمد اشتراک هر Tenant با هزینه مستقیم آن.
      </div>

      <h3>۷.۱ شاخص‌های سنجش موفقیت</h3>
      <p className="body-copy-85">
        ادعای ارزش ماتریکا باید از «ظاهر یکپارچه» به نتیجه‌ای قابل سنجش تبدیل شود. معیارهای زیر روش
        اندازه‌گیری در پایلوت هستند و در این مرحله، نتیجه محقق‌شده یا صرفه‌جویی قطعی معرفی نمی‌شوند:
      </p>

      <ul className="clean">
        {SUCCESS_METRICS.map((metric) => (
          <li key={metric.label}>
            <strong>{metric.label}</strong> {metric.text}
          </li>
        ))}
      </ul>
    </PageShell>
  );
}
