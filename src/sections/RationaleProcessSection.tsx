import { ChartIcon } from '../components/Icons';
import { PageShell } from '../components/PageShell';

export default function RationaleProcessSection() {
  return (
    <PageShell
      id="n07"
      dataSource="new"
      pageNumber={7}
      headerSubtitle="بخش‌های آماده تکمیل پس از تصمیم تیم"
    >
      <div className="sectionlabel">04–05 / SOLUTION RATIONALE &amp; DESIGN PROCESS</div>
      <h2>
        <ChartIcon />
        ۴. راهکار منتخب و دلایل انتخاب
      </h2>
      <div aria-label="فضای خالی برای تکمیل بخش چهارم" className="write-area">
        <div className="write-lines" />
      </div>

      <h2>
        <ChartIcon />
        ۵. فرایند طراحی و توسعه ایده
      </h2>
      <div aria-label="فضای خالی برای تکمیل بخش پنجم" className="write-area">
        <div className="write-lines" />
      </div>
    </PageShell>
  );
}
