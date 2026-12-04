import {
  AGENT_ITEMS,
  CLIENT_ITEMS,
  CONNECTIVITY_FABRIC_ITEMS,
  CONTROL_PLANE_SERVICES,
  EDGE_RELAY_NODES,
  INFRASTRUCTURE_ITEMS,
  SERVICE_EXPOSURE_ITEMS,
  type ControlIconKey,
  type EdgeIconKey,
  type ExposureIconKey,
  type InfraIconKey,
} from '../../data/architectureBoard';
import {
  BarChartIcon,
  BillingIcon,
  BrowserIcon,
  CacheLayersIcon,
  CloudIcon,
  ContainerHexIcon,
  CubeIcon,
  DatabaseIcon,
  DnsBoxIcon,
  GatewayCrossIcon,
  GatewayNodeIcon,
  GearFullIcon,
  GearSimpleIcon,
  GlobeIcon,
  LaptopIcon,
  LayersIcon,
  LinkIcon,
  LockIcon,
  MeshIcon,
  MessageBusIcon,
  MonitorIcon,
  ServerIcon,
  ShieldIcon,
  StorageCylinderIcon,
  StunIcon,
  SwapArrowsIcon,
  TerminalIcon,
  UserProfileIcon,
  WindowsIcon,
} from './ArchitectureBoardIcons';

function ControlIcon({ icon }: { icon: ControlIconKey }) {
  switch (icon) {
    case 'gateway':
      return <GatewayCrossIcon />;
    case 'shield':
      return <ShieldIcon />;
    case 'layers':
      return <LayersIcon />;
    case 'mesh':
      return <MeshIcon />;
    case 'server':
      return <ServerIcon />;
    case 'chart':
      return <BarChartIcon />;
    case 'billing':
      return <BillingIcon />;
  }
}

function EdgeIcon({ icon }: { icon: EdgeIconKey }) {
  switch (icon) {
    case 'stun':
      return <StunIcon />;
    case 'relay':
      return <ServerIcon />;
    case 'gatewayNode':
      return <GatewayNodeIcon />;
  }
}

function ExposureIcon({ icon }: { icon: ExposureIconKey }) {
  switch (icon) {
    case 'globe':
      return <GlobeIcon />;
    case 'swap':
      return <SwapArrowsIcon />;
    case 'dns':
      return <DnsBoxIcon />;
    case 'link':
      return <LinkIcon />;
  }
}

function InfraIcon({ icon }: { icon: InfraIconKey }) {
  switch (icon) {
    case 'container':
      return <ContainerHexIcon />;
    case 'mesh':
      return <MeshIcon />;
    case 'storage':
      return <StorageCylinderIcon />;
    case 'bus':
      return <MessageBusIcon />;
    case 'cache':
      return <CacheLayersIcon />;
    case 'database':
      return <DatabaseIcon />;
  }
}

