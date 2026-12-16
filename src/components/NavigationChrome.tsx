import { IMAGES } from '../data/sabahData';
import { useTravel } from '../context/TravelContext';
import { ResilientImage } from './ResilientImage';
import { TabId } from '../types';

const NAV_ITEMS: { id: TabId; label: string; icon: string }[] = [
  { id: 'home', label: '首頁', icon: 'home' },
  { id: 'overview', label: '沙巴總覽', icon: 'explore' },
  { id: 'checklist', label: '我的清單', icon: 'checklist' },
  { id: 'profile', label: '我的', icon: 'person' },
];

export function DesktopTopBar() {
  const {
    activeTab,
    setActiveTab,
    checklist,
    unreadNotificationsCount,
    setNotificationsOpen,
    openService,
  } = useTravel();

  return (
    <header className="hidden md:flex sticky top-0 z-30 bg-light-surface-container-lowest/95 dark:bg-dark-surface-container-low/95 backdrop-blur-md border-b border-light-outline-variant/60 dark:border-dark-outline-variant/60 px-6 py-3 items-center justify-between gap-8">
      {/* Zone 1: Brand wordmark */}
      <button
        type="button"
        onClick={() => setActiveTab('home')}
        className="flex items-center gap-2.5 whitespace-nowrap shrink-0 text-left"
      >
        <ResilientImage
          src={IMAGES.logo}
          alt="瘋夏猩球 Logo"
          className="w-8 h-8 rounded-full object-cover border border-light-outline-variant"
          fallbackIcon="travel_explore"
        />
        <span className="font-headline text-title-md text-light-on-surface dark:text-dark-on-surface whitespace-nowrap shrink-0">
          瘋夏猩球
        </span>
      </button>

      {/* Zone 2: 4 clean single-line navigation links */}
      <nav aria-label="桌面主導覽列" className="flex items-center gap-6">
        {NAV_ITEMS.map((item) => {
          const active = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveTab(item.id)}
              className={`inline-flex items-center gap-1.5 py-1.5 font-label text-label-lg whitespace-nowrap shrink-0 border-b-2 transition-colors ${
                active
                  ? 'border-light-primary text-light-primary dark:border-dark-primary dark:text-dark-primary'
                  : 'border-transparent text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary'
              }`}
            >
              <span>{item.label}</span>
              {item.id === 'checklist' && (
                <span className="font-mono text-mono-sm text-light-error dark:text-dark-error tabular-nums">
                  ({checklist.length})
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Zone 3: Primary action + notification */}
      <div className="flex items-center gap-3 shrink-0">
        <button
          type="button"
          onClick={() => setNotificationsOpen(true)}
          aria-label="通知中心"
          className="w-10 h-10 rounded-full bg-light-surface-container-low dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface flex items-center justify-center relative hover:bg-light-surface-container transition-colors"
        >
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            notifications
          </span>
          {unreadNotificationsCount > 0 && (
            <span className="w-2 h-2 rounded-full bg-accent-coral absolute top-2 right-2.5" />
          )}
        </button>
        <button
          type="button"
          onClick={() => openService('smart-guide')}
          className="px-4 py-2 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm hover:opacity-95 transition-opacity whitespace-nowrap shrink-0"
        >
          規劃攻略
        </button>
      </div>
    </header>
  );
}

export function MobileBottomTabBar() {
  const { activeTab, setActiveTab, checklist } = useTravel();

  return (
    <nav
      aria-label="主導覽列"
      className="md:hidden fixed bottom-0 left-0 right-0 z-30 bg-light-surface-container-lowest/95 dark:bg-dark-surface-container-low/95 backdrop-blur-md border-t border-light-outline-variant dark:border-dark-outline-variant px-gutter-md py-gutter-sm"
    >
      <ul className="grid grid-cols-4 items-center max-w-md mx-auto">
        {NAV_ITEMS.map((item) => {
          const active = activeTab === item.id;
          return (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => setActiveTab(item.id)}
                aria-current={active ? 'page' : undefined}
                className={`w-full flex flex-col items-center gap-0.5 py-0.5 min-h-[44px] justify-center relative transition-colors ${
                  active
                    ? 'text-light-primary dark:text-dark-primary'
                    : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary'
                }`}
              >
                <span
                  className={`material-symbols-outlined text-headline-md ${active ? 'filled' : ''}`}
                  aria-hidden="true"
                >
                  {item.icon}
                </span>
                {item.id === 'checklist' && (
                  <span className="absolute top-0.5 right-4 min-w-[16px] h-4 px-1 rounded-full bg-light-error text-light-on-error font-mono text-[11px] flex items-center justify-center tabular-nums">
                    {checklist.length}
                  </span>
                )}
                <span className="font-label text-label-sm whitespace-nowrap">{item.label}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
