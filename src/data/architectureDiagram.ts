export type CapabilityIconName =
  | 'mesh'
  | 'layers'
  | 'routing'
  | 'monitor'
  | 'analytics'
  | 'tenants';

export type ControlPlaneIconName =
  | 'gateway'
  | 'shield'
  | 'layers'
  | 'mesh'
  | 'server'
  | 'analytics'
  | 'billing';

export type EdgeNodeIconName = 'stun' | 'relay' | 'router';

export type InfraIconName = 'k8s' | 'mesh' | 'database' | 'bus' | 'layers' | 'db2';

export type AbstractionIconName = 'link' | 'shield' | 'database' | 'analytics';

export interface CapabilityItem {
  id: string;
  title: string;
  subtitle: string;
  icon: CapabilityIconName;
}

export interface ControlPlaneService {
  id: string;
  title: string;
  subtitle?: string;
  icon: ControlPlaneIconName;
}

export interface EdgeNodeItem {
  id: string;
  title: string;
  subtitle: string;
  icon: EdgeNodeIconName;
}

export interface InfrastructureItem {
  id: string;
  title: string;
  subtitle?: string;
  icon: InfraIconName;
}

export interface TenantColumn {
  id: string;
  name: string;
  orgLabel: string;
  workspaceTitle: string;
  workspaceSub: string;
  theme: 'mint' | 'sky' | 'lavender';
}

export interface KeyFlowStep {
  step: number;
  title: string;
  description: string;
}

export interface AbstractionCard {
  id: string;
  title: string;
  details: string;
  icon: AbstractionIconName;
}

export const CORE_CAPABILITIES: CapabilityItem[] = [
  {
    id: 'mesh',
    title: 'Private Network (Mesh)',
    subtitle: 'Secure, team-based connectivity',
    icon: 'mesh',
  },
  {
    id: 'exposure',
    title: 'Service Exposure',
    subtitle: 'Public or private access to local services (HTTP/TCP/...)',
    icon: 'layers',
  },
  {
    id: 'gateway',
    title: 'Gateway & Routing',
    subtitle: 'Intelligent traffic routing and policy control',
    icon: 'routing',
  },
  {
    id: 'remote',
    title: 'Remote Access',
    subtitle: 'Remote desktop, terminal, and file transfer',
    icon: 'monitor',
  },
  {
    id: 'monitoring',
    title: 'Monitoring & Analytics',
    subtitle: 'Real-time visibility and usage insights',
    icon: 'analytics',
  },
  {
    id: 'multitenant',
    title: 'Multi-Tenant SaaS',
    subtitle: 'Isolated and scalable for multiple organizations',
    icon: 'tenants',
  },
];

export const CONTROL_PLANE_SERVICES: ControlPlaneService[] = [
  { id: 'api-gw', title: 'API Gateway', subtitle: '(Tenant Aware)', icon: 'gateway' },
  { id: 'iam', title: 'Identity & Access', subtitle: '(SSO, RBAC)', icon: 'shield' },
  { id: 'tenant-ws', title: 'Tenant & Workspace Service', icon: 'layers' },
  {
    id: 'orchestrator',
    title: 'Network Orchestrator',
    subtitle: '(Mesh, Routes, Policies)',
    icon: 'mesh',
  },
  {
    id: 'resource',
    title: 'Resource Service',
    subtitle: '(Devices, Services, Tunnels)',
    icon: 'server',
  },
  {
    id: 'observability',
    title: 'Observability',
    subtitle: '(Metrics, Logs, Traces)',
    icon: 'analytics',
  },
  { id: 'billing', title: 'Billing & Usage', subtitle: '(Plans, Quotas)', icon: 'billing' },
];

export const EDGE_RELAY_NODES: EdgeNodeItem[] = [
  { id: 'stun', title: 'STUN / TURN', subtitle: '(NAT Traversal)', icon: 'stun' },
  { id: 'relay', title: 'Relay Nodes', subtitle: '(Traffic Fallback)', icon: 'relay' },
  { id: 'gateway', title: 'Gateway Nodes', subtitle: '(Exposure & Routing)', icon: 'router' },
];

