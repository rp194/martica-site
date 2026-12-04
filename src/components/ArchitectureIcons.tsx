interface IconProps {
  className?: string;
}

export function MatricaLogoMark({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 42 28" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="matricaMarkGrad" x1="2" y1="2" x2="40" y2="26" gradientUnits="userSpaceOnUse">
          <stop stopColor="#089c8d" />
          <stop offset="1" stopColor="#2ac7a2" />
        </linearGradient>
      </defs>
      <path
        d="M2.5 25L9.8 3H16L21 15L26 3H32.2L39.5 25H33.2L28.5 11.4L23.4 23.6H18.6L13.5 11.4L8.8 25H2.5Z"
        fill="url(#matricaMarkGrad)"
      />
    </svg>
  );
}

export function ClipboardCheckIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="5" y="4" width="14" height="17" rx="2" />
      <path d="M9 4V3h6v1" />
      <path d="M9 11h6M9 15h4" />
    </svg>
  );
}

export function MeshNodesIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="5.5" r="2.2" />
      <circle cx="5.5" cy="17.5" r="2.2" />
      <circle cx="18.5" cy="17.5" r="2.2" />
      <path d="M10.8 7.5L6.7 15.5M13.2 7.5l4.1 8M7.8 17.5h8.4" />
    </svg>
  );
}

export function LayersStackIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polygon points="12 3 21 8 12 13 3 8 12 3" />
      <polyline points="3 13 12 18 21 13" />
      <polyline points="3 17.5 12 22 21 17.5" />
    </svg>
  );
}

export function RoutingArrowsIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 9h15l-3.5-3.5" />
      <path d="M20 15H5l3.5 3.5" />
    </svg>
  );
}

export function MonitorIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="4" width="18" height="12.5" rx="2" />
      <path d="M8.5 20h7M12 16.5V20" />
    </svg>
  );
}

export function AnalyticsBarsIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M6 19v-5M12 19V9M18 19V5" />
    </svg>
  );
}

export function UsersGroupIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="9.5" cy="8.5" r="3" />
      <path d="M3.5 19c0-3 2.7-5 6-5s6 2 6 5" />
      <circle cx="16.5" cy="9.5" r="2.3" />
      <path d="M16.5 14.2c2.2.3 4 1.8 4 4.3" />
    </svg>
  );
}

export function GearIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="3.2" />
      <path d="M12 2.8v2.4M12 18.8v2.4M4.9 4.9l1.7 1.7M17.4 17.4l1.7 1.7M2.8 12h2.4M18.8 12h2.4M4.9 19.1l1.7-1.7M17.4 6.6l1.7-1.7" />
    </svg>
  );
}

export function FourWayGatewayIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 3v18M3 12h18" />
      <path d="M9.5 5.5L12 3l2.5 2.5M9.5 18.5L12 21l2.5-2.5M5.5 9.5L3 12l2.5 2.5M18.5 9.5L21 12l-2.5 2.5" />
    </svg>
  );
}

export function ShieldIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 3l7 3v5.5c0 4.6-3 8-7 9.5-4-1.5-7-4.9-7-9.5V6l7-3z" />
    </svg>
  );
}

export function ServerStackIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="4" y="4" width="16" height="6.5" rx="1.5" />
      <rect x="4" y="13.5" width="16" height="6.5" rx="1.5" />
      <circle cx="8" cy="7.2" r="0.9" fill="currentColor" stroke="none" />
      <circle cx="8" cy="16.7" r="0.9" fill="currentColor" stroke="none" />
      <path d="M11.5 7.2h5M11.5 16.7h5" />
    </svg>
  );
}

export function BillingCardIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="5.5" width="18" height="13" rx="2" />
      <path d="M3 10h18M7 14.5h4" />
    </svg>
  );
}

export function GlobeIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <ellipse cx="12" cy="12" rx="4.2" ry="9" />
      <path d="M3.5 9h17M3.5 15h17" />
    </svg>
  );
}

export function StunArrowsIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 4v16" />
      <path d="M3.5 12h5.5m0 0L6.8 9.8M9 12l-2.2 2.2" />
      <path d="M20.5 12H15m0 0l2.2-2.2M15 12l2.2 2.2" />
    </svg>
  );
}

export function RouterBoxIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3.5" y="12.5" width="17" height="7" rx="1.8" />
      <path d="M8 12.5V8M16 12.5V7M7.5 16h.01M11 16h.01M14.5 16h2.5" />
    </svg>
  );
}

export function CloudIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M6.5 18.5h11a4 4 0 0 0 .8-7.9A5.5 5.5 0 0 0 7.6 9.1 3.7 3.7 0 0 0 6.5 18.5z" />
    </svg>
  );
}

export function ChainLinkIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M10 13a4.5 4.5 0 0 0 6.4 0l2.4-2.4a4.5 4.5 0 0 0-6.4-6.4L11 5.6" />
      <path d="M14 11a4.5 4.5 0 0 0-6.4 0l-2.4 2.4a4.5 4.5 0 1 0 6.4 6.4L13 18.4" />
    </svg>
  );
}

export function CheckMarkIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 8.5l3.2 3.2L13 4.8" />
    </svg>
  );
}

export function CubeAgentIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 2.8L20 7.3v9.4L12 21.2 4 16.7V7.3L12 2.8z" />
      <path d="M12 12l8-4.7M12 12v9.2M12 12L4 7.3" />
    </svg>
  );
}

