import type { ReactNode } from 'react';
import { FOOTER_TITLE } from '../data/navigation';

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
        <span className="pf-num">صفحه {pageNumber} از ۱۱</span>
      </div>
    </section>
  );
}
