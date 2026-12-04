import { Fragment } from 'react';
import { ChartIcon } from '../components/Icons';
import { PageShell } from '../components/PageShell';
import { DEVELOPER_FLOW_STEPS, QA_FLOW_STEPS } from '../data/problem';

export default function UseCasesSection() {
  return (
    <PageShell
      id="n03"
      dataSource="p5+p7"
      pageNumber={3}
      headerSubtitle="دو مسیر تعامل توسعه‌دهنده و دریافت‌کننده"
    >
      <div className="sectionlabel">02 / USE CASES &amp; USER FLOWS</div>
      <h2>
        <ChartIcon />
        ۲.۲ سناریوهای کاربردی و مسیر تعامل
      </h2>
      <p className="lead">
        در این دو مسیر، یک توسعه‌دهنده سرویس لوکال را برای همکارش منتشر می‌کند و دریافت‌کننده، پس از
        احراز هویت و بررسی مجوز، سرویس را آزمایش می‌کند.
      </p>

      <h3>مسیر ایجادکننده سرویس (Developer Flow)</h3>
      <div className="flownew">
        {DEVELOPER_FLOW_STEPS.map((step, index) => (
          <Fragment key={step.num}>
            {index > 0 && <span className="flowarrow">←</span>}
            <div className="flowbox">
              <small>{step.num}</small>
              <b>{step.title}</b>
              <span>{step.subtitle}</span>
            </div>
          </Fragment>
        ))}
      </div>

      <div className="downarrow">↓</div>
      <div className="decision">آیا Agent متصل است و سرویس محلی روی پورت تعریف‌شده پاسخ می‌دهد؟</div>

      <div className="branches">
        <div className="branch bad">
          <b>↙ خیر (مدیریت خطای شفاف)</b>
          <br />
          تفکیک وضعیت «Agent Offline» از «سرویس محلی در دسترس نیست»؛ راهنمای بررسی توکن، شبکه یا
          پورت و تلاش مجدد ↺
        </div>
        <div className="branch good">
          <b>بله ↘ (چرخه پایش و ابطال)</b>
          <br />
          مشاهده Session و رخداد در Audit ← پایان تست ← <strong>ابطال مجوز (Revoke)</strong> ← رد
          قطعی درخواست بعدی و ثبت در Audit
        </div>
      </div>

      <h3>مسیر دریافت‌کننده لینک (QA / Reviewer Flow)</h3>
      <div className="flownew">
        {QA_FLOW_STEPS.map((step, index) => (
          <Fragment key={step.num}>
            {index > 0 && <span className="flowarrow">←</span>}
            <div className="flowbox g">
              <small>{step.num}</small>
              <b>{step.title}</b>
              <span>{step.subtitle}</span>
            </div>
          </Fragment>
        ))}
      </div>

      <p className="small">
        در مسیر محافظت‌شده، صرف داشتن لینک مجوز دسترسی نیست؛ در صورت نبود مجوز یا قطع اتصال، پیام
        روشن بدون افشای جزئیات حساس منبع نمایش داده می‌شود.
      </p>
    </PageShell>
  );
}