export function LockIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="5" y="10.5" width="14" height="10" rx="2.2" />
      <path d="M8.2 10.5V7.8a3.8 3.8 0 0 1 7.6 0v2.7" />
      <circle cx="12" cy="15.5" r="1.2" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function K8sHelmIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <polygon points="12 2.2 20.5 6.8 20.5 17.2 12 21.8 3.5 17.2 3.5 6.8" fill="#2d6cdf" />
      <circle cx="12" cy="12" r="3.4" stroke="#fff" strokeWidth="1.5" />
      <path d="M12 5.2v3.2M12 15.6v3.2M6 8.6l2.8 1.6M15.2 13.8l2.8 1.6M18 8.6l-2.8 1.6M8.8 13.8L6 15.4" stroke="#fff" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

export function DatabaseCylinderIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <ellipse cx="12" cy="6" rx="7.5" ry="2.8" />
      <path d="M4.5 6v12c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8V6" />
      <path d="M4.5 12c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8" />
    </svg>
  );
}

export function MessageBusWaveIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 12c1.8-4 3.6-4 5.4 0s3.6 4 5.4 0 3.6-4 5.4 0" />
      <path d="M3 16c1.8-4 3.6-4 5.4 0s3.6 4 5.4 0 3.6-4 5.4 0" opacity="0.55" />
    </svg>
  );
}

export function KeyFlowsRouteIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="6" cy="18" r="2.2" />
      <circle cx="18" cy="6" r="2.2" />
      <path d="M6 15.8V10a3 3 0 0 1 3-3h6.8" />
    </svg>
  );
}

export function PuzzleIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M9.5 4.5a2 2 0 1 1 4 0h3.5a1.5 1.5 0 0 1 1.5 1.5v3.5a2 2 0 1 1 0 4V17a1.5 1.5 0 0 1-1.5 1.5h-4a2 2 0 1 0-4 0H6A1.5 1.5 0 0 1 4.5 17v-3.5a2 2 0 1 0 0-4V6A1.5 1.5 0 0 1 6 4.5h3.5z" />
    </svg>
  );
}

export function AgentPlatformStrip() {
  return (
    <div className="ad-platform-icons" aria-label="Windows, macOS, Linux, Docker">
      {/* Windows */}
      <svg className="ad-os-ico" viewBox="0 0 24 24" fill="#1884e6" aria-hidden="true">
        <path d="M2 4.6L10.8 3.4V11.4H2V4.6ZM11.9 3.2L22 1.8V11.4H11.9V3.2ZM2 12.6H10.8V20.6L2 19.4V12.6ZM11.9 12.6H22V22.2L11.9 20.8V12.6Z" />
      </svg>
      {/* macOS */}
      <svg className="ad-os-ico" viewBox="0 0 24 24" fill="#182230" aria-hidden="true">
        <path d="M16.7 12.6c0-2.1 1.7-3.1 1.8-3.2-1-1.4-2.5-1.6-3-1.7-1.3-.1-2.5.8-3.1.8-.6 0-1.6-.7-2.7-.7-1.4 0-2.7.8-3.4 2.1-1.5 2.5-.4 6.2 1 8.2.7 1 1.5 2.1 2.6 2 1 0 1.4-.7 2.7-.7 1.3 0 1.6.7 2.7.7 1.1 0 1.8-1 2.5-2 .8-1.1 1.1-2.2 1.1-2.3 0-.1-2.2-.9-2.2-3.2ZM14.6 6.2c.6-.7 1-1.7.9-2.7-.9 0-1.9.6-2.5 1.3-.5.6-1 1.6-.9 2.6 1 .1 1.9-.5 2.5-1.2Z" />
      </svg>
      {/* Linux Tux */}
      <svg className="ad-os-ico" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <ellipse cx="12" cy="14" rx="5.6" ry="6.6" fill="#182230" />
        <circle cx="12" cy="6.8" r="3.6" fill="#182230" />
        <ellipse cx="12" cy="14.5" rx="3.5" ry="4.5" fill="#ffffff" />
        <circle cx="10.7" cy="6.2" r="0.8" fill="#ffffff" />
        <circle cx="13.3" cy="6.2" r="0.8" fill="#ffffff" />
        <path d="M10.5 8.1l1.5 1.2 1.5-1.2z" fill="#f59e0b" />
        <ellipse cx="9" cy="20.4" rx="2.4" ry="1.2" fill="#f59e0b" />
        <ellipse cx="15" cy="20.4" rx="2.4" ry="1.2" fill="#f59e0b" />
      </svg>
      {/* Docker Whale */}
      <svg className="ad-os-ico" viewBox="0 0 24 24" fill="#099cec" aria-hidden="true">
        <rect x="6" y="8" width="2.4" height="2.2" rx="0.3" />
        <rect x="9" y="8" width="2.4" height="2.2" rx="0.3" />
        <rect x="12" y="8" width="2.4" height="2.2" rx="0.3" />
        <rect x="9" y="5.2" width="2.4" height="2.2" rx="0.3" />
        <rect x="12" y="5.2" width="2.4" height="2.2" rx="0.3" />
        <rect x="15" y="8" width="2.4" height="2.2" rx="0.3" />
        <path d="M2.5 11.5h15.2c1.1 0 2.3-.5 2.8-1.4.8.7 1.1 1.7.8 2.8-.4 1.3-1.4 2.1-2.6 2.5-1.4 2.8-4.5 4.4-8.5 4.4-4.7 0-7.7-2.4-7.7-6.4v-1.9z" />
      </svg>
    </div>
  );
}
