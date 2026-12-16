import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import {
  ChecklistItem,
  ItineraryItem,
  NotificationItem,
  PackingItem,
  SabahPlace,
  ServiceId,
  TabId,
  ToolId,
} from '../types';
import {
  INITIAL_CHECKLIST,
  INITIAL_ITINERARY,
  INITIAL_NOTIFICATIONS,
  INITIAL_PACKING_LIST,
  SABAH_PLACES,
} from '../data/sabahData';

const STORAGE_KEY = 'sabah_planet_app_state_v1';

interface PersistedState {
  savedPlaceIds: string[];
  checklist: ChecklistItem[];
  itinerary: ItineraryItem[];
  notifications: NotificationItem[];
  packingList: PackingItem[];
  viewedHistoryIds: string[];
  offlineSavedIds: string[];
  isDarkMode: boolean;
}

const DEFAULT_PERSISTED: PersistedState = {
  savedPlaceIds: ['laksa', 'klias'],
  checklist: INITIAL_CHECKLIST,
  itinerary: INITIAL_ITINERARY,
  notifications: INITIAL_NOTIFICATIONS,
  packingList: INITIAL_PACKING_LIST,
  viewedHistoryIds: ['semporna', 'laksa', 'kinabalu', 'marimari', 'klias', 'seafood', 'tanjungaru'],
  offlineSavedIds: ['semporna', 'laksa'],
  isDarkMode: false,
};

function loadInitialState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PERSISTED;
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    return {
      savedPlaceIds: Array.isArray(parsed.savedPlaceIds) ? parsed.savedPlaceIds : DEFAULT_PERSISTED.savedPlaceIds,
      checklist: Array.isArray(parsed.checklist) ? parsed.checklist : DEFAULT_PERSISTED.checklist,
      itinerary: Array.isArray(parsed.itinerary) ? parsed.itinerary : DEFAULT_PERSISTED.itinerary,
      notifications: Array.isArray(parsed.notifications) ? parsed.notifications : DEFAULT_PERSISTED.notifications,
      packingList: Array.isArray(parsed.packingList) ? parsed.packingList : DEFAULT_PERSISTED.packingList,
      viewedHistoryIds: Array.isArray(parsed.viewedHistoryIds) ? parsed.viewedHistoryIds : DEFAULT_PERSISTED.viewedHistoryIds,
      offlineSavedIds: Array.isArray(parsed.offlineSavedIds) ? parsed.offlineSavedIds : DEFAULT_PERSISTED.offlineSavedIds,
      isDarkMode: Boolean(parsed.isDarkMode),
    };
  } catch {
    return DEFAULT_PERSISTED;
  }
}

interface TravelContextValue {
  activeTab: TabId;
  setActiveTab: (tab: TabId) => void;
  savedPlaceIds: string[];
  toggleSavePlace: (place: SabahPlace) => void;
  checklist: ChecklistItem[];
  toggleChecklistDone: (id: string) => void;
  addChecklistItem: (item: Omit<ChecklistItem, 'id'>) => void;
  removeChecklistItem: (id: string) => void;
  addBundleToChecklist: () => void;
  itinerary: ItineraryItem[];
  addItineraryItem: (item: Omit<ItineraryItem, 'id'>) => void;
  removeItineraryItem: (id: string) => void;
  notifications: NotificationItem[];
  unreadNotificationsCount: number;
  markAllNotificationsRead: () => void;
  markNotificationRead: (id: string) => void;
  packingList: PackingItem[];
  togglePackingItem: (id: string) => void;
  addPackingItem: (label: string, category: string) => void;
  viewedHistoryIds: string[];
  offlineSavedIds: string[];
  toggleOfflineGuide: (placeId: string) => void;
  isDarkMode: boolean;
  toggleDarkMode: () => void;
  toastMessage: string | null;
  showToast: (msg: string) => void;
  selectedPlace: SabahPlace | null;
  openPlaceDetail: (place: SabahPlace) => void;
  closePlaceDetail: () => void;
  activeService: ServiceId | null;
  openService: (serviceId: ServiceId) => void;
  closeService: () => void;
  activeTool: ToolId | null;
  openTool: (toolId: ToolId) => void;
  closeTool: () => void;
  isNotificationsOpen: boolean;
  setNotificationsOpen: (open: boolean) => void;
  isSupportOpen: boolean;
  setSupportOpen: (open: boolean) => void;
  isAddPlanOpen: boolean;
  setAddPlanOpen: (open: boolean) => void;
  selectedPlanDay: number;
  setSelectedPlanDay: (day: number) => void;
}

