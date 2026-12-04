const SIDEBAR_ITEMS = ['Overview', 'Nodes', 'Resources', 'Access', 'Topology', 'Audit'] as const;

type SidebarItem = (typeof SIDEBAR_ITEMS)[number];

interface MockSidebarProps {
  active: SidebarItem;
  secondaryActive?: SidebarItem;
}

function MockSidebar({ active, secondaryActive }: MockSidebarProps) {
  return (
    <div className="side">
      <b>
        matrika<span>●</span>
      </b>
      {SIDEBAR_ITEMS.map((item) => {
        const isPrimary = item === active;
        const isSecondary = item === secondaryActive;
        const className = isSecondary ? 'on mock-side-audit' : isPrimary ? 'on' : undefined;
        return (
          <div key={item} className={className}>
            {item}
          </div>
        );
      })}
    </div>
  );
}

export function PrototypeMockups() {
  return (
    <div className="grid-2">
      {/* Card 1: Overview & Nodes */}
      <div className="design-card">
        <div className="design-card-head">
          <h4>Overview &amp; Nodes</h4>
          <span className="tag mvp">P0 · هسته</span>
        </div>
        <div className="mock">
          <MockSidebar active="Overview" />
          <div className="screen">
            <div className="s-head">
              Workspace / Overview <span>● Online</span>
            </div>
            <div className="m-stats">
              <div>
                Online Nodes<strong>2</strong>
              </div>
              <div>
                Resources<strong>3</strong>
              </div>
              <div>
                Active Sessions<strong>1</strong>
              </div>
            </div>
            <div className="m-box">
              <b>Developer laptop</b> <span className="ok">● Online</span>
              <br />
              <span className="mock-muted">Revocable Agent Token · Verified</span>
            </div>
            <div className="m-box">✓ QA access granted · ⊘ Cross-tenant denied</div>
            <span className="m-btn">+ Publish resource</span>
          </div>
        </div>
        <p className="design-desc">
          <b>منطق UX:</b> نمای یکپارچه سلامت Nodeها، منابع و رخداد اخیر با اقدام اصلی انتشار
          سرویس؛ تفکیک راه‌اندازی Agent از انتشار منبع.
        </p>
      </div>

      {/* Card 2: Publish Resource */}
      <div className="design-card">
        <div className="design-card-head">
          <h4>Publish Resource</h4>
          <span className="tag mvp">P0 · هسته</span>
        </div>
        <div className="mock">
          <MockSidebar active="Resources" />
          <div className="screen">
            <div className="s-head">
              Workspace / Resources <span>● Ready</span>
            </div>
            <div className="m-box">
              <div className="m-field">
                <span>Resource name</span>
                <b>payment-api</b>
              </div>
              <div className="m-field">
                <span>Target Node</span>
                <b>Developer laptop</b>
              </div>
              <div className="m-field">
                <span>Local service</span>
                <b>localhost:8080</b>
              </div>
              <div className="m-field">
                <span>Access mode</span>
                <b className="ok">Restricted (Default)</b>
              </div>
            </div>
            <span className="m-btn">Publish resource</span>
          </div>
        </div>
        <p className="design-desc">
          <b>منطق UX:</b> تعریف نام منبع، دستگاه متصل و سرویس محلی با دسترسی پیش‌فرض محدود (
          <span className="ltr">Default-Deny</span>) پیش از تولید Endpoint.
        </p>
      </div>

      {/* Card 3: Access Control & Revoke */}
      <div className="design-card">
        <div className="design-card-head">
          <h4>Access Control &amp; Revoke</h4>
          <span className="tag mvp">P0 · هسته</span>
        </div>
        <div className="mock">
          <MockSidebar active="Access" />
          <div className="screen">
            <div className="s-head">
              Workspace / Access <span>Tenant A</span>
            </div>
            <div className="m-box">
              <b>payment-api</b> · <span className="mock-muted">Restricted Policy</span>
              <div className="m-field">
                <span>QA member (Tenant A)</span>
                <span className="ok">● Allowed</span>
              </div>
              <div className="m-field">
                <span>External user (Tenant B)</span>
                <span className="err">⊘ Denied</span>
              </div>
              <div className="m-field">
                <span>Audit logging</span>
                <span className="ok">Active</span>
              </div>
            </div>
            <span className="m-btn red">Revoke QA access</span>
          </div>
        </div>
        <p className="design-desc">
          <b>منطق UX:</b> مدیریت متمرکز مجوز هر منبع با قابلیت لغو فوری سمت سرور؛ ابطال در درخواست
          بعدی اثر می‌گذارد.
        </p>
      </div>

      {/* Card 4: Topology & Live Audit */}
      <div className="design-card">
        <div className="design-card-head">
          <h4>Topology &amp; Live Audit</h4>
          <span className="tag mvp">P0 · هسته</span>
        </div>
        <div className="mock">
          <MockSidebar active="Topology" secondaryActive="Audit" />
          <div className="screen">
            <div className="s-head">
              Observability <span>No secrets logged</span>
            </div>
            <div className="topo-mini">
              <div className="topo-gw">Gateway · Policy</div>
              <div className="topo-pair">
                <div>
                  <b>Node A</b>
                  <br />
                  <span className="ok">● Online</span> · payment-api
                </div>
                <div>
                  <b>QA Session</b>
                  <br />
                  <span className="ok">Authorized</span>
                </div>
              </div>
            </div>
            <div className="m-box mock-log">
              10:00 · QA request → <span className="ok">Allowed</span>
              <br />
              10:04 · Policy revoked → <b>Recorded</b>
              <br />
              10:05 · QA / Tenant B → <span className="err">Denied</span>
            </div>
          </div>
        </div>
        <p className="design-desc">
          <b>منطق UX:</b> نمایش نقشه ارتباط Gateway و Nodeها در کنار ردپای واقعی رخدادها با Tenant
          و Resource صحیح، بدون ثبت داده‌های محرمانه.
        </p>
      </div>
    </div>
  );
}
