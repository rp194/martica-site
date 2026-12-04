import {
  ABSTRACTION_CARDS,
  AGENT_CAPABILITIES,
  CLIENT_CAPABILITIES,
  CONNECTIVITY_FABRIC_ITEMS,
  CONTROL_PLANE_SERVICES,
  CORE_CAPABILITIES,
  EDGE_RELAY_NODES,
  INFRASTRUCTURE_ITEMS,
  KEY_FLOW_STEPS,
  MULTI_TENANCY_POINTS,
  SERVICE_EXPOSURE_ITEMS,
  TENANT_COLUMNS,
  type AbstractionIconName,
  type CapabilityIconName,
  type ControlPlaneIconName,
  type EdgeNodeIconName,
  type InfraIconName,
} from '../data/architectureDiagram';
import {
  AgentPlatformStrip,
  AnalyticsBarsIcon,
  BillingCardIcon,
  ChainLinkIcon,
  CheckMarkIcon,
  ClipboardCheckIcon,
  CloudIcon,
  CubeAgentIcon,
  DatabaseCylinderIcon,
  FourWayGatewayIcon,
  GearIcon,
  GlobeIcon,
  K8sHelmIcon,
  KeyFlowsRouteIcon,
  LayersStackIcon,
  LockIcon,
  MatricaLogoMark,
  MeshNodesIcon,
  MessageBusWaveIcon,
  MonitorIcon,
  PuzzleIcon,
  RouterBoxIcon,
  RoutingArrowsIcon,
  ServerStackIcon,
  ShieldIcon,
  StunArrowsIcon,
  UsersGroupIcon,
} from './ArchitectureIcons';

function CapabilityIcon({ name }: { name: CapabilityIconName }) {
  switch (name) {
    case 'mesh':
      return <MeshNodesIcon className="ad-cap-ico" />;
    case 'layers':
      return <LayersStackIcon className="ad-cap-ico" />;
    case 'routing':
      return <RoutingArrowsIcon className="ad-cap-ico" />;
    case 'monitor':
      return <MonitorIcon className="ad-cap-ico" />;
    case 'analytics':
      return <AnalyticsBarsIcon className="ad-cap-ico" />;
    case 'tenants':
      return <UsersGroupIcon className="ad-cap-ico" />;
  }
}

function ControlPlaneIcon({ name }: { name: ControlPlaneIconName }) {
  switch (name) {
    case 'gateway':
      return <FourWayGatewayIcon className="ad-cp-ico" />;
    case 'shield':
      return <ShieldIcon className="ad-cp-ico" />;
    case 'layers':
      return <LayersStackIcon className="ad-cp-ico" />;
    case 'mesh':
      return <MeshNodesIcon className="ad-cp-ico" />;
    case 'server':
      return <ServerStackIcon className="ad-cp-ico" />;
    case 'analytics':
      return <AnalyticsBarsIcon className="ad-cp-ico" />;
    case 'billing':
      return <BillingCardIcon className="ad-cp-ico" />;
  }
}

function EdgeNodeIcon({ name }: { name: EdgeNodeIconName }) {
  switch (name) {
    case 'stun':
      return <StunArrowsIcon className="ad-edge-ico" />;
    case 'relay':
      return <ServerStackIcon className="ad-edge-ico" />;
    case 'router':
      return <RouterBoxIcon className="ad-edge-ico" />;
  }
}

function ExposureIcon({
  name,
}: {
  name: (typeof SERVICE_EXPOSURE_ITEMS)[number]['icon'];
}) {
  switch (name) {
    case 'globe':
      return <GlobeIcon className="ad-exp-ico" />;
    case 'routing':
      return <RoutingArrowsIcon className="ad-exp-ico" />;
    case 'dns':
      return <span className="ad-dns-badge">DNS</span>;
    case 'link':
      return <ChainLinkIcon className="ad-exp-ico" />;
  }
}

