import {
  EXTENSIBILITY_ITEMS,
  KEY_FLOWS,
  MULTI_TENANCY_CHECKS,
  TENANT_NODES,
  type ExtIconKey,
} from '../../data/architectureBoard';
import {
  BarChartIcon,
  FlowPathIcon,
  LayersIcon,
  LinkIcon,
  PuzzlePieceIcon,
  ShieldIcon,
  StorageCylinderIcon,
} from './ArchitectureBoardIcons';

function ExtensibilityIcon({ icon }: { icon: ExtIconKey }) {
  switch (icon) {
    case 'link':
      return <LinkIcon />;
    case 'shield':
      return <ShieldIcon />;
    case 'storage':
      return <StorageCylinderIcon />;
    case 'chart':
      return <BarChartIcon />;
  }
}

export function TenancyFlowsColumn() {
  return (
    <div className="ma-block-group">
      <div className="ma-two-col">
        {/* Multi-Tenancy Design */}
        <div className="ma-card">
          <div className="ma-card-head">
            <LayersIcon className="ma-ico g" />
            <span>طراحی چندمستاجری (Multi-Tenancy)</span>
          </div>
          <div className="ma-tree-top">پلتفرم (SaaS)</div>
          <div className="ma-tree-branches">
            {TENANT_NODES.map((tenant) => (
              <div className="ma-tenant-col" key={tenant.id}>
                <div className={`ma-tenant-box ${tenant.tone}`}>
                  <span className="ltr">{tenant.title}</span>
                  <small>{tenant.subtitle}</small>
                </div>
                <div className="ma-tree-down" aria-hidden="true">
                  ↓
                </div>
                <div className="ma-ws-box">
                  {tenant.workspaceTitle}
                  <small>{tenant.workspaceSub}</small>
                </div>
              </div>
            ))}
          </div>
          <ul className="ma-checks">
            {MULTI_TENANCY_CHECKS.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </div>

        {/* Key Flows */}
        <div className="ma-card">
          <div className="ma-card-head">
            <FlowPathIcon className="ma-ico" />
            <span>جریان‌های کلیدی (Key Flows)</span>
          </div>
          <ol className="ma-flows">
            {KEY_FLOWS.map((flow) => (
              <li key={flow.num}>
                <span className="ma-flow-num">{flow.num}</span>
                <div>
                  <b>{flow.title}</b> {flow.description}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>

      {/* Abstraction & Extensibility */}
      <div className="ma-card">
        <div className="ma-card-head">
          <PuzzlePieceIcon className="ma-ico g" />
          <span>انتزاع و توسعه‌پذیری (Abstraction &amp; Extensibility)</span>
        </div>
        <div className="ma-ext-grid">
          {EXTENSIBILITY_ITEMS.map((item) => (
            <div className="ma-ext-item" key={item.id}>
              <ExtensibilityIcon icon={item.icon} />
              <div>
                <b>{item.title}</b>
                <small>{item.subtitle}</small>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
