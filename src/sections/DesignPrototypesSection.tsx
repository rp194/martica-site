import { MonitorIcon } from '../components/Icons';
import { PageShell } from '../components/PageShell';
import { PrototypeMockups } from '../components/PrototypeMockups';
import { UX_EDGE_STATES } from '../data/rationaleProcess';

export default function DesignPrototypesSection() {
  return (
    <PageShell
      id="n07c"
      dataSource="structured-p7"
      pageNumber={9}
      headerSubtitle="۵. فرایند طراحی (اتودهای مفهومی رابط کاربری و حالات خطا)"
    >
      <div className="sectionlabel">05 / DESIGN PROCESS — PROTOTYPE MOCKUPS &amp; EDGE STATES</div>
      <h2>
        <MonitorIcon />
        خروجی طراحی رابط کاربری <span className="tag stretch">داده نمایشی · طرح پیشنهادی</span>
      </h2>
      <p className="lead">
        پروتوتایپ مفهومی چهار نمای کلیدی P0 که در فرایند طراحی برای اعتبارسنجی جریان کاربری پیش از
        پیاده‌سازی آماده شده است.
      </p>

      <PrototypeMockups />

      <h3 className="edge-states-heading">حالت‌های کلیدی تجربه کاربر و مدیریت خطا (UX Edge States)</h3>
      <div className="grid-2">
        {UX_EDGE_STATES.map((state) => (
          <div key={state.title} className={state.variant ? `tile ${state.variant}` : 'tile'}>
            <h4>{state.title}</h4>
            {state.description}
          </div>
        ))}
      </div>

      <p className="note warn">
        تمامی اتودها، شمارنده‌ها و رکوردهای این صفحه داده نمایشی و طرح پیشنهادی رابط کاربری هستند و
        ادعای پیاده‌سازی پیش از شروع هکاتون محسوب نمی‌شوند.
      </p>
    </PageShell>
  );
}
