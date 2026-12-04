import { CapabilitiesColumn } from './CapabilitiesColumn';
import { SystemArchitectureColumn } from './SystemArchitectureColumn';
import { TenancyFlowsColumn } from './TenancyFlowsColumn';

interface MatricaArchitectureBoardProps {
  id?: string;
}

export function MatricaArchitectureBoard({ id }: MatricaArchitectureBoardProps) {
  return (
    <div
      id={id}
      className="ma-section"
      dir="rtl"
      role="region"
      aria-label="نمودار معماری کلان پلتفرم ارتباطات ابری ماتریکا"
    >
      <CapabilitiesColumn />
      <SystemArchitectureColumn />
      <TenancyFlowsColumn />
    </div>
  );
}
