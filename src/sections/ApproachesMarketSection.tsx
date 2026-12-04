import { Fragment } from 'react';
import { ChartIcon } from '../components/Icons';
import { PageShell } from '../components/PageShell';
import { COMPETITOR_ROWS, COMPETITOR_SOURCES, JTBD_CARDS } from '../data/market';

export default function ApproachesMarketSection() {
  return (
    <PageShell
      id="n06"
      dataSource="p8"
      pageNumber={6}
      headerSubtitle="بررسی راهکارهای موجود و بازار هدف"
    >
      <div className="sectionlabel">03 / DESIGN APPROACHES EXPLORED</div>
      <h2>
        <ChartIcon />
        ۳. رویکردهای بررسی‌شده و گزینه‌های موجود
      </h2>
      <p className="lead">
        راهکارهای شناخته‌شده در حوزه تونل، دسترسی و اشتراک سرویس بررسی شده‌اند؛ هدف، روشن‌کردن
        انتخاب‌های معماری و فرضیه تمایز تجربه ماتریکا است.
      </p>

      <table>
        <thead>
          <tr>
            <th className="w-[21%]">رقیب</th>
            <th className="w-[39%]">قابلیت‌های مستند و موجود</th>
            <th className="w-[40%]">فرضیه تمایز قابل آزمون ماتریکا</th>
          </tr>
        </thead>
        <tbody>
          {COMPETITOR_ROWS.map((row) => (
            <tr key={row.name}>
              <td>
                <strong className="ltr">{row.name}</strong>
                <small>{row.category}</small>
              </td>
              <td>{row.capabilities}</td>
              <td>{row.hypothesis}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <p className="small">
        ماتریکا فعلاً ادعای برتری اثبات‌شده ندارد؛ این موارد «فرضیه تمایز محصول و تجربه کاربری»
        هستند و باید با آزمون زمان راه‌اندازی، تعداد مراحل، اثر ابطال و رضایت تیم‌های پایلوت سنجیده
        شوند.
      </p>

      <p className="ref-note">
        <strong>منابع رسمی بررسی رقبا:</strong>{' '}
        {COMPETITOR_SOURCES.map((source, index) => (
          <Fragment key={source.label}>
            {index > 0 && ' · '}
            <a href={source.url} rel="noopener noreferrer" target="_blank">
              {source.label}
            </a>
          </Fragment>
        ))}
      </p>

      <h3>۳.۱ بازار هدف و کاربران آغازین</h3>
      <div className="copy-box">
        <p>
          <strong>مشتری آغازین (فرضیه):</strong> تیم‌های توسعه و QA در شرکت‌های نرم‌افزاری که مرتب
          نسخه‌های محلی را برای بازبینی همکاران منتشر می‌کنند؛ به‌ویژه تیم‌هایی که نیاز به دسترسی
          موقت و ثبت رویداد دارند. <strong>خریدار احتمالی:</strong> لید فنی یا مدیر تیم توسعه. مسیر
          ورود، یک پایلوت محدود با یک API آزمایشی و چند کاربر مجاز است؛ پس از سنجش ارزش، گسترش به
          تیم‌های بزرگ‌تر و سازمان‌ها بررسی می‌شود.
        </p>
      </div>

      <div className="grid-3">
        {JTBD_CARDS.map((card) => (
          <div className="tile" key={card.role}>
            <h4>
              <small className="num">JTBD</small>
              {card.role}
            </h4>
            {card.statement}
          </div>
        ))}
      </div>
    </PageShell>
  );
}
