export type TabId = 'home' | 'overview' | 'checklist' | 'profile';

export type PlaceCategory = 'attraction' | 'food' | 'culture' | 'nature' | 'guide';

export type RegionId = 'all' | 'kk' | 'semporna' | 'kinabalu' | 'klias';
export type BudgetTier = 'all' | 'low' | 'mid' | 'high';
export type DurationTier = 'all' | 'short' | 'half' | 'full';

export type ServiceId =
  | 'tickets'
  | 'routes'
  | 'culture'
  | 'events'
  | 'stays'
  | 'food'
  | 'smart-guide'
  | 'parking';

export type ToolId =
  | 'offline'
  | 'currency'
  | 'weather'
  | 'packing'
  | 'phrasebook'
  | 'calendar'
  | 'about'
  | 'settings';

export interface SabahPlace {
  id: string;
  title: string;
  overviewTitle?: string;
  subtitle: string;
  overviewSubtitle?: string;
  image: string;
  imageAlt: string;
  homeCategory?: 'attraction' | 'food' | 'culture';
  overviewCategory: 'nature' | 'food' | 'culture' | 'guide';
  badgeLabel: string;
  badgeTone: 'primary' | 'secondary' | 'tertiary';
  overviewBadgeLabel?: string;
  overviewBadgeTone?: 'primary' | 'secondary' | 'tertiary';
  rating: number;
  likesCount: string;
  region: Exclude<RegionId, 'all'>;
  budget: Exclude<BudgetTier, 'all'>;
  duration: Exclude<DurationTier, 'all'>;
  durationLabel: string;
  priceLabel: string;
  checklistCat: 'attraction' | 'food' | 'culture';
  checklistDayTag: string;
  checklistTitle: string;
  location: string;
  openHours: string;
  description: string;
  highlights: string[];
  tips: string;
}

export interface ChecklistItem {
  id: string;
  placeId?: string;
  title: string;
  category: 'attraction' | 'food' | 'culture';
  dayTag: string;
  image: string;
  done: boolean;
}

export interface ItineraryItem {
  id: string;
  day: number;
  type: 'hotel' | 'activity';
  time: string;
  title: string;
  note: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  body: string;
  time: string;
  category: 'booking' | 'weather' | 'guide';
  read: boolean;
}

export interface PackingItem {
  id: string;
  label: string;
  category: string;
  checked: boolean;
}

export interface SupportMessage {
  id: string;
  text: string;
  isUser: boolean;
  time: string;
}
