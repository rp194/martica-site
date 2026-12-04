import { Fragment } from 'react';
import { ClockIcon } from '../components/Icons';
import { PageShell } from '../components/PageShell';
import {
  COMMITMENT_ROWS,
  EXECUTION_TIMELINE,
  POST_HACKATHON_ROADMAP,
} from '../data/roadmap';

export default function ExecutionRoadmapSection() {
  return (
    <PageShell
      id="n13"
      dataSource="p9"
      pageNumber={13}
      headerSubtitle="تعهد ۴۸ساعته و نقشه راه توسعه"
    >
      <div className="sectionlabel">09 / 48H EXECUTION &amp; ROADMAP</div>
      <h2>
        <ClockIcon />
        ۹. تعهد اجرای ۴۸ ساعته و نقشه راه توسعه
      </h2>

      <div className="copy-box">
        <p>
          تعهد تیم در بازه ۴۸ ساعت، تحویل یک برش عمودی واقعی و قابل آزمایش از سامانه است؛ نه
          پیاده‌سازی تمام چشم‌انداز پنج‌ستونی محصول. شش قابلیت <strong>P0</strong> تعهد قطعی هکاتون
          هستند، قابلیت <strong>P1</strong> مشروط به پایداری هسته اصلی است و قابلیت‌های سنگین‌تر در
          نقشه راه پس از هکاتون قرار دارند. نتایج تنها پس از اجرای آزمون عملی به‌عنوان دستاورد تیم
          گزارش خواهند شد.
        </p>
      </div>

      <table>
        <thead>
          <tr>
            <th className="w-[11%]">اولویت</th>
            <th className="w-[24%]">قابلیت</th>
            <th className="w-[45%]">معیار پذیرش و اثبات در دموی زنده</th>
            <th className="w-[20%]">وضعیت تعهد</th>
          </tr>
        </thead>
        <tbody>
          {COMMITMENT_ROWS.map((row) => (
            <tr key={row.feature}>
              <td>
                <span className={`tag ${row.tagVariant}`}>{row.priority}</span>
              </td>
              <td>{row.feature}</td>
              <td>{row.acceptance}</td>
              <td>{row.status}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h3>برنامه اجرایی ۴۸ ساعته (پیشنهادی و قابل اجرای موازی)</h3>
      <div className="timeline-6">
        {EXECUTION_TIMELINE.map((phase) => (
          <div className={`tl-card${phase.accent ? ' g' : ''}`} key={phase.num}>
            <div className="ph">
              <b>{phase.num}</b>
              <span>{phase.hours}</span>
            </div>
            <h4>{phase.title}</h4>
            {phase.description}
          </div>
        ))}
      </div>

      <h3>نقشه راه توسعه پس از هکاتون (۵ مرحله)</h3>
      <div className="flownew roadmap-flow">
        {POST_HACKATHON_ROADMAP.map((phase, index) => (
          <Fragment key={phase.phase}>
            {index > 0 && <span className="flowarrow">←</span>}
            <div className={`flowbox${phase.accent ? ' g' : ''}`}>
              <small>{phase.phase}</small>
              <b>{phase.title}</b>
              <span>{phase.description}</span>
            </div>
          </Fragment>
        ))}
      </div>
    </PageShell>
  );
}
