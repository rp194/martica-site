import type { ReactNode } from 'react';
import { FOOTER_TITLE, TOTAL_PAGES } from '../data/navigation';

const TOTAL_PAGES_FA = TOTAL_PAGES.toLocaleString('fa-IR');

interface PageShellProps {
  id: string;
  dataSource: string;
  pageNumber: number;
  headerSubtitle?: string;
  children: ReactNode;
}

export function PageShell({
  id,
  dataSource,
  pageNumber,
  headerSubtitle,
  children,
}: PageShellProps) {
  return (
    <section className="page" data-source={dataSource} id={id}>
      <div className="page-body">
        {headerSubtitle && (
          <div className="page-header">
            <span className="ph-brand">
              matri<span>ka</span> · پلتفرم یکپارچه ارتباطات ابری
            </span>
            <span>{headerSubtitle}</span>
          </div>
        )}
        {children}
      </div>
      <div className="page-footer">
        <span>{FOOTER_TITLE}</span>
        <span className="pf-num">
          صفحه {pageNumber} از {TOTAL_PAGES_FA}
        </span>
      </div>
    </section>
  );
}
