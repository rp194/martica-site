import { useEffect, useRef, useState } from 'react';
import { ChartIcon } from '../components/Icons';
import { PageShell } from '../components/PageShell';
import { SOLUTION_PILLARS } from '../data/solution';

export default function ProposedSolutionSection() {
  const [openPillarKey, setOpenPillarKey] = useState<string | null>(null);
  const diagramRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleDocumentClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      if (!target?.closest('#n05 .tip-pillar')) {
        setOpenPillarKey(null);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenPillarKey(null);
      }
    };

    document.addEventListener('click', handleDocumentClick);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('click', handleDocumentClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const togglePillar = (key: string) => {
    setOpenPillarKey((current) => (current === key ? null : key));
  };

  return (
    <PageShell
      id="n05"
      dataSource="p2"
      pageNumber={5}
      headerSubtitle="راهکار پیشنهادی، مدل عملیاتی و پنج ستون محصول"
    >
      <div className="sectionlabel">02 / PROPOSED SOLUTION</div>
      <h2>
        <ChartIcon />
        ۲.۴ راهکار پیشنهادی ماتریکا
      </h2>

      <div className="copy-box">
        <p>
          ماتریکا یک پلتفرم ابری چندمستاجری با Workspaceهای مستقل پیشنهاد می‌کند. Agent روی دستگاه
          توسعه‌دهنده، ارتباط خروجی را با زیرساخت ماتریکا برقرار می‌کند و Gateway درخواست مجاز را به
          سرویس محلی می‌رساند؛ برای این کار در سناریوی اولیه نیازی به بازکردن پورت ورودی شبکه محلی
          نیست. Control Plane هویت، منابع و سیاست دسترسی را مدیریت می‌کند و لایه مشاهده‌پذیری وضعیت
          اتصال و رخدادهای مجاز را نشان می‌دهد. تجربه آغازین برای توسعه‌دهنده و QA، چرخه «انتشار
          سرویس، اعطای دسترسی، لغو مجوز و بررسی رویداد» است. پنج ستون زیر چشم‌انداز بلندمدت
          محصول‌اند؛ تعهد ۴۸ ساعته صرفاً همان P0 و P1 تعریف‌شده در صفحه ۹ است.
        </p>
      </div>

      <div className="interaction-hint">
        <span aria-hidden="true" className="hint-icon">
          👇
        </span>{' '}
        نشانگر را روی هر ستون نگه دارید یا روی آن کلیک کنید؛ توضیح قابلیت باز می‌شود.
      </div>

      <div
        ref={diagramRef}
        aria-label="پنج ستون محصول و توضیحات تعاملی آن‌ها"
        className="diagram"
      >
        <div className="diagram-title">چشم‌انداز محصول: پنج تجربه، یک هسته مشترک اعتماد و مدیریت</div>
        <div className="grid-5">
          {SOLUTION_PILLARS.map((pillar) => {
            const isOpen = openPillarKey === pillar.key;
            return (
              <div
                key={pillar.key}
                aria-expanded={isOpen}
                aria-haspopup="true"
                aria-label={`${pillar.title}: ${pillar.description}؛ ارزش: ${pillar.value}`}
                className={`pillar-mod tip-pillar${isOpen ? ' is-open' : ''}`}
                role="button"
                tabIndex={0}
                onClick={(event) => {
                  const target = event.target as HTMLElement | null;
                  if (target?.closest('.pillartip')) return;
                  togglePillar(pillar.key);
                }}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    togglePillar(pillar.key);
                  }
                }}
              >
                <b>{pillar.title}</b>
                <span>{pillar.subtitle}</span>
                <span aria-hidden="true" className="pillar-cue">
                  ⓘ توضیحات <span className="cue-arrow">⌄</span>
                </span>
                <div className="pillartip" role="tooltip">
                  <div className="tt-title">{pillar.title} | شرح قابلیت</div>
                  <div className="tt-text">{pillar.description}</div>
                  <div className="tt-value">ارزش: {pillar.value}</div>
                </div>
              </div>
            );
          })}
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
          این نمودار چشم‌انداز محصول را نشان می‌دهد؛ تعهد اجرایی مسابقه در بخش ۹ سند به‌صورت جداگانه
          آمده است.
        </small>
      </div>

      <div className="print-pillar-notes">
        <strong>شرح مختصر پنج ستون در نسخه چاپی:</strong>
        {SOLUTION_PILLARS.map((pillar) => (
          <div className="print-pillar-note" key={pillar.key}>
            <b>{pillar.title}</b> — {pillar.description}
          </div>
        ))}
      </div>
    </PageShell>
  );
}
