import { ChartIcon } from '../components/Icons';
import { PageShell } from '../components/PageShell';

export default function ScalabilitySection() {
  return (
    <PageShell
      id="n12"
      dataSource="p4"
      pageNumber={10}
      headerSubtitle="جداسازی چندمستاجری، امنیت و توسعه‌پذیری"
    >
      <div className="sectionlabel">08 / SCALABILITY VISION</div>
      <h2>
        <ChartIcon />
        ۸. چشم‌انداز توسعه‌پذیری و امنیت
      </h2>

      <h3>۳.۲ مدل دامنه و جداسازی چندمستاجری (Multi-tenancy)</h3>
      <p className="body-copy-86">
        مدل مفهومی از Tenant شروع می‌شود؛ هر Tenant یک یا چند Workspace دارد و Node، Resource،
        Endpoint، Policy و Session در محدوده آن تعریف می‌شوند. هر درخواست باید پس از احراز هویت به
        منبع و سیاست همان Tenant مقید شود و صرف دریافت شناسه Tenant از کلاینت قابل اعتماد نیست. عبور
        صحیح یک درخواست، بدون آزمون دسترسی متقاطع میان دو Tenant مستقل، برای اثبات جداسازی کافی
        نیست.
      </p>

      <div className="grid-3">
        <div className="tile soft">
          <h4>استخراج سمت سرور Tenant Context</h4>
          شناسه Tenant از هویت تأییدشده و رابطه عضویت استخراج می‌شود؛ Query، Route و Session بدون
          Scope معتبر مجاز نیستند.
        </div>
        <div className="tile green">
          <h4>دسترسی پیش‌فرض ممنوع (Default-Deny)</h4>
          تا زمانی که Policy معتبر اجازه نداده، Gateway و APIهای مدیریتی درخواست را رد می‌کنند؛
          دسترسی بین Tenantها آزمون منفی دارد.
        </div>
        <div className="tile soft">
          <h4>ابطال دسترسی و حریم خصوصی</h4>
          توکن Agent قابل لغو است و لغو مجوز در درخواست بعدی اثر می‌گذارد؛ Log تنها متادیتای لازم را
          نگه می‌دارد و داده محرمانه ثبت نمی‌شود.
        </div>
      </div>

      <h3>۳.۳ وجه تمایز (چرا صرفاً یک Wrapper نیست؟)</h3>
      <div className="copy-box">
        <p>
          ماتریکا صرفاً ایجاد یک URL عمومی را هدف نمی‌گیرد؛ تجربه‌ای یکپارچه برای «انتشار سرویس در
          Workspace، دعوت موقت یک همکار، ابطال دسترسی و بررسی رخداد» طراحی می‌کند. در سناریوی اصلی،
          Tenant A منبعی را منتشر می‌کند؛ کاربر مجاز وارد می‌شود، با ابطال مجوز درخواست بعدی رد
          می‌شود و تلاش Tenant B نیز مسدود و ثبت می‌گردد. تمایز،{' '}
          <strong>ساده‌سازی این چرخه برای تیم توسعه و قابل‌آزمون‌کردن آن</strong> است، نه ادعای نبود
          قابلیت مشابه در رقبا. استقلال Adapterها فقط با آزمون قرارداد سنجیده می‌شود.
        </p>
      </div>

      <div
        aria-label="معماری منطقی و مسیر واقعی درخواست HTTP در ماتریکا"
        className="diagram"
        role="img"
      >
        <div className="diagram-title">معماری منطقی، مسیر واقعی درخواست HTTP و مرز اعتماد</div>
        <div className="data-route">
          <div>
            <b>QA Browser</b>
            <small>Authorized User</small>
          </div>
          <i>↔</i>
          <div className="gw">
            <b>Gateway</b>
            <small>Enforce Policy</small>
          </div>
          <i>↔</i>
          <div>
            <b>Universal Agent</b>
            <small>Outbound Tunnel</small>
          </div>
          <i>↔</i>
          <div>
            <b>Local API</b>
            <small>localhost:8080</small>
          </div>
        </div>
        <div className="downarrow">
          ↕ &nbsp; احراز هویت، ارزیابی Policy و ثبت وضعیت اتصال در Gateway &nbsp; ↕
        </div>
        <div className="arch-grid">
          <div className="arch-tile primary">
            <strong>SaaS Control Plane</strong>
            Tenant Context · Identity · Resource Registry · Policy · Session · Revoke
          </div>
          <div className="arch-tile">
            <strong>Observability Plane</strong>
            وضعیت آنلاین Node و Session · Audit Event · متادیتای مجاز درخواست‌ها
          </div>
        </div>
        <div className="arch-lane">
          <span>
            <b className="ltr">Tenant A</b> — منابع و مجوزهای مستقل صرفاً طبق Policy
          </span>
          <span>
            <b className="ltr">Tenant B</b> — بدون مجوز منبع A؛ دسترسی رد و در Audit ثبت می‌شود
          </span>
        </div>
        <small className="diagram-footnote">
          در MVP، «Public Gateway» به معنی درگاه قابل دسترسی از اینترنت است و «Private Access» یعنی
          عبور صرفاً پس از احراز هویت و مجوز منبع؛ Mesh و P2P کامل خارج از تعهد ۴۸ ساعته هستند.
        </small>
      </div>
    </PageShell>
  );
}