export function SystemArchitectureColumn() {
  return (
    <div className="ma-arch-shell">
      <div className="ma-card-head ma-head-tight">
        <GearFullIcon className="ma-ico n" />
        <span>
          معماری سامانه <span className="ma-sub">(نمای کلان / High-Level)</span>
        </span>
      </div>

      {/* 1. Control Plane */}
      <div className="ma-plane control">
        <div className="ma-card-head ma-plane-head">
          <GearSimpleIcon className="ma-ico" />
          <span>
            <span className="ltr">Control Plane</span>{' '}
            <span className="ma-sub">(مدیریت و هماهنگ‌سازی)</span>
          </span>
        </div>
        <div className="ma-ctrl-grid">
          {CONTROL_PLANE_SERVICES.map((svc) => (
            <div className="ma-mini-box" key={svc.id}>
              <ControlIcon icon={svc.icon} />
              <b>{svc.title}</b>
              {svc.subtitle && <small>{svc.subtitle}</small>}
            </div>
          ))}
        </div>
      </div>

      {/* Bidirectional Secure Channel */}
      <div className="ma-channel-row">
        <div className="ma-channel">
          <span className="ma-arrow-pill" aria-hidden="true">
            ↓
          </span>
          <div>
            پیکربندی و سیاست‌ها<span>(کانال امن)</span>
          </div>
        </div>
        <div className="ma-channel">
          <span className="ma-arrow-pill g" aria-hidden="true">
            ↑
          </span>
          <div>
            وضعیت، تله‌متری و مصرف<span>(کانال امن)</span>
          </div>
        </div>
      </div>

      {/* 2. Data Plane */}
      <div className="ma-plane data">
        <div className="ma-card-head ma-plane-head">
          <LayersIcon className="ma-ico g" />
          <span>
            <span className="ltr">Data Plane</span>{' '}
            <span className="ma-sub">(اتصال و عبور ترافیک)</span>
          </span>
        </div>
        <div className="ma-data-grid">
          {/* Edge & Relay Network (Full-width top panel) */}
          <div className="ma-subpanel ma-subpanel-wide">
            <div className="ma-subpanel-head">
              <GlobeIcon className="ma-ico g" />
              <div>
                شبکه لبه و رله <small>(سراسری و مقیاس‌پذیر)</small>
              </div>
            </div>
            <div className="ma-edge-nodes">
              {EDGE_RELAY_NODES.map((node) => (
                <div className="ma-edge-node" key={node.id}>
                  <EdgeIcon icon={node.icon} />
                  <div>
                    <b>{node.title}</b>
                    <small>{node.subtitle}</small>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Connectivity Fabric */}
          <div className="ma-subpanel">
            <div className="ma-subpanel-head">
              <MeshIcon className="ma-ico g" />
              <div>بستر اتصال (Fabric)</div>
            </div>
            <ul className="ma-checks">
              {CONNECTIVITY_FABRIC_ITEMS.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          {/* Service Exposure */}
          <div className="ma-subpanel">
            <div className="ma-subpanel-head">
              <CloudIcon className="ma-ico g" />
              <div>انتشار سرویس</div>
            </div>
            <div className="ma-exp-list">
              {SERVICE_EXPOSURE_ITEMS.map((item) => (
                <div className="ma-exp-row" key={item.id}>
                  <ExposureIcon icon={item.icon} />
                  <span className={item.ltr ? 'ltr' : undefined}>{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 3. Agents & Clients */}
      <div className="ma-endpoints-row">
        <div className="ma-ep-card">
          <div className="ma-card-head ma-ep-head">
            <CubeIcon className="ma-ico n" />
            <span>
              Agentها <span className="ma-sub">(روی دستگاه‌ها)</span>
            </span>
          </div>
          <div className="ma-ep-body">
            <div className="ma-os-badges" aria-label="پلتفرم‌های پشتیبانی‌شده">
              <span className="ma-os-pill" title="Windows">
                <WindowsIcon />
              </span>
              <span className="ma-os-pill" title="macOS / Desktop">
                <LaptopIcon />
              </span>
              <span className="ma-os-pill" title="Linux / Terminal">
                <TerminalIcon />
              </span>
              <span className="ma-os-pill" title="Cloud / Containers">
                <CloudIcon />
              </span>
            </div>
            <ul className="ma-checks">
              {AGENT_ITEMS.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="ma-tunnel-link">
          <div className="ma-tunnel-line">
            <span className="ma-lock-badge" aria-hidden="true">
              <LockIcon />
            </span>
          </div>
          <b>ارتباط رمزنگاری‌شده</b>
          <small className="ltr">(End-to-End / Mutual TLS)</small>
        </div>

        <div className="ma-ep-card">
          <div className="ma-card-head ma-ep-head">
            <MonitorIcon className="ma-ico n" />
            <span>
              کلاینت‌ها <span className="ma-sub">(وب و دسکتاپ)</span>
            </span>
          </div>
          <div className="ma-ep-body">
            <div className="ma-os-badges" aria-label="اپلیکیشن‌های کلاینت">
              <span className="ma-os-pill" title="کنسول وب">
                <BrowserIcon />
              </span>
              <span className="ma-os-pill" title="تیم و مدیران">
                <UserProfileIcon />
              </span>
            </div>
            <ul className="ma-checks">
              {CLIENT_ITEMS.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* 4. Infrastructure Layer */}
      <div className="ma-plane infra">
        <div className="ma-card-head ma-plane-head">
          <CloudIcon className="ma-ico n" />
          <span>
            لایه زیرساخت <span className="ma-sub">(Cloud-Native)</span>
          </span>
        </div>
        <div className="ma-infra-grid">
          {INFRASTRUCTURE_ITEMS.map((item) => (
            <div className="ma-infra-item" key={item.id}>
              <InfraIcon icon={item.icon} />
              <div>
                <b>{item.title}</b>
                {item.subtitle && <small>{item.subtitle}</small>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
