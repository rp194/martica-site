import { ChartIcon } from '../components/Icons';
import { PageShell } from '../components/PageShell';
import { QUANT_METRICS } from '../data/evidence';

export default function ResearchEvidenceSection() {
  return (
    <PageShell
      id="n04"
      dataSource="p3"
      pageNumber={4}
      headerSubtitle="شواهد پژوهشیِ آزمون و همکاری توسعه‌دهندگان"
    >
      <div className="sectionlabel">02 / DEVELOPER RESEARCH EVIDENCE</div>
      <h2>
        <ChartIcon />
        ۲.۳ شواهد نیاز به دسترسی و آزمون محیط توسعه
      </h2>

      <div className="copy-box">
        <p>
          دسترسی‌دادن به نسخه در حال توسعه، گرفتن بازخورد از <span className="ltr">QA</span> و تست
          سرویس‌های محلی پیش از انتشار، به آماده‌سازی محیط و هماهنگی میان افراد نیاز دارد. دو پژوهش
          صنعتی زیر، <strong>اهمیت این مرحله و اصطکاک‌های آن</strong> را با عدد نشان می‌دهند.
        </p>
      </div>

      <h3>چهار شاخص کلیدی از مرحله پیش از انتشار</h3>
      <div className="quant-grid">
        {QUANT_METRICS.map((metric) => (
          <div
            className={`quant-card${metric.variant === 'green' ? ' green' : ''}`}
            key={metric.chip}
          >
            <div className="quant-head">
              <span className="quant-chip">{metric.chip}</span>
              <span className="quant-src">
                <a href={metric.sourceUrl} rel="noopener noreferrer" target="_blank">
                  {metric.sourceLabel}
                </a>
              </span>
            </div>
            <div className="quant-main">
              <div className="quant-value">{metric.value}</div>
              <div className="quant-desc">
                {metric.prefix}
                <strong>{metric.highlight}</strong>
                {metric.suffix}
              </div>
            </div>
            <div className="quant-meta">{metric.meta}</div>
            <div className="quant-track">
              <i className={metric.widthClass} />
            </div>
          </div>
        ))}
      </div>

      <div className="method">
        <div className="method-item">
          <span className="method-no">۱</span>
          <div>
            <b>گزارش [۱]:</b> بر پایه نظرسنجی از ۱٬۲۸۹ مهندس نرم‌افزار درباره محیط‌های پیش‌نمایش
            تهیه شده است.
          </div>
        </div>
        <div className="method-item">
          <span className="method-no">۲</span>
          <div>
            <b>گزارش [۲]:</b> حاصل بررسی نمایندگان ۲۰۰ تیم توسعه است؛ تعداد پاسخ‌دهندگان هر سؤال به
            تفکیک منتشر نشده است.
          </div>
        </div>
      </div>

      <h3>نمونه‌های مستقیم از چالش توسعه‌دهندگان با localhost</h3>
      <div className="pain-list">
        <div className="pain">
          <div className="year">2011</div>
          <div className="content">
            <b>وب‌هوک باید به نشانی عمومی برسد:</b> توسعه‌دهنده‌ای هنگام تست{' '}
            <span className="ltr">Twilio</span> روی رایانه شخصی، به تونل نیاز داشت و راه‌اندازی آن
            در ویندوز را دشوار توصیف کرد.{' '}
            <a
              href="https://stackoverflow.com/questions/3271441/something-compareable-to-localtunnel-for-windows/9791882"
              rel="noopener noreferrer"
              target="_blank"
            >
              [۳] تجربه توسعه‌دهنده ↗
            </a>
          </div>
        </div>
        <div className="pain">
          <div className="year">2019</div>
          <div className="content">
            <b>همکار نمی‌تواند نسخه لوکال را ببیند:</b> توسعه‌دهنده‌ای قصد داشت سایت در حال ساخت را
            با طراح تیم در شبکه‌ای دیگر به اشتراک بگذارد؛ <span className="ltr">ngrok</span> در
            پاسخ‌ها پیشنهاد شد.{' '}
            <a
              href="https://stackoverflow.com/questions/55423825/is-it-possible-to-share-my-localhost-with-someone-on-a-different-network"
              rel="noopener noreferrer"
              target="_blank"
            >
              [۴] تجربه توسعه‌دهنده ↗
            </a>
          </div>
        </div>
      </div>

      <div className="e-origin">
        <strong>ارتباط با شکل‌گیری ngrok:</strong> در روایت منتشرشده از{' '}
        <span className="ltr">Alan Shreve</span>، نیاز به دریافت و بررسی درخواست‌های بیرونی در محیط
        محلی، از انگیزه‌های اصلی شکل‌گیری ابزار بود.{' '}
        <a
          href="https://www.twilio.com/en-us/blog/partners/spotlights/how-alan-shreve-built-ngrok-with-go-html"
          rel="noopener noreferrer"
          target="_blank"
        >
          [۵] مصاحبه Twilio · ۲۰۱۶ ↗
        </a>
      </div>

      <p className="scope-note">
        این درصدها مربوط به محیط‌های پیش‌نمایش و فرایند همکاری پیش از انتشارند؛ میزان شیوع مشکل
        تونل‌سازی localhost یا تمایل به خرید ماتریکا را اندازه نمی‌گیرند.
      </p>
    </PageShell>
  );
}
