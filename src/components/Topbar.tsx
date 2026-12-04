import { NAV_ITEMS } from '../data/navigation';

export function Topbar() {
  const handlePrint = () => {
    window.print();
  };

  return (
    <header className="topbar">
      <nav aria-label="ناوبری بخش‌های پروپوزال">
        <div className="brand">
          matri<span>ka</span>
          <i aria-hidden="true" />
        </div>
        {NAV_ITEMS.map((item) => (
          <a key={item.href} href={item.href}>
            {item.label}
          </a>
        ))}
        <button className="print-btn" type="button" onClick={handlePrint}>
          چاپ / خروجی PDF
        </button>
      </nav>
    </header>
  );
}
