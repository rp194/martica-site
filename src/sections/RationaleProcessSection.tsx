import { Fragment } from 'react';
import { GridLayersIcon, MonitorIcon, ShieldCheckIcon } from '../components/Icons';
import { PageShell } from '../components/PageShell';
import { PrototypeMockups } from '../components/PrototypeMockups';
import {
  DEV_FLOW_STEPS,
  IA_MODULES,
  PRODUCT_PILLAR_ROWS,
  QA_FLOW_STEPS,
  RATIONALE_CRITERIA,
  SERVICE_BLUEPRINT_ROWS,
  UX_EDGE_STATES,
} from '../data/rationaleProcess';

export default function RationaleProcessSection() {
  return (
    <PageShell
      id="n07"
      dataSource="structured-p5-p7"
      pageNumber={7}
      headerSubtitle="راهکار برگزیده و فرایند طراحی"
    >
      {/* ==================== بخش ۴: راهکار برگزیده و منطق انتخاب ==================== */}
      <div className="sectionlabel">04 / BEST-FIT SOLUTION CHOSEN &amp; RATIONALE</div>
      <h2>
        <ShieldCheckIcon />
        ۴. راهکار برگزیده و منطق انتخاب
      </h2>

      <div className="copy-box">
        <p>
          <strong>راهکار برگزیده (گزینه C):</strong> «ماتریکا» یک پلتفرم ابری چندمستاجری (Cloud
          SaaS Multi-tenant) با Workspaceهای مستقل است. Agent روی دستگاه توسعه‌دهنده ارتباط خروجی امن
          با زیرساخت برقرار می‌کند و Gateway درخواست‌های مجاز را پس از ارزیابی Policy به سرویس محلی
          می‌رساند؛ بنابراین در سناریوی اولیه نیازی به بازکردن پورت ورودی یا نصب Agent روی سیستم
          همکار QA نیست. Control Plane هویت، منابع و سیاست دسترسی را مدیریت می‌کند و لایه
          Observability وضعیت اتصال و رخدادهای Audit را شفاف نمایش می‌دهد.
        </p>
      </div>

      <h3>چرا این رویکرد انتخاب شد؟ (توجیه بر مبنای ۴ معیار اصلی)</h3>
      <div className="grid-2">
        {RATIONALE_CRITERIA.map((item) => (
          <div key={item.num} className={`tile ${item.variant}`}>
            <h4>
              <small className="num">{item.num}</small>
              {item.title}
            </h4>
            {item.text}
            {item.ltrHighlight ? <span className="ltr">{item.ltrHighlight}</span> : null}
            {item.textAfter ?? null}
          </div>
        ))}
      </div>

      <h3>پنج ستون چشم‌انداز محصول (تفکیک دقیق نسخه اولیه و نقشه راه)</h3>
      <table>
        <thead>
          <tr>
            <th className="col-w-15">ستون محصول</th>
            <th className="col-w-55">قابلیت‌های کلیدی (تفکیک نسخه اولیه و نقشه راه)</th>
            <th className="col-w-30">ارزش ایجادشده</th>
          </tr>
        </thead>
        <tbody>
          {PRODUCT_PILLAR_ROWS.map((row) => (
            <tr key={row.pillar}>
              <td>
                <strong className="ltr">{row.pillar}</strong>
              </td>
              <td>{row.capabilities}</td>
              <td>{row.value}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="diagram" role="img" aria-label="چشم‌انداز پنج ستون محصول بر هسته مشترک">
        <div className="diagram-title">
          چشم‌انداز محصول: پنج تجربه، یک هسته مشترک اعتماد و مدیریت
        </div>
        <div className="grid-5">
          {PRODUCT_PILLAR_ROWS.map((row) => (
            <div key={row.pillar} className="pillar-mod">
              <b>{row.pillar}</b>
              <span>{row.diagramSubtitle}</span>
            </div>
          ))}
        </div>
        <div className="downarrow">↓ &nbsp; هویت، مجوز و رویداد مشترک &nbsp; ↓</div>
        <div className="diagram-core">
          <strong>Trust · Policy · Audit · Tenant Management</strong>
          یک مدل هویت، یک مرجع سیاست و ردپای قابل بررسی برای تمام قابلیت‌ها
        </div>
        <div className="diagram-foundation">
          <strong className="ltr">Cloud SaaS / Multi-tenant Workspace</strong> — مرزبندی مستقل
          تیم‌ها و منابع
        </div>
        <small className="diagram-footnote">
          این نمودار چشم‌انداز بلندمدت محصول است؛ تعهد اجرایی ۴۸ ساعته صرفاً ۶ قابلیت P0 مندرج در
          بخش ۹ است.
        </small>
      </div>

      {/* ==================== بخش ۵: فرایند طراحی ==================== */}
      <hr className="section-part-divider" />
      <div className="sectionlabel">05 / DESIGN PROCESS</div>
      <h2>
        <GridLayersIcon />
        ۵. فرایند طراحی (رویکرد مفهومی، معماری اطلاعات و Service Blueprint)
      </h2>

      <div className="copy-box">
        <p>
          تیم Matrica برای شکل‌دهی و پالایش راهکار از ترکیب چهار چارچوب بهره برد:{' '}
          <strong>(۱) تفکر طراحی و کشف مسئله</strong> با تحلیل شواهد ثانویه (Chainguard، Stack
          Overflow و تجربه‌های واقعی توسعه‌دهندگان)،{' '}
          <strong>(۲) تحلیل Jobs-to-be-Done (JTBD)</strong> برای تفکیک نیازهای توسعه‌دهنده، QA و
          لید فنی، <strong>(۳) طراحی دامنه‌محور (Domain-Driven IA)</strong> با محوریت «منبع و مجوز»
          به‌جای لینک خام، و <strong>(۴) نگاشت Service Blueprint</strong> جهت هم‌ترازکردن تجربه
          کاربری با منطق پشت صحنه و حالات خطا پیش از شروع کدنویسی.
        </p>
      </div>

      <div className="grid-3">
        {IA_MODULES.map((mod) => (
          <div key={mod.num} className="tile">
            <h4>
              <small className="num">{mod.num}</small>
              {mod.title}
            </h4>
            {mod.description}
            {mod.accentLtr ? <span className="ltr accent-green-ltr">{mod.accentLtr}</span> : null}
            {mod.descriptionAfter ?? null}
          </div>
        ))}
      </div>

      <div className="note blue">
        <strong>سلسله‌مراتب دامنه در UX:</strong> <span className="ltr">Tenant</span> (محیط مستقل
        مشتری) ← <span className="ltr">Workspace</span> (فضای کار تیم) ←{' '}
        <span className="ltr">Node</span> (دستگاه متصل) ← <span className="ltr">Resource</span>{' '}
        (سرویس محلی). <span className="ltr">Endpoint</span> آدرس منبع و{' '}
        <span className="ltr">Policy</span> مجوز دسترسی آن است.
      </div>

      <h3>مسیر ایجادکننده سرویس (Developer Flow)</h3>
      <div className="flownew">
        {DEV_FLOW_STEPS.map((step, index) => (
          <Fragment key={step.num}>
            <div className="flowbox">
              <small>{step.num}</small>
              <b>{step.title}</b>
              <span>{step.detail}</span>
            </div>
            {index < DEV_FLOW_STEPS.length - 1 ? <span className="flowarrow">←</span> : null}
          </Fragment>
        ))}
      </div>
      <div className="downarrow">↓</div>
      <div className="decision">
        آیا Agent متصل است و سرویس محلی روی پورت تعریف‌شده پاسخ می‌دهد؟
      </div>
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
            <div className="flowbox g">
              <small>{step.num}</small>
              <b>{step.title}</b>
              <span>{step.detail}</span>
            </div>
            {index < QA_FLOW_STEPS.length - 1 ? <span className="flowarrow">←</span> : null}
          </Fragment>
        ))}
      </div>

      <h3>Service Blueprint (پیوند رفتار کاربر، رابط و پشت صحنه)</h3>
      <table>
        <thead>
          <tr>
            <th className="col-w-16">لایه</th>
            <th className="col-w-21">اتصال دستگاه</th>
            <th className="col-w-21">انتشار منبع</th>
            <th className="col-w-21">دسترسی مجاز</th>
            <th className="col-w-21">ابطال و اثبات</th>
          </tr>
        </thead>
        <tbody>
          {SERVICE_BLUEPRINT_ROWS.map((row) => (
            <tr key={row.layer}>
              <td>
                <strong>{row.layer}</strong>
              </td>
              {row.evidenceRow ? (
                <>
                  <td>
                    وضعیت <span className="tag mvp">{row.connectDevice}</span>
                  </td>
                  <td>{row.publishResource}</td>
                  <td>
                    پاسخ واقعی + <span className="tag mvp">{row.authorizedAccess}</span>
                  </td>
                  <td>
                    <span className="tag stretch">{row.revokeProof}</span> + ثبت رخداد Audit
                  </td>
                </>
              ) : (
                <>
                  <td className={row.isLtr ? 'ltr' : undefined}>{row.connectDevice}</td>
                  <td className={row.isLtr ? 'ltr' : undefined}>{row.publishResource}</td>
                  <td className={row.isLtr ? 'ltr' : undefined}>{row.authorizedAccess}</td>
                  <td className={row.isLtr ? 'ltr' : undefined}>{row.revokeProof}</td>
                </>
              )}
            </tr>
          ))}
        </tbody>
      </table>

      {/* ==================== ادامه بخش ۵: اتودهای مفهومی رابط کاربری و حالات خطا ==================== */}
      <hr className="section-part-divider" />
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