function InfraIcon({ name }: { name: InfraIconName }) {
  switch (name) {
    case 'k8s':
      return <K8sHelmIcon className="ad-infra-ico" />;
    case 'mesh':
      return <MeshNodesIcon className="ad-infra-ico" />;
    case 'database':
      return <DatabaseCylinderIcon className="ad-infra-ico" />;
    case 'bus':
      return <MessageBusWaveIcon className="ad-infra-ico" />;
    case 'layers':
      return <LayersStackIcon className="ad-infra-ico" />;
    case 'db2':
      return <DatabaseCylinderIcon className="ad-infra-ico" />;
  }
}

function AbstractionIcon({ name }: { name: AbstractionIconName }) {
  switch (name) {
    case 'link':
      return <ChainLinkIcon className="ad-abs-ico ad-abs-ico-blue" />;
    case 'shield':
      return <ShieldIcon className="ad-abs-ico ad-abs-ico-teal" />;
    case 'database':
      return <DatabaseCylinderIcon className="ad-abs-ico ad-abs-ico-teal" />;
    case 'analytics':
      return <AnalyticsBarsIcon className="ad-abs-ico ad-abs-ico-teal" />;
  }
}

interface MatricaArchitectureDiagramProps {
  id?: string;
}

export function MatricaArchitectureDiagram({ id }: MatricaArchitectureDiagramProps) {
  return (
    <div
      id={id}
      className="ad-canvas"
      dir="ltr"
      role="img"
      aria-label="معماری کلان Cloud Connectivity Platform شامل Control Plane و Data Plane و Multi-Tenant Design و Agent و Client"
    >
      {/* Top Banner Header */}
      <div className="ad-header">
        <div className="ad-brand">
          <MatricaLogoMark className="ad-logo-svg" />
          <span className="ad-brand-name">Matrica</span>
        </div>
        <div className="ad-headline">
          <div className="ad-title">Cloud Connectivity Platform (SaaS)</div>
          <div className="ad-subtitle">
            Secure Connectivity, Exposure, and Remote Access for Teams
          </div>
        </div>
      </div>

      {/* Main 3-Column Architecture Grid */}
      <div className="ad-main-grid">
        {/* LEFT COLUMN */}
        <div className="ad-col-left">
          <div className="ad-panel ad-what-panel">
            <div className="ad-panel-heading">
              <span className="ad-accent-bar" aria-hidden="true" />
              <span>What It Is</span>
            </div>
            <p className="ad-what-text">
              A cloud-native, multi-tenant platform that provides secure private networking,
              service exposure, and remote access for teams and organizations.
            </p>
          </div>

          <div className="ad-panel ad-cap-panel">
            <div className="ad-panel-heading">
              <ClipboardCheckIcon className="ad-heading-ico" />
              <span>Core Capabilities</span>
            </div>
            <div className="ad-cap-list">
              {CORE_CAPABILITIES.map((cap) => (
                <div className="ad-cap-item" key={cap.id}>
                  <CapabilityIcon name={cap.icon} />
                  <div className="ad-cap-copy">
                    <div className="ad-cap-title">{cap.title}</div>
                    <div className="ad-cap-sub">{cap.subtitle}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* CENTER COLUMN: System Architecture */}
        <div className="ad-panel ad-col-center">
          <div className="ad-panel-heading ad-center-heading">
            <GearIcon className="ad-heading-ico ad-heading-ico-indigo" />
            <span>System Architecture (High-Level)</span>
          </div>

          {/* 1. Control Plane */}
          <div className="ad-plane ad-control-plane">
            <div className="ad-plane-bar ad-cp-bar">
              <GearIcon className="ad-plane-ico ad-plane-ico-indigo" />
              <strong>Control Plane</strong>
              <span>(Management &amp; Orchestration)</span>
            </div>
            <div className="ad-cp-grid">
              {CONTROL_PLANE_SERVICES.map((svc) => (
                <div className="ad-cp-card" key={svc.id}>
                  <ControlPlaneIcon name={svc.icon} />
                  <div className="ad-cp-title">{svc.title}</div>
                  {svc.subtitle && <div className="ad-cp-sub">{svc.subtitle}</div>}
                </div>
              ))}
            </div>
          </div>

          {/* Secure Channel Vertical Arrows */}
          <div className="ad-plane-channels">
            <div className="ad-channel">
              <div className="ad-v-arrow" aria-hidden="true">
                <span className="ad-v-line" />
                <span className="ad-v-head-down" />
              </div>
              <div className="ad-channel-text">
                <strong>Configuration &amp; Policies</strong>
                <span>(Secure Channel)</span>
              </div>
            </div>
            <div className="ad-channel">
              <div className="ad-v-arrow" aria-hidden="true">
                <span className="ad-v-head-up" />
                <span className="ad-v-line" />
              </div>
              <div className="ad-channel-text">
                <strong>Status, Telemetry &amp; Usage</strong>
                <span>(Secure Channel)</span>
              </div>
            </div>
          </div>

          {/* 2. Data Plane */}
          <div className="ad-plane ad-data-plane">
            <div className="ad-plane-bar ad-dp-bar">
              <LayersStackIcon className="ad-plane-ico ad-plane-ico-teal" />
              <strong>Data Plane</strong>
              <span>(Connectivity &amp; Traffic)</span>
            </div>

            <div className="ad-dp-grid">
              {/* Edge & Relay Network */}
              <div className="ad-dp-box">
                <div className="ad-dp-box-head">
                  <GlobeIcon className="ad-dp-head-ico" />
                  <div>
                    <div className="ad-dp-box-title">Edge &amp; Relay Network</div>
                    <div className="ad-dp-box-sub">(Global, Scalable)</div>
                  </div>
                </div>
                <div className="ad-edge-grid">
                  {EDGE_RELAY_NODES.map((node) => (
                    <div className="ad-edge-card" key={node.id}>
                      <EdgeNodeIcon name={node.icon} />
                      <div className="ad-edge-title">{node.title}</div>
                      <div className="ad-edge-sub">{node.subtitle}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Connectivity Fabric */}
              <div className="ad-dp-box">
                <div className="ad-dp-box-head">
                  <MeshNodesIcon className="ad-dp-head-ico" />
                  <div className="ad-dp-box-title">Connectivity Fabric</div>
                </div>
                <ul className="ad-check-list">
                  {CONNECTIVITY_FABRIC_ITEMS.map((item) => (
                    <li key={item}>
                      <CheckMarkIcon className="ad-check-ico" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Service Exposure */}
              <div className="ad-dp-box">
                <div className="ad-dp-box-head">
                  <CloudIcon className="ad-dp-head-ico" />
                  <div className="ad-dp-box-title">Service Exposure</div>
                </div>
                <div className="ad-exp-list">
                  {SERVICE_EXPOSURE_ITEMS.map((item) => (
                    <div className="ad-exp-pill" key={item.id}>
                      <ExposureIcon name={item.icon} />
                      <span>{item.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* 3. Agents & Clients Bridge Row */}
          <div className="ad-endpoints-row">
            {/* Agents */}
            <div className="ad-endpoint-card">
              <div className="ad-endpoint-head">
                <CubeAgentIcon className="ad-endpoint-ico" />
                <strong>Agents</strong>
                <span>(On Devices)</span>
              </div>
              <div className="ad-endpoint-body">
                <AgentPlatformStrip />
                <ul className="ad-check-list ad-check-compact">
                  {AGENT_CAPABILITIES.map((item) => (
                    <li key={item}>
                      <CheckMarkIcon className="ad-check-ico" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Encrypted Connectivity Bridge */}
            <div className="ad-bridge">
              <div className="ad-bridge-line">
                <span className="ad-h-arrow-left" aria-hidden="true" />
                <span className="ad-h-dashes" aria-hidden="true" />
                <span className="ad-lock-badge" aria-hidden="true">
                  <LockIcon className="ad-lock-ico" />
                </span>
                <span className="ad-h-dashes" aria-hidden="true" />
                <span className="ad-h-arrow-right" aria-hidden="true" />
              </div>
              <div className="ad-bridge-label">
                <strong>Encrypted Connectivity</strong>
                <span>(End-to-End / Mutual TLS)</span>
              </div>
            </div>

            {/* Clients */}
            <div className="ad-endpoint-card">
              <div className="ad-endpoint-head">
                <MonitorIcon className="ad-endpoint-ico" />
                <strong>Clients</strong>
                <span>(Web &amp; Desktop)</span>
              </div>
              <div className="ad-endpoint-body">
                <div className="ad-client-icons" aria-label="Web and Desktop Clients">
                  <div className="ad-client-ico-box">
                    <GlobeIcon className="ad-client-ico" />
                  </div>
                  <div className="ad-client-ico-box">
                    <MonitorIcon className="ad-client-ico" />
                  </div>
                </div>
                <ul className="ad-check-list ad-check-compact">
                  {CLIENT_CAPABILITIES.map((item) => (
                    <li key={item}>
                      <CheckMarkIcon className="ad-check-ico" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* 4. Infrastructure Layer */}
          <div className="ad-plane ad-infra-plane">
            <div className="ad-plane-bar ad-infra-bar">
              <CloudIcon className="ad-plane-ico ad-plane-ico-sky" />
              <strong>Infrastructure Layer</strong>
              <span>(Cloud-Native)</span>
            </div>
            <div className="ad-infra-grid">
              {INFRASTRUCTURE_ITEMS.map((item) => (
                <div className="ad-infra-item" key={item.id}>
                  <InfraIcon name={item.icon} />
                  <div className="ad-infra-title">{item.title}</div>
                  {item.subtitle && <div className="ad-infra-sub">{item.subtitle}</div>}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN */}
        <div className="ad-col-right">
          {/* Multi-Tenancy Design */}
          <div className="ad-panel ad-mt-panel">
            <div className="ad-panel-heading">
              <LayersStackIcon className="ad-heading-ico" />
              <span>Multi-Tenancy Design</span>
            </div>

            <div className="ad-mt-tree">
              <div className="ad-mt-root">Platform (SaaS)</div>
              <div className="ad-mt-branches" aria-hidden="true">
                <span className="ad-mt-stem" />
                <div className="ad-mt-bar">
                  <span className="ad-mt-drop" />
                  <span className="ad-mt-drop" />
                  <span className="ad-mt-drop" />
                </div>
              </div>
              <div className="ad-mt-grid-wrap">
                <div className="ad-mt-grid">
                  {TENANT_COLUMNS.map((tenant) => (
                    <div className="ad-mt-col" key={tenant.id}>
                      <div className={`ad-mt-tenant ad-mt-${tenant.theme}`}>
                        <div className="ad-mt-name">{tenant.name}</div>
                        <div className="ad-mt-sub">{tenant.orgLabel}</div>
                        <UsersGroupIcon className="ad-mt-user-ico" />
                      </div>
                      <div className="ad-mt-ws-arrow" aria-hidden="true">
                        ↓
                      </div>
                      <div className={`ad-mt-ws ad-mt-${tenant.theme}`}>
                        <div className="ad-mt-ws-title">{tenant.workspaceTitle}</div>
                        <div className="ad-mt-sub">{tenant.workspaceSub}</div>
                      </div>
                    </div>
                  ))}
                </div>
                <span className="ad-mt-ellipsis" aria-hidden="true">
                  …
                </span>
              </div>
            </div>

            <ul className="ad-check-list ad-mt-list">
              {MULTI_TENANCY_POINTS.map((point) => (
                <li key={point}>
                  <CheckMarkIcon className="ad-check-ico" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Key Flows */}
          <div className="ad-panel ad-flows-panel">
            <div className="ad-panel-heading">
              <KeyFlowsRouteIcon className="ad-heading-ico" />
              <span>Key Flows</span>
            </div>
            <ol className="ad-flows-list">
              {KEY_FLOW_STEPS.map((flow) => (
                <li key={flow.step}>
                  <span className="ad-flow-num">{flow.step}</span>
                  <div className="ad-flow-copy">
                    <strong>{flow.title}</strong> {flow.description}
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* Abstraction & Extensibility */}
          <div className="ad-panel ad-abs-panel">
            <div className="ad-panel-heading">
              <PuzzleIcon className="ad-heading-ico" />
              <span>Abstraction &amp; Extensibility</span>
            </div>
            <div className="ad-abs-grid">
              {ABSTRACTION_CARDS.map((card) => (
                <div className="ad-abs-card" key={card.id}>
                  <AbstractionIcon name={card.icon} />
                  <div className="ad-abs-copy">
                    <div className="ad-abs-title">{card.title}</div>
                    <div className="ad-abs-sub">{card.details}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
