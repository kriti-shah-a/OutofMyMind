import { useState } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard,
  BookOpen,
  FolderOpen,
  Leaf,
  Mail,
  Settings,
  Menu,
  X,
  PlusCircle,
  Flame,
} from 'lucide-react';
import { useStorage } from '../hooks/useStorage';
import { ToastContainer } from './Toast';
import styles from './AppShell.module.css';

const NAV = [
  { path: '/app/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/app/journal', label: 'Journal', icon: BookOpen },
  { path: '/app/chapters', label: 'Chapters', icon: FolderOpen },
  { path: '/app/activities', label: 'Activities', icon: Leaf },
  { path: '/app/future-me', label: 'Future Me', icon: Mail },
  { path: '/app/settings', label: 'Settings', icon: Settings },
];

const BOTTOM_NAV = [
  { path: '/app/dashboard', label: 'Home', icon: LayoutDashboard },
  { path: '/app/journal', label: 'Journal', icon: BookOpen },
  { path: '/app/activities', label: 'Activities', icon: Leaf },
  { path: '/app/future-me', label: 'Future', icon: Mail },
];

export function AppShell({ toastContext }) {
  const [chapters] = useStorage('chapters', []);
  const [activeChapterId] = useStorage('activeChapterId', '');
  const [streak] = useStorage('streak', { current: 0, best: 0, lastEntryISO: '' });
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  const activeChapter = chapters.find((c) => c.id === activeChapterId);

  return (
    <div className={styles.wrapper}>
      <aside className={`${styles.sidebar} ${sidebarOpen ? styles.sidebarOpen : ''}`}>
        <div className={styles.sidebarInner}>
          <Link to="/app/dashboard" className={styles.logo}>
            <span className={styles.logoText}>Out of my Mind</span>
          </Link>
          <nav className={styles.nav}>
            {NAV.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path || location.pathname.startsWith(item.path + '/');
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`${styles.navItem} ${isActive ? styles.navItemActive : ''}`}
                  onClick={() => setSidebarOpen(false)}
                >
                  <Icon size={18} />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>
      </aside>

      <button
        type="button"
        className={styles.menuBtn}
        onClick={() => setSidebarOpen((o) => !o)}
        aria-label="Toggle menu"
      >
        {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {sidebarOpen && (
        <div
          className={styles.overlay}
          onClick={() => setSidebarOpen(false)}
          aria-hidden
        />
      )}

      {/* Mobile bottom nav - 5 icon-only buttons */}
      <nav className={styles.bottomNav} aria-label="Main navigation">
        {BOTTOM_NAV.slice(0, 2).map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path || location.pathname.startsWith(item.path + '/');
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`${styles.bottomNavItem} ${isActive ? styles.bottomNavItemActive : ''}`}
              onClick={() => setSidebarOpen(false)}
              aria-label={item.label}
            >
              <Icon size={24} strokeWidth={2.5} />
            </Link>
          );
        })}
        <Link
          to="/app/journal/new"
          className={styles.bottomNavNew}
          aria-label="New entry"
        >
          <PlusCircle size={28} strokeWidth={2.5} />
        </Link>
        {BOTTOM_NAV.slice(2).map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path || location.pathname.startsWith(item.path + '/');
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`${styles.bottomNavItem} ${isActive ? styles.bottomNavItemActive : ''}`}
              onClick={() => setSidebarOpen(false)}
              aria-label={item.label}
            >
              <Icon size={24} strokeWidth={2.5} />
            </Link>
          );
        })}
      </nav>

      <main className={styles.main}>
        <header className={styles.header}>
          <div className={styles.headerLeft}>
            {activeChapter && (
              <span
                className={styles.chapterChip}
                style={{ backgroundColor: activeChapter.color || '#F897A8' }}
              >
                {activeChapter.name}
              </span>
            )}
            <span className={styles.streak}>
              <Flame size={18} className={styles.streakIcon} />
              {streak?.current ?? 0}
            </span>
          </div>
          <Link to="/app/journal/new" className={styles.newEntryBtn}>
            <PlusCircle size={18} />
            New Entry
          </Link>
        </header>

        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className={styles.content}
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>

      {toastContext && (
        <ToastContainer toasts={toastContext.toasts} />
      )}
    </div>
  );
}
