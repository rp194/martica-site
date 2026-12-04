import { ChartIcon } from '../components/Icons';
import { PageShell } from '../components/PageShell';
import { PROBLEM_TILES, SCENARIO_ROWS } from '../data/problem';

export default function ProblemSection() {
  return (
    <PageShell
      id="n02"
      dataSource="p2+p7"
      pageNumber={2}
      headerSubtitle="تعریف مسئله و مخاطب تحت تأثیر"
    >
      <div className="sectionlabel">02 / PROBLEM DEFINITION</div>
      <h2>
        <ChartIcon />
        ۲. تعریف و شناخت مسئله
      </h2>

      <div className="copy-box">
        <p>
          در توسعه و آزمون نرم‌افزار، سرویس‌ها معمولاً روی لپ‌تاپ، شبکه داخلی یا محیط‌های جدا از هم
          اجرا می‌شوند؛ در حالی‌که همکاران QA و پشتیبانی برای بررسی نسخه‌ها به دسترسی کوتاه‌مدت نیاز
          دارند. انتشار یک آدرس عمومی به‌تنهایی کافی نیست: تیم باید بداند چه کسی مجاز است، مجوز تا
          چه زمانی اعتبار دارد و در زمان بروز مشکل چه اتفاقی رخ داده است. بسته به زیرساخت سازمان، این
          نیازها با ترکیبی از ابزارهای تونل، کنترل دسترسی و ثبت رخداد پاسخ داده می‌شوند. مسئله‌ای که
          ماتریکا بر آن تمرکز می‌کند، کاهش پراکندگی این فرایند و تبدیل آن به یک مسیر روشن و قابل
          پیگیری برای تیم‌های توسعه است. ارزش واقعی این ساده‌سازی باید در پایلوت با کاربران هدف
          سنجیده شود.
        </p>
      </div>

      <div className="grid-2">
        {PROBLEM_TILES.map((tile) => (
          <div className="tile" key={tile.num}>
            <h4>
              <small className="num">{tile.num}</small>
              {tile.title}
            </h4>
            {tile.description}
          </div>
        ))}
      </div>

      <h3>۲.۱ سناریوهای نیازمند راهکار</h3>
      <div className="copy-box">
        <p>
          مشتری نخست پیشنهادی، توسعه‌دهنده یا تیم QA است که می‌خواهد نسخه محلی یک API را به‌طور موقت
          برای بازبینی همکارش در دسترس قرار دهد. در ماتریکا، توسعه‌دهنده Resource را در Workspace ثبت
          می‌کند، Agent را متصل می‌سازد و برای کاربر مجاز دسترسی مشخص تعریف می‌کند. در صورت لغو مجوز
          یا تلاش کاربر متعلق به Tenant دیگر، سیستم باید درخواست را رد و رویداد مربوط را ثبت کند.
          این مسیر سناریوی اصلی ارزیابی نسخه مسابقه است. دو سناریوی دیگر—پشتیبانی راه دور و انتقال
          فایل پیشرفته—نمونه‌های کاربردی چشم‌انداز بلندمدت‌اند و نباید با قابلیت آماده تحویل در ۴۸
          ساعت اشتباه گرفته شوند.
        </p>
      </div>

      <table>
        <thead>
          <tr>
            <th className="w-[24%]">سناریو</th>
            <th className="w-[48%]">جریان کار در پلتفرم</th>
            <th className="w-[28%]">نتیجه عملی</th>
          </tr>
        </thead>
        <tbody>
          {SCENARIO_ROWS.map((row) => (
            <tr key={row.title}>
              <td>
                <strong>{row.title}</strong>
                <br />
                <span className={`tag ${row.tagVariant}`}>{row.tagLabel}</span>
              </td>
              <td>{row.workflow}</td>
              <td>{row.outcome}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </PageShell>
  );
}
