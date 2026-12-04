import { Suspense, lazy } from 'react';
import { Topbar } from './components/Topbar';
import CoverTeamSection from './sections/CoverTeamSection';

// Code-split pages 2–13 so the initial bundle loads instantly
const ProblemSection = lazy(() => import('./sections/ProblemSection'));
const UseCasesSection = lazy(() => import('./sections/UseCasesSection'));
const ResearchEvidenceSection = lazy(() => import('./sections/ResearchEvidenceSection'));
const ProposedSolutionSection = lazy(() => import('./sections/ProposedSolutionSection'));
const ApproachesMarketSection = lazy(() => import('./sections/ApproachesMarketSection'));
const SolutionRationaleSection = lazy(() => import('./sections/SolutionRationaleSection'));
const DesignProcessSection = lazy(() => import('./sections/DesignProcessSection'));
const DesignPrototypesSection = lazy(() => import('./sections/DesignPrototypesSection'));
const ArchitectureDemoSection = lazy(() => import('./sections/ArchitectureDemoSection'));
const BusinessModelSection = lazy(() => import('./sections/BusinessModelSection'));
const ScalabilitySection = lazy(() => import('./sections/ScalabilitySection'));
const ExecutionRoadmapSection = lazy(() => import('./sections/ExecutionRoadmapSection'));

function PageFallback() {
  return <div className="page-skeleton">در حال بارگذاری صفحه…</div>;
}

export default function App() {
  return (
    <>
      <Topbar />
      <main className="doc">
        <CoverTeamSection />

        <Suspense fallback={<PageFallback />}>
          <ProblemSection />
        </Suspense>

        <Suspense fallback={<PageFallback />}>
          <UseCasesSection />
        </Suspense>

        <Suspense fallback={<PageFallback />}>
          <ResearchEvidenceSection />
        </Suspense>

        <Suspense fallback={<PageFallback />}>
          <ProposedSolutionSection />
        </Suspense>

        <Suspense fallback={<PageFallback />}>
          <ApproachesMarketSection />
        </Suspense>

        <Suspense fallback={<PageFallback />}>
          <SolutionRationaleSection />
        </Suspense>

        <Suspense fallback={<PageFallback />}>
          <DesignProcessSection />
        </Suspense>

        <Suspense fallback={<PageFallback />}>
          <DesignPrototypesSection />
        </Suspense>

        <Suspense fallback={<PageFallback />}>
          <ArchitectureDemoSection />
        </Suspense>

        <Suspense fallback={<PageFallback />}>
          <BusinessModelSection />
        </Suspense>

        <Suspense fallback={<PageFallback />}>
          <ScalabilitySection />
        </Suspense>

        <Suspense fallback={<PageFallback />}>
          <ExecutionRoadmapSection />
        </Suspense>
      </main>
    </>
  );
}
