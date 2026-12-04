import { ChartIcon } from '../components/Icons';
import { PageShell } from '../components/PageShell';
import { HERO_META, TEAM_MEMBERS } from '../data/team';

export default function CoverTeamSection() {
  return (
    <PageShell id="n01" dataSource="p1, p10" pageNumber={1}>
      <div className="hero">
        <div>
          <div className="eyebrow">HACKATHON ID · PRODUCT PROPOSAL · آذر ۱۴۰۵</div>
          <h1>پلتفرم یکپارچه ارتباطات، دسترسی و تعامل امن با منابع دیجیتال</h1>
          <p className="sub-en">Unified Connectivity Platform — Cloud SaaS | Multi-tenant</p>
          <p className="hero-desc">
            سرویس محلی‌ات را در یک فضای کاری مستقل منتشر کن، به همکار QA مجوز موقت بده، ردپای
            رخدادها را ببین و پس از پایان آزمون، دسترسی را با یک اقدام لغو کن.
          </p>
          <div className="hero-meta">
            {HERO_META.map((item) => (
              <div key={item.label}>
                <span>{item.label}</span>
                <strong className={item.ltr ? 'ltr' : undefined}>{item.value}</strong>
              </div>
            ))}
          </div>
        </div>
        <div aria-hidden="true" className="hero-visual-blank" />
      </div>

      <div className="sectionlabel">01 / SOLUTION TITLE &amp; TEAM</div>
      <h2>
        <ChartIcon />
        ۱. عنوان طرح و ترکیب تیم
      </h2>
      <p className="lead">
        تیم Matrica — ترکیب تخصص‌های تحویل محصول، توسعه نرم‌افزار، طراحی تجربه کاربری و معماری
        راهکار.
      </p>

      <table className="team-table">
        <thead>
          <tr>
            <th>نام عضو</th>
            <th>تخصص</th>
          </tr>
        </thead>
        <tbody>
          {TEAM_MEMBERS.map((member) => (
            <tr key={member.name}>
              <td>
                <span className="member-name">{member.name}</span>
              </td>
              <td>
                <span className="member-specialty" dir="ltr">
                  {member.specialty}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="note blue">
        <strong>نام ایده:</strong> پلتفرم ارتباطات ابری ماتریکا{' '}
        <span className="ltr">(Cloud Connectivity Platform)</span> — <strong>مدل:</strong>{' '}
        <span className="ltr">Cloud SaaS</span> چندمستاجری با فضای کاری مستقل.
      </div>
    </PageShell>
  );
}
