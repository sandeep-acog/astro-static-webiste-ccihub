import { useState, type ReactNode } from "react";
import {
  CalendarClock,
  Megaphone,
  Menu,
  PanelLeftClose,
  PanelLeftOpen,
  UserRound,
  Vote,
  X,
} from "lucide-react";
import { Toaster } from "react-hot-toast";

// Sections
type DashboardSection = "employees" | "announcements" | "events" | "polls";

type DashboardFrameProps = {
  title: string;
  section: DashboardSection;
  children: ReactNode;
};

// Dashboard navitems with icons and labels
const navItems: {
  key: DashboardSection;
  label: string;
  href: string;
  icon: typeof UserRound;
}[] = [
  { key: "employees", label: "Employees", href: "/dashboard", icon: UserRound },
  {
    key: "announcements",
    label: "Announcements",
    href: "/dashboard/announcements",
    icon: Megaphone,
  },
  {
    key: "events",
    label: "Upcoming Events",
    href: "/dashboard/events",
    icon: CalendarClock,
  },
  {
    key: "polls",
    label: "Poll of the Day",
    href: "/dashboard/polls",
    icon: Vote,
  },
];

const DashboardFrame = ({ title, section, children }: DashboardFrameProps) => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  return (
    <div className={`dashboard-frame ${isCollapsed ? "is-collapsed" : ""}`}>
      {/* Toast */}
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 2200,
          style: {
            background: "var(--color-bg-modal)",
            color: "var(--color-text-heading)",
            border: "var(--border-subtle)",
          },
        }}
      />

      {/* Dashboard sidebar */}
      <aside className={`dashboard-sidebar ${isMobileOpen ? "is-open" : ""}`}>
        <div className="sidebar-top">
          <a className="sidebar-brand" href="/dashboard">
            <span className="brand-dot" aria-hidden="true" />
            {!isCollapsed && <span>Dashboard</span>}
          </a>

          <button
            type="button"
            className="icon-btn desktop-only"
            onClick={() => setIsCollapsed((prev) => !prev)}
            aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            {isCollapsed ? (
              <PanelLeftOpen size={18} />
            ) : (
              <PanelLeftClose size={18} />
            )}
          </button>

          <button
            type="button"
            className="icon-btn mobile-only"
            onClick={() => setIsMobileOpen(false)}
            aria-label="Close menu"
          >
            <X size={18} />
          </button>
        </div>

        {/* Navlinks */}
        <nav className="sidebar-nav" aria-label="Dashboard Navigation">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = section === item.key;

            return (
              <a
                key={item.key}
                href={item.href}
                className={`sidebar-link ${isActive ? "is-active" : ""}`}
                onClick={() => setIsMobileOpen(false)}
                aria-current={isActive ? "page" : undefined}
              >
                <Icon size={18} className="sidebar-link-icon" />
                {!isCollapsed && <span>{item.label}</span>}
              </a>
            );
          })}
        </nav>
      </aside>

      {isMobileOpen && (
        <button className="overlay" onClick={() => setIsMobileOpen(false)} />
      )}

      {/* Dashboard section */}
      <div className="dashboard-content">
        {/* Header  */}
        <header className="dashboard-header">
          <div>
            <p className="kicker">Admin Panel</p>
            {/* Title */}
            <h1>{title}</h1>
          </div>
          <button
            type="button"
            className="icon-btn mobile-only"
            onClick={() => setIsMobileOpen(true)}
            aria-label="Open menu"
          >
            <Menu size={18} />
          </button>
        </header>

        {/* Main content */}

        <main className="dashboard-main">{children}</main>
      </div>

      <style>{`
        .dashboard-frame {
          display: grid;
          grid-template-columns: 260px 1fr;
          min-height: calc(100vh - 140px);
          background: var(--color-bg-page);
          border: var(--border-subtle);
          border-radius: var(--radius-lg);
          overflow: hidden;
          margin: var(--space-5) auto;
          max-width: 1380px;
        }

        .dashboard-frame.is-collapsed {
          grid-template-columns: 88px 1fr;
        }

        .dashboard-sidebar {
          background: var(--color-bg-card);
          border-right: var(--border-subtle);
          display: flex;
          flex-direction: column;
          gap: var(--space-4);
          padding: var(--space-4);
        }

        .sidebar-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: var(--space-2);
        }

        .sidebar-brand {
          text-decoration: none;
          color: var(--color-text-heading);
          font-family: var(--font-heading);
          font-weight: 700;
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
        }

        .brand-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: var(--color-primary-orange);
        }

        .sidebar-nav {
          display: flex;
          flex-direction: column;
          gap: var(--space-2);
        }

        .sidebar-link {
          text-decoration: none;
          color: var(--color-text-body);
          font-weight: 600;
          border-radius: var(--radius-md);
          padding: 0.65rem 0.75rem;
          display: flex;
          align-items: center;
          gap: 0.6rem;
          transition: background var(--duration-fast) var(--ease-standard),
            color var(--duration-fast) var(--ease-standard);
        }

        .sidebar-link:hover {
          background: var(--color-bg-hover);
          color: var(--color-text-heading);
        }

        .sidebar-link.is-active {
          background: var(--color-primary-orange);
          color: #fff;
        }

        .dashboard-content {
          display: flex;
          flex-direction: column;
          min-width: 0;
        }

        .dashboard-header {
          padding: var(--space-5);
          border-bottom: var(--border-subtle);
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: var(--space-4);
        }

        .dashboard-header h1 {
          font-size: 1.45rem;
          margin: 0;
        }

        .kicker {
          margin: 0;
          color: var(--color-text-muted);
          text-transform: uppercase;
          letter-spacing: 0.08em;
          font-weight: 700;
          font-size: 0.72rem;
        }

        .dashboard-main {
          padding: var(--space-5);
        }

        .icon-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 34px;
          height: 34px;
          border-radius: var(--radius-md);
          border: var(--border-subtle);
          background: var(--color-bg-modal);
          color: var(--color-text-heading);
          cursor: pointer;
        }

        .desktop-only {
          display: inline-flex;
        }

        .mobile-only {
          display: none;
        }

        .overlay {
          display: none;
        }

        @media (max-width: 960px) {
          .dashboard-frame,
          .dashboard-frame.is-collapsed {
            grid-template-columns: 1fr;
            margin: 0;
            border-radius: 0;
            border-left: none;
            border-right: none;
          }

          .dashboard-sidebar {
            position: fixed;
            top: 0;
            left: 0;
            bottom: 0;
            width: 280px;
            z-index: 1200;
            transform: translateX(-100%);
            transition: transform var(--duration-base) var(--ease-standard);
            box-shadow: var(--shadow-card);
          }

          .dashboard-sidebar.is-open {
            transform: translateX(0);
          }

          .overlay {
            display: block;
            position: fixed;
            inset: 0;
            border: none;
            background: rgba(45, 27, 14, 0.35);
            z-index: 1100;
          }

          .desktop-only {
            display: none;
          }

          .mobile-only {
            display: inline-flex;
          }

          .dashboard-main,
          .dashboard-header {
            padding: var(--space-4);
          }
        }
      `}</style>
    </div>
  );
};

export default DashboardFrame;
