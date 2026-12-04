export type CapIconKey = 'mesh' | 'layers' | 'routing' | 'monitor' | 'chart' | 'users';
export type ControlIconKey =
  | 'gateway'
  | 'shield'
  | 'layers'
  | 'mesh'
  | 'server'
  | 'chart'
  | 'billing';
export type EdgeIconKey = 'stun' | 'relay' | 'gatewayNode';
export type ExposureIconKey = 'globe' | 'swap' | 'dns' | 'link';
export type InfraIconKey = 'container' | 'mesh' | 'storage' | 'bus' | 'cache' | 'database';
export type ExtIconKey = 'link' | 'shield' | 'storage' | 'chart';

export interface CapabilityItem {
  id: string;
  title: string;
  description: string;
  icon: CapIconKey;
}

export interface ControlPlaneItem {
  id: string;
  title: string;
  subtitle?: string;
  icon: ControlIconKey;
}

export interface EdgeNodeItem {
  id: string;
  title: string;
  subtitle: string;
  icon: EdgeIconKey;
}

export interface ExposureItem {
  id: string;
  label: string;
  ltr?: boolean;
  icon: ExposureIconKey;
}

export interface InfraItem {
  id: string;
  title: string;
  subtitle?: string;
  icon: InfraIconKey;
}

export interface TenantNode {
  id: string;
  title: string;
  subtitle: string;
  workspaceTitle: string;
  workspaceSub: string;
  tone: 't1' | 't2' | 't3';
}

export interface KeyFlowItem {
  num: string;
  title: string;
  description: string;
}

export interface ExtensibilityItem {
  id: string;
  title: string;
  subtitle: string;
  icon: ExtIconKey;
}

export const BOARD_HEADER = {
  title: 'پلتفرم ارتباطات ابری (Cloud SaaS)',
  subtitle: 'ارتباط امن، انتشار سرویس و دسترسی راه دور برای تیم‌ها',
};

export const WHAT_IT_IS = {
  heading: 'ماتریکا چیست؟',
  body: 'پلتفرمی ابری و چندمستاجری (Multi-tenant) برای ایجاد شبکه خصوصی امن، انتشار سرویس‌های محلی و دسترسی راه دور برای تیم‌ها و سازمان‌ها.',
};

export const CORE_CAPABILITIES: CapabilityItem[] = [
  {
    id: 'mesh',
    title: 'شبکه خصوصی (Mesh)',
    description: 'اتصال امن و مستقیم در سطح تیم',
    icon: 'mesh',
  },
  {
    id: 'exposure',
    title: 'انتشار سرویس (Exposure)',
    description: 'دسترسی عمومی یا خصوصی به سرویس‌های محلی (HTTP/TCP/...)',
    icon: 'layers',
  },
  {
    id: 'routing',
    title: 'درگاه و مسیریابی (Gateway)',
    description: 'مسیریابی هوشمند ترافیک و اعمال Policy',
    icon: 'routing',
  },
  {
    id: 'remote',
    title: 'دسترسی راه دور (Remote)',
    description: 'دسکتاپ راه دور، ترمینال و انتقال فایل',
    icon: 'monitor',
  },
  {
    id: 'monitoring',
    title: 'پایش و تحلیل (Analytics)',
    description: 'مشاهده‌پذیری زنده و گزارش مصرف',
    icon: 'chart',
  },
  {
    id: 'multitenant',
    title: 'SaaS چندمستاجری',
    description: 'جداسازی کامل و مقیاس‌پذیر برای سازمان‌ها',
    icon: 'users',
  },
];

export const CONTROL_PLANE_SERVICES: ControlPlaneItem[] = [
  { id: 'api-gw', title: 'API Gateway', subtitle: '(آگاه به Tenant)', icon: 'gateway' },
  { id: 'iam', title: 'هویت و دسترسی', subtitle: '(SSO, RBAC)', icon: 'shield' },
  { id: 'tenant-ws', title: 'سرویس Tenant و Workspace', icon: 'layers' },
  { id: 'orch', title: 'هماهنگ‌ساز شبکه', subtitle: '(Mesh، مسیر، Policy)', icon: 'mesh' },
  { id: 'res', title: 'سرویس منابع', subtitle: '(دستگاه، سرویس، تونل)', icon: 'server' },
  { id: 'obs', title: 'مشاهده‌پذیری', subtitle: '(Metrics, Logs, Traces)', icon: 'chart' },
  { id: 'bill', title: 'صورتحساب و مصرف', subtitle: '(پلن و سهمیه)', icon: 'billing' },
];

export const EDGE_RELAY_NODES: EdgeNodeItem[] = [
  { id: 'stun', title: 'STUN / TURN', subtitle: '(عبور از NAT)', icon: 'stun' },
  { id: 'relay', title: 'گره‌های Relay', subtitle: '(مسیر پشتیبان)', icon: 'relay' },
  { id: 'gw', title: 'گره‌های Gateway', subtitle: '(انتشار و مسیریابی)', icon: 'gatewayNode' },
];

