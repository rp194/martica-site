import { Fragment } from 'react';
import { GridLayersIcon } from '../components/Icons';
import { PageShell } from '../components/PageShell';
import {
  DEV_FLOW_STEPS,
  IA_MODULES,
  QA_FLOW_STEPS,
  SERVICE_BLUEPRINT_ROWS,
} from '../data/rationaleProcess';

export default function DesignProcessSection() {
  return (
    <PageShell
      id="n07b"
      dataSource="structured-p6"
      pageNumber={8}
      headerSubtitle="۵. فرایند طراحی"
    >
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
    </PageShell>
  );
}