const TravelContext = createContext<TravelContextValue | null>(null);

export function TravelProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<PersistedState>(loadInitialState);
  const [activeTab, setActiveTab] = useState<TabId>('home');
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [selectedPlace, setSelectedPlace] = useState<SabahPlace | null>(null);
  const [activeService, setActiveService] = useState<ServiceId | null>(null);
  const [activeTool, setActiveTool] = useState<ToolId | null>(null);
  const [isNotificationsOpen, setNotificationsOpen] = useState(false);
  const [isSupportOpen, setSupportOpen] = useState(false);
  const [isAddPlanOpen, setAddPlanOpen] = useState(false);
  const [selectedPlanDay, setSelectedPlanDay] = useState(15);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage quota errors
    }
  }, [state]);

  useEffect(() => {
    const root = document.documentElement;
    if (state.isDarkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [state.isDarkMode]);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2100);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const toggleSavePlace = useCallback((place: SabahPlace) => {
    setState((prev) => {
      const isSaved = prev.savedPlaceIds.includes(place.id);
      const nextSaved = isSaved
        ? prev.savedPlaceIds.filter((id) => id !== place.id)
        : [...prev.savedPlaceIds, place.id];

      let nextChecklist = prev.checklist;
      if (!isSaved) {
        const existsInChecklist = prev.checklist.some((c) => c.placeId === place.id);
        if (!existsInChecklist) {
          nextChecklist = [
            ...prev.checklist,
            {
              id: `cl-${place.id}`,
              placeId: place.id,
              title: place.checklistTitle,
              category: place.checklistCat,
              dayTag: place.checklistDayTag,
              image: place.image,
              done: false,
            },
          ];
        }
        setToastMessage(`已加入我的清單：${place.title}`);
      } else {
        setToastMessage(`已從收藏移除：${place.title}`);
      }

      return {
        ...prev,
        savedPlaceIds: nextSaved,
        checklist: nextChecklist,
      };
    });
  }, []);

  const toggleChecklistDone = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      checklist: prev.checklist.map((item) =>
        item.id === id ? { ...item, done: !item.done } : item
      ),
    }));
  }, []);

  const addChecklistItem = useCallback((item: Omit<ChecklistItem, 'id'>) => {
    setState((prev) => ({
      ...prev,
      checklist: [
        ...prev.checklist,
        { ...item, id: `cl-custom-${Date.now()}` },
      ],
    }));
    setToastMessage(`已新增至清單：${item.title}`);
  }, []);

  const removeChecklistItem = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      checklist: prev.checklist.filter((item) => item.id !== id),
    }));
    setToastMessage('已從清單移除項目');
  }, []);

  const addBundleToChecklist = useCallback(() => {
    setState((prev) => {
      const existingIds = new Set(prev.checklist.map((c) => c.placeId));
      const additions: ChecklistItem[] = SABAH_PLACES.filter((p) => !existingIds.has(p.id)).map((p) => ({
        id: `cl-${p.id}`,
        placeId: p.id,
        title: p.checklistTitle,
        category: p.checklistCat,
        dayTag: p.checklistDayTag,
        image: p.image,
        done: false,
      }));
      return {
        ...prev,
        checklist: [...prev.checklist, ...additions],
        savedPlaceIds: Array.from(new Set([...prev.savedPlaceIds, ...SABAH_PLACES.map((p) => p.id)])),
      };
    });
    setActiveTab('checklist');
    setToastMessage('已匯入 5天4夜必吃必玩懶人包到清單');
  }, []);

  const addItineraryItem = useCallback((item: Omit<ItineraryItem, 'id'>) => {
    setState((prev) => ({
      ...prev,
      itinerary: [
        ...prev.itinerary,
        { ...item, id: `it-${Date.now()}` },
      ],
    }));
    setToastMessage(`已新增至 12月${item.day}日 行程`);
  }, []);

  const removeItineraryItem = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      itinerary: prev.itinerary.filter((it) => it.id !== id),
    }));
    setToastMessage('已移除行程項目');
  }, []);

  const markAllNotificationsRead = useCallback(() => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => ({ ...n, read: true })),
    }));
  }, []);

  const markNotificationRead = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => (n.id === id ? { ...n, read: true } : n)),
    }));
  }, []);

  const togglePackingItem = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      packingList: prev.packingList.map((pk) => (pk.id === id ? { ...pk, checked: !pk.checked } : pk)),
    }));
  }, []);

  const addPackingItem = useCallback((label: string, category: string) => {
    const trimmed = label.trim();
    if (!trimmed) return;
    setState((prev) => ({
      ...prev,
      packingList: [
        ...prev.packingList,
        { id: `pk-${Date.now()}`, label: trimmed, category, checked: false },
      ],
    }));
    setToastMessage(`已新增行前物品：${trimmed}`);
  }, []);

  const toggleOfflineGuide = useCallback((placeId: string) => {
    setState((prev) => {
      const exists = prev.offlineSavedIds.includes(placeId);
      const next = exists
        ? prev.offlineSavedIds.filter((id) => id !== placeId)
        : [...prev.offlineSavedIds, placeId];
      setToastMessage(exists ? '已移除離線攻略快取' : '已下載至離線攻略（無網路亦可瀏覽）');
      return { ...prev, offlineSavedIds: next };
    });
  }, []);

  const toggleDarkMode = useCallback(() => {
    setState((prev) => ({ ...prev, isDarkMode: !prev.isDarkMode }));
  }, []);

  const openPlaceDetail = useCallback((place: SabahPlace) => {
    setSelectedPlace(place);
    setState((prev) => ({
      ...prev,
      viewedHistoryIds: prev.viewedHistoryIds.includes(place.id)
        ? prev.viewedHistoryIds
        : [...prev.viewedHistoryIds, place.id],
    }));
  }, []);

  const closePlaceDetail = useCallback(() => setSelectedPlace(null), []);
  const openService = useCallback((serviceId: ServiceId) => setActiveService(serviceId), []);
  const closeService = useCallback(() => setActiveService(null), []);
  const openTool = useCallback((toolId: ToolId) => setActiveTool(toolId), []);
  const closeTool = useCallback(() => setActiveTool(null), []);

  const unreadNotificationsCount = state.notifications.filter((n) => !n.read).length;

  return (
    <TravelContext.Provider
      value={{
        activeTab,
        setActiveTab,
        savedPlaceIds: state.savedPlaceIds,
        toggleSavePlace,
        checklist: state.checklist,
        toggleChecklistDone,
        addChecklistItem,
        removeChecklistItem,
        addBundleToChecklist,
        itinerary: state.itinerary,
        addItineraryItem,
        removeItineraryItem,
        notifications: state.notifications,
        unreadNotificationsCount,
        markAllNotificationsRead,
        markNotificationRead,
        packingList: state.packingList,
        togglePackingItem,
        addPackingItem,
        viewedHistoryIds: state.viewedHistoryIds,
        offlineSavedIds: state.offlineSavedIds,
        toggleOfflineGuide,
        isDarkMode: state.isDarkMode,
        toggleDarkMode,
        toastMessage,
        showToast,
        selectedPlace,
        openPlaceDetail,
        closePlaceDetail,
        activeService,
        openService,
        closeService,
        activeTool,
        openTool,
        closeTool,
        isNotificationsOpen,
        setNotificationsOpen,
        isSupportOpen,
        setSupportOpen,
        isAddPlanOpen,
        setAddPlanOpen,
        selectedPlanDay,
        setSelectedPlanDay,
      }}
    >
      {children}
    </TravelContext.Provider>
  );
}

export function useTravel() {
  const ctx = useContext(TravelContext);
  if (!ctx) throw new Error('useTravel must be used inside TravelProvider');
  return ctx;
}
