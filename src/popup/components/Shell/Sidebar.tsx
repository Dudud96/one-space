import React from 'react';
import {
  LayoutDashboard,
  ShieldCheck,
  BarChart2,
  Camera,
  Settings,
  Sun,
  Moon,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { useAppStore } from '../../../shared/store/appStore';
import type { ModuleId } from '../../../shared/types';
import './Sidebar.css';

const NAV_ITEMS: { id: ModuleId; label: string; Icon: React.FC<{ size?: number; strokeWidth?: number }> }[] = [
  { id: 'home',     label: 'Beranda',      Icon: LayoutDashboard },
  { id: 'authen',   label: 'Authen',       Icon: ShieldCheck },
  { id: 'kinerja',  label: 'Kinerja Flow', Icon: BarChart2 },
  { id: 'snap',     label: 'Snap Layar',   Icon: Camera },
];

const BOTTOM_ITEMS: { id: ModuleId; label: string; Icon: React.FC<{ size?: number; strokeWidth?: number }> }[] = [
  { id: 'settings', label: 'Pengaturan',   Icon: Settings },
];

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ collapsed, onToggle }) => {
  const { activeModule, setActiveModule, theme, toggleTheme } = useAppStore();

  return (
    <aside className={`sidebar ${collapsed ? 'sidebar--collapsed' : ''}`}>
      {/* Logo */}
      <div className="sidebar__brand">
        <div className="sidebar__logo">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="3" width="7" height="7" rx="1.5" />
            <rect x="14" y="3" width="7" height="7" rx="1.5" />
            <rect x="3" y="14" width="7" height="7" rx="1.5" />
            <rect x="14" y="14" width="7" height="7" rx="1.5" />
          </svg>
        </div>
        {!collapsed && <span className="sidebar__brand-text">ONE SPACE</span>}
      </div>

      {/* Collapse toggle */}
      <button className="sidebar__collapse-btn" onClick={onToggle} aria-label="Toggle sidebar">
        {collapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
      </button>

      {/* Main nav */}
      <nav className="sidebar__nav">
        <ul className="sidebar__list">
          {NAV_ITEMS.map(({ id, label, Icon }) => (
            <li key={id}>
              <button
                className={`sidebar__item ${activeModule === id ? 'sidebar__item--active' : ''}`}
                onClick={() => setActiveModule(id)}
                title={collapsed ? label : undefined}
              >
                <span className="sidebar__icon">
                  <Icon size={18} strokeWidth={1.8} />
                </span>
                {!collapsed && <span className="sidebar__label">{label}</span>}
                {activeModule === id && <span className="sidebar__active-bar" />}
              </button>
            </li>
          ))}
        </ul>
      </nav>

      {/* Bottom actions */}
      <div className="sidebar__bottom">
        <button
          className="sidebar__item sidebar__item--icon-only"
          onClick={toggleTheme}
          title={theme === 'dark' ? 'Mode Terang' : 'Mode Gelap'}
        >
          <span className="sidebar__icon">
            {theme === 'dark' ? <Sun size={18} strokeWidth={1.8} /> : <Moon size={18} strokeWidth={1.8} />}
          </span>
          {!collapsed && (
            <span className="sidebar__label sidebar__label--muted">
              {theme === 'dark' ? 'Mode Terang' : 'Mode Gelap'}
            </span>
          )}
        </button>

        {BOTTOM_ITEMS.map(({ id, label, Icon }) => (
          <button
            key={id}
            className={`sidebar__item ${activeModule === id ? 'sidebar__item--active' : ''}`}
            onClick={() => setActiveModule(id)}
            title={collapsed ? label : undefined}
          >
            <span className="sidebar__icon">
              <Icon size={18} strokeWidth={1.8} />
            </span>
            {!collapsed && <span className="sidebar__label">{label}</span>}
          </button>
        ))}
      </div>
    </aside>
  );
};
