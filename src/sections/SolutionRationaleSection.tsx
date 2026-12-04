import { ShieldCheckIcon } from '../components/Icons';
import { PageShell } from '../components/PageShell';
import { PRODUCT_PILLAR_ROWS, RATIONALE_CRITERIA } from '../data/rationaleProcess';

export default function SolutionRationaleSection() {
  return (
    <PageShell
      id="n07"
      dataSource="structured-p5"
      pageNumber={7}
      headerSubtitle="۴. راهکار برگزیده و منطق انتخاب"
    >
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
    </PageShell>
  );
}
