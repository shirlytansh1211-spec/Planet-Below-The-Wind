/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { TravelProvider, useTravel } from './context/TravelContext';
import { DesktopTopBar, MobileBottomTabBar } from './components/NavigationChrome';
import { HomeScreen } from './components/HomeScreen';
import { OverviewScreen } from './components/OverviewScreen';
import { ChecklistScreen } from './components/ChecklistScreen';
import { ProfileScreen } from './components/ProfileScreen';
import { PlaceDetailModal } from './components/PlaceDetailModal';
import { ServiceSheetModal } from './components/ServiceSheetModal';
import {
  AddPlanModal,
  NotificationsModal,
  SupportModal,
  TravelToolsModal,
} from './components/ToolsAndModals';

function AppShell() {
  const { activeTab, toastMessage } = useTravel();

  return (
    <div className="min-h-screen bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface flex flex-col">
      <DesktopTopBar />

      <div className="w-full max-w-md md:max-w-5xl mx-auto flex-1 flex flex-col pb-24 md:pb-12 relative">
        {activeTab === 'home' && <HomeScreen />}
        {activeTab === 'overview' && <OverviewScreen />}
        {activeTab === 'checklist' && <ChecklistScreen />}
        {activeTab === 'profile' && <ProfileScreen />}
      </div>

      {/* Quiet Footer on Desktop */}
      <footer className="hidden md:flex max-w-5xl w-full mx-auto px-6 py-6 border-t border-light-outline-variant/50 dark:border-dark-outline-variant/50 items-center justify-between text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
        <span>瘋夏猩球 · Planet below the wind</span>
        <span>馬來西亞 · 沙巴亞庇 / 仙本那 / 神山旅遊攻略</span>
      </footer>

      {/* Toast Feedback */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 md:bottom-8 left-1/2 -translate-x-1/2 z-50 px-gutter-lg py-gutter-sm rounded-full bg-light-on-surface dark:bg-dark-on-surface text-light-surface dark:text-dark-surface font-label text-label-sm shadow-lg whitespace-nowrap"
        >
          {toastMessage}
        </div>
      )}

      <MobileBottomTabBar />

      {/* Interactive Modals & Drawers */}
      <PlaceDetailModal />
      <ServiceSheetModal />
      <NotificationsModal />
      <SupportModal />
      <AddPlanModal />
      <TravelToolsModal />
    </div>
  );
}

export default function App() {
  return (
    <TravelProvider>
      <AppShell />
    </TravelProvider>
  );
}