export const CONNECTIVITY_FABRIC_ITEMS: string[] = [
  'Secure Tunnel (Encrypted)',
  'P2P (Direct when possible)',
  'Relay (When needed)',
  'Service Proxy / Ingress',
  'Traffic Inspection (Optional)',
];

export const SERVICE_EXPOSURE_ITEMS = [
  { id: 'http', label: 'HTTP / HTTPS', icon: 'globe' },
  { id: 'tcp', label: 'TCP / UDP', icon: 'routing' },
  { id: 'dns', label: 'Private DNS', icon: 'dns' },
  { id: 'domains', label: 'Custom Domains', icon: 'link' },
] as const;

export const AGENT_CAPABILITIES: string[] = [
  'Join Private Network',
  'Expose Local Services',
  'Remote Access (RDP/VNC/SSH)',
  'File Transfer',
  'Telemetry & Health',
];

export const CLIENT_CAPABILITIES: string[] = [
  'Management Console',
  'Remote Desktop / Terminal',
  'File Transfer',
  'Service Access (Tunnels)',
  'Monitoring & Analytics',
];

export const INFRASTRUCTURE_ITEMS: InfrastructureItem[] = [
  { id: 'k8s', title: 'Container Orchestration', subtitle: '(Scalable & HA)', icon: 'k8s' },
  { id: 'mesh', title: 'Service Mesh / Networking', icon: 'mesh' },
  { id: 'storage', title: 'Storage', subtitle: '(Config, Metadata, Files)', icon: 'database' },
  { id: 'bus', title: 'Message Bus', subtitle: '(Events & Automation)', icon: 'bus' },
  { id: 'cache', title: 'Cache', subtitle: '(High-Performance)', icon: 'layers' },
  { id: 'db', title: 'Database', subtitle: '(Multi-Tenant)', icon: 'db2' },
];

export const TENANT_COLUMNS: TenantColumn[] = [
  {
    id: 'tenant-a',
    name: 'Tenant A',
    orgLabel: '(Organization)',
    workspaceTitle: 'Workspaces',
    workspaceSub: '(Teams/Projects)',
    theme: 'mint',
  },
  {
    id: 'tenant-b',
    name: 'Tenant B',
    orgLabel: '(Organization)',
    workspaceTitle: 'Workspaces',
    workspaceSub: '(Teams/Projects)',
    theme: 'sky',
  },
  {
    id: 'tenant-c',
    name: 'Tenant C',
    orgLabel: '(Organization)',
    workspaceTitle: 'Workspaces',
    workspaceSub: '(Teams/Projects)',
    theme: 'lavender',
  },
];

export const MULTI_TENANCY_POINTS: string[] = [
  'Logical isolation of data, network, and resources',
  'Tenant-aware access control (RBAC)',
  'Per-tenant policies, quotas, and billing',
  'Scalable and secure by design',
];

export const KEY_FLOW_STEPS: KeyFlowStep[] = [
  { step: 1, title: 'Onboarding:', description: 'Create organization/workspace, invite members' },
  { step: 2, title: 'Agent Enrollment:', description: 'Install agent, authenticate, join network' },
  { step: 3, title: 'Connectivity:', description: 'Establish secure tunnel (P2P or via relay)' },
  { step: 4, title: 'Service Exposure:', description: 'Publish local service to a secure endpoint' },
  { step: 5, title: 'Remote Access:', description: 'Connect to device (desktop, terminal, files)' },
  { step: 6, title: 'Observability:', description: 'Monitor traffic, sessions, and usage per tenant' },
];

export const ABSTRACTION_CARDS: AbstractionCard[] = [
  {
    id: 'transport',
    title: 'Transport Layer',
    details: '(Pluggable: e.g., WireGuard, QUIC, etc.)',
    icon: 'link',
  },
  {
    id: 'auth',
    title: 'Access & Auth',
    details: '(Pluggable: e.g., OAuth, OIDC, SAML, etc.)',
    icon: 'shield',
  },
  {
    id: 'storage',
    title: 'Storage Layer',
    details: '(Pluggable: e.g., S3, MinIO, etc.)',
    icon: 'database',
  },
  {
    id: 'observability',
    title: 'Observability',
    details: '(Pluggable: e.g., Prometheus, OpenTelemetry, etc.)',
    icon: 'analytics',
  },
];