export const CONNECTIVITY_FABRIC_ITEMS: string[] = [
  'تونل امن (رمزنگاری‌شده)',
  'ارتباط مستقیم P2P (در صورت امکان)',
  'عبور از Relay (در صورت نیاز)',
  'پروکسی سرویس / Ingress',
  'بازرسی ترافیک (اختیاری)',
];

export const SERVICE_EXPOSURE_ITEMS: ExposureItem[] = [
  { id: 'http', label: 'HTTP / HTTPS', ltr: true, icon: 'globe' },
  { id: 'tcp', label: 'TCP / UDP', ltr: true, icon: 'swap' },
  { id: 'dns', label: 'Private DNS', ltr: true, icon: 'dns' },
  { id: 'domain', label: 'دامنه اختصاصی', icon: 'link' },
];

export const AGENT_ITEMS: string[] = [
  'عضویت در شبکه خصوصی',
  'انتشار سرویس‌های محلی',
  'دسترسی راه دور (RDP/VNC/SSH)',
  'انتقال فایل',
  'تله‌متری و سلامت گره',
];

export const CLIENT_ITEMS: string[] = [
  'کنسول مدیریت',
  'دسکتاپ راه دور / ترمینال',
  'انتقال فایل',
  'دسترسی به سرویس (تونل‌ها)',
  'پایش و تحلیل',
];

export const INFRASTRUCTURE_ITEMS: InfraItem[] = [
  { id: 'k8s', title: 'مدیریت کانتینر', subtitle: '(مقیاس‌پذیر و HA)', icon: 'container' },
  { id: 'mesh', title: 'Service Mesh و شبکه', icon: 'mesh' },
  { id: 'storage', title: 'ذخیره‌سازی', subtitle: '(تنظیمات، متادیتا، فایل)', icon: 'storage' },
  { id: 'bus', title: 'Message Bus', subtitle: '(رویداد و اتوماسیون)', icon: 'bus' },
  { id: 'cache', title: 'لایه Cache', subtitle: '(کارایی بالا)', icon: 'cache' },
  { id: 'db', title: 'پایگاه داده', subtitle: '(چندمستاجری)', icon: 'database' },
];

export const TENANT_NODES: TenantNode[] = [
  {
    id: 'ta',
    title: 'Tenant A',
    subtitle: '(سازمان)',
    workspaceTitle: 'Workspaceها',
    workspaceSub: '(تیم / پروژه)',
    tone: 't1',
  },
  {
    id: 'tb',
    title: 'Tenant B',
    subtitle: '(سازمان)',
    workspaceTitle: 'Workspaceها',
    workspaceSub: '(تیم / پروژه)',
    tone: 't2',
  },
  {
    id: 'tc',
    title: 'Tenant C',
    subtitle: '(سازمان)',
    workspaceTitle: 'Workspaceها',
    workspaceSub: '(تیم / پروژه)',
    tone: 't3',
  },
];

export const MULTI_TENANCY_CHECKS: string[] = [
  'جداسازی منطقی داده، شبکه و منابع',
  'کنترل دسترسی آگاه به Tenant (RBAC)',
  'سیاست، سهمیه و صورتحساب مستقل هر Tenant',
  'طراحی امن و مقیاس‌پذیر از پایه',
];

export const KEY_FLOWS: KeyFlowItem[] = [
  { num: '۱', title: 'راه‌اندازی اولیه:', description: 'ساخت سازمان/Workspace و دعوت اعضا' },
  { num: '۲', title: 'ثبت Agent:', description: 'نصب Agent، احراز هویت و اتصال به شبکه' },
  { num: '۳', title: 'برقراری اتصال:', description: 'ایجاد تونل امن (P2P یا از مسیر Relay)' },
  { num: '۴', title: 'انتشار سرویس:', description: 'انتشار سرویس محلی روی Endpoint امن' },
  { num: '۵', title: 'دسترسی راه دور:', description: 'اتصال به دستگاه (دسکتاپ، ترمینال، فایل)' },
  { num: '۶', title: 'مشاهده‌پذیری:', description: 'پایش ترافیک، نشست‌ها و مصرف هر Tenant' },
];

export const EXTENSIBILITY_ITEMS: ExtensibilityItem[] = [
  {
    id: 'transport',
    title: 'لایه انتقال',
    subtitle: '(ماژولار: WireGuard، QUIC و ...)',
    icon: 'link',
  },
  {
    id: 'auth',
    title: 'احراز هویت و دسترسی',
    subtitle: '(ماژولار: OAuth، OIDC، SAML)',
    icon: 'shield',
  },
  {
    id: 'storage',
    title: 'لایه ذخیره‌سازی',
    subtitle: '(ماژولار: S3، MinIO و ...)',
    icon: 'storage',
  },
  {
    id: 'obs',
    title: 'مشاهده‌پذیری',
    subtitle: '(ماژولار: Prometheus، OpenTelemetry)',
    icon: 'chart',
  },
];
