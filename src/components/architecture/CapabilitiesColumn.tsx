import {
  CORE_CAPABILITIES,
  WHAT_IT_IS,
  type CapIconKey,
} from '../../data/architectureBoard';
import {
  BarChartIcon,
  LayersIcon,
  ListDocIcon,
  MeshIcon,
  MonitorIcon,
  RoutingIcon,
  UsersIcon,
} from './ArchitectureBoardIcons';

function CapabilityIcon({ icon }: { icon: CapIconKey }) {
  switch (icon) {
    case 'mesh':
      return <MeshIcon />;
    case 'layers':
      return <LayersIcon />;
    case 'routing':
      return <RoutingIcon />;
    case 'monitor':
      return <MonitorIcon />;
    case 'chart':
      return <BarChartIcon />;
    case 'users':
      return <UsersIcon />;
  }
}

export function CapabilitiesColumn() {
  return (
    <div className="ma-block-group">
      <div className="ma-intro-strip">
        <div className="ma-card-head ma-head-tight">
          <span className="ma-accent-bar" aria-hidden="true" />
          <span>{WHAT_IT_IS.heading}</span>
        </div>
        <p className="ma-what-text">{WHAT_IT_IS.body}</p>
      </div>

      <div className="ma-card">
        <div className="ma-card-head">
          <ListDocIcon className="ma-ico" />
          <span>قابلیت‌های هسته پلتفرم</span>
        </div>
        <div className="ma-cap-grid">
          {CORE_CAPABILITIES.map((cap) => (
            <div className="ma-cap-item" key={cap.id}>
              <CapabilityIcon icon={cap.icon} />
              <div>
                <b>{cap.title}</b>
                <span>{cap.description}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
