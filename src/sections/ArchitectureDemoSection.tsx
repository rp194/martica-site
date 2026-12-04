import { ChartIcon } from '../components/Icons';
import { PageShell } from '../components/PageShell';
import { MatricaArchitectureBoard } from '../components/architecture/MatricaArchitectureBoard';

export default function ArchitectureDemoSection() {
  return (
    <PageShell
      id="n08"
      dataSource="p4+architecture board"
      pageNumber={10}
      headerSubtitle="معماری کلان و نمونه تعاملی"
    >
      <div className="sectionlabel">06 / ARCHITECTURE — 6.1</div>
      <h2>
        <ChartIcon />
        ۶. معماری راهکار پیشنهادی
      </h2>
      <h3>۶.۱ نمای کلان معماری</h3>

      <MatricaArchitectureBoard id="architecture-overview" />

      <div className="copy-box">
        <p>
          معماری پلتفرم ابری <strong>ماتریکا (Matrika)</strong> بر پایه جداسازی لایه مدیریت از
          لایه انتقال داده طراحی شده است تا ارتباطات امن، انتشار سرویس و دسترسی از راه دور را در
          مقیاس تیمی فراهم کند. در بالای سیستم، <strong>Control Plane</strong> شامل اجزایی مانند
          API Gateway آگاه از مستأجر، احراز هویت و کنترل دسترسی (SSO/RBAC)، سرویس مدیریت مستأجرها و
          فضاهای کاری، ارکستراتور شبکه، سرویس منابع، مشاهده‌پذیری و صورت‌حساب قرار دارد که از طریق
          کانال‌های امن، پیکربندی و سیاست‌ها را به لایه پایین ارسال کرده و وضعیت، تله‌متری و میزان
          مصرف را دریافت می‌کند. در مقابل، <strong>Data Plane</strong> با تکیه بر شبکه جهانی Edge و
          Relay (شامل گره‌های STUN/TURN برای عبور از NAT، گره‌های Relay و Gateway)، بستر اتصال
          رمزنگاری‌شده (P2P مستقیم یا از طریق Relay) و لایه انتشار سرویس (HTTP/HTTPS، TCP/UDP،
          Private DNS و دامنه‌های اختصاصی)، ارتباط رمزنگاری‌شده سرتاسری (End-to-End / Mutual TLS)
          را میان <strong>Agentهای نصب‌شده روی دستگاه‌ها</strong> و{' '}
          <strong>کلاینت‌های وب و دسکتاپ</strong> برقرار می‌سازد.
        </p>
        <p>
          تمامی این لایه‌ها روی یک <strong>زیرساخت بومی ابر (Cloud-Native)</strong> شامل
          ارکستراسیون کانتینر با دسترس‌پذیری بالا، Service Mesh، ذخیره‌سازی، Message Bus، کش و
          پایگاه‌داده چندمستأجری اجرا می‌شوند. ساختار <strong>Multi-Tenancy</strong> این معماری با
          تفکیک منطقی داده‌ها، شبکه، منابع و سیاست‌های هر سازمان (Tenant) و فضاهای کاری
          (Workspaces) زیرمجموعه آن، امنیت و ایزوله‌سازی کامل را تضمین می‌کند. افزون بر این،
          بهره‌گیری از لایه <strong>انتزاع و توسعه‌پذیری (Abstraction &amp; Extensibility)</strong>{' '}
          باعث می‌شود اجزای کلیدی مانند پروتکل انتقال (WireGuard/QUIC)، احراز هویت
          (OAuth/OIDC/SAML)، ذخیره‌سازی (S3/MinIO) و ابزارهای پایش (Prometheus/OpenTelemetry)
          به‌صورت ماژولار و قابل جایگزینی (Pluggable) پیاده‌سازی شوند.
        </p>
      </div>

      <h3 className="arch-demo-section-title">۶.۲ دموی تعاملی ماتریکا</h3>
      <div className="demo-link-card">
        <div className="demo-kicker">INTERACTIVE PRODUCT DEMO</div>
        <div className="demo-title">دموی تعاملی ماتریکا</div>
        <p>
          برای مشاهده تجربه پیشنهادی محیط ماتریکا، مسیرهای رابط و تعامل با نمونه نمایشی، از لینک زیر
          استفاده کنید.
        </p>
        <a
          className="demo-link"
          href="https://matrika-proposal-studio.riton-ai-2519.chatgpt.site/"
          rel="noopener noreferrer"
          target="_blank"
        >
          مشاهده دموی آنلاین ماتریکا ↗
        </a>
      </div>
    </PageShell>
  );
}
