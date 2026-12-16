import { useMemo, useState } from 'react';
import { IMAGES, SABAH_PLACES } from '../data/sabahData';
import { useTravel } from '../context/TravelContext';
import { ResilientImage } from './ResilientImage';
import { BudgetTier, DurationTier, RegionId, SabahPlace } from '../types';

type OverviewCat = 'all' | 'nature' | 'food' | 'culture' | 'guide';

const OVERVIEW_BADGE_CLASSES: Record<SabahPlace['badgeTone'], string> = {
  primary: 'bg-light-primary text-light-on-primary',
  secondary: 'bg-light-secondary text-light-on-secondary',
  tertiary: 'bg-light-tertiary text-light-on-tertiary',
};

export function OverviewScreen() {
  const {
    savedPlaceIds,
    toggleSavePlace,
    openPlaceDetail,
    openTool,
    unreadNotificationsCount,
    setNotificationsOpen,
  } = useTravel();

  const [cat, setCat] = useState<OverviewCat>('all');
  const [region, setRegion] = useState<RegionId>('all');
  const [budget, setBudget] = useState<BudgetTier>('all');
  const [duration, setDuration] = useState<DurationTier>('all');
  const [filterOpen, setFilterOpen] = useState(false);

  const overviewPlaces = useMemo(() => {
    const base = SABAH_PLACES.filter((p) => p.id !== 'tanjungaru');
    return base.filter((p) => {
      const matchCat = cat === 'all' || p.overviewCategory === cat;
      const matchRegion = region === 'all' || p.region === region;
      const matchBudget = budget === 'all' || p.budget === budget;
      const matchDuration = duration === 'all' || p.duration === duration;
      return matchCat && matchRegion && matchBudget && matchDuration;
    });
  }, [cat, region, budget, duration]);

  const activeFilterCount = [region !== 'all', budget !== 'all', duration !== 'all'].filter(Boolean).length;

  const resetFilters = () => {
    setRegion('all');
    setBudget('all');
    setDuration('all');
  };

  return (
    <div className="flex flex-col flex-1">
      {/* Top App Header (Mobile) */}
      <header className="sticky top-0 z-20 bg-light-surface/95 dark:bg-dark-surface/95 backdrop-blur-md px-page-margin pt-gutter-md pb-gutter-sm flex items-center justify-between border-b border-light-outline-variant/50 dark:border-dark-outline-variant/50 md:hidden">
        <div className="flex items-center gap-gutter-sm">
          <ResilientImage
            src={IMAGES.logo}
            alt="瘋夏猩球 Logo"
            className="w-9 h-9 rounded-full object-cover bg-light-surface-container-lowest border border-light-outline-variant shadow-sm"
            fallbackIcon="explore"
          />
          <div className="flex flex-col">
            <div className="flex items-center gap-gutter-xs">
              <span className="font-headline text-title-md text-light-on-surface dark:text-dark-on-surface">
                沙巴總覽
              </span>
              <span className="px-gutter-xs py-0.5 rounded-full bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container font-label text-label-sm">
                風下之鄉
              </span>
            </div>
            <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              美食 · 景點 · 文化 · 攻略
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setNotificationsOpen(true)}
          aria-label="通知中心"
          className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-light-surface-container-lowest dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant dark:border-dark-outline-variant hover:bg-light-surface-container transition-colors relative"
        >
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            notifications
          </span>
          {unreadNotificationsCount > 0 && (
            <span className="w-2 h-2 rounded-full bg-light-error absolute top-2.5 right-2.5" />
          )}
        </button>
      </header>

      {/* Main Content */}
      <main className="flex-1 px-page-margin md:px-6 pt-gutter-md md:pt-6 flex flex-col gap-gutter-lg md:gap-6">
        {/* Category Tabs */}
        <nav
          aria-label="沙巴總覽分類"
          className="flex items-center gap-gutter-lg border-b border-light-outline-variant/60 dark:border-dark-outline-variant/60 pb-gutter-xs overflow-x-auto no-scrollbar"
        >
          {(
            [
              { id: 'all', label: '全部推薦' },
              { id: 'nature', label: '自然風光' },
              { id: 'food', label: '特色美食' },
              { id: 'culture', label: '人文風情' },
              { id: 'guide', label: '旅遊攻略' },
            ] as const
          ).map((tab) => {
            const active = cat === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setCat(tab.id)}
                className={`shrink-0 pb-gutter-xs min-h-[36px] border-b-2 font-label text-label-lg whitespace-nowrap transition-colors ${
                  active
                    ? 'border-light-primary dark:border-dark-primary text-light-primary dark:text-dark-primary'
                    : 'border-transparent text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </nav>

        {/* Regional Quick Jump Pills + Filter Button */}
        <section aria-label="地區與條件篩選" className="flex flex-col gap-gutter-sm">
          <div className="flex items-center justify-between gap-gutter-sm">
            <div className="flex items-center gap-gutter-sm overflow-x-auto pb-gutter-xs flex-1 no-scrollbar">
              {(
                [
                  { id: 'all', label: '全沙巴', icon: 'location_on' },
                  { id: 'kk', label: '亞庇' },
                  { id: 'semporna', label: '仙本那' },
                  { id: 'kinabalu', label: '神山' },
                ] as const
              ).map((pill) => {
                const active = region === pill.id;
                return (
                  <button
                    key={pill.id}
                    type="button"
                    onClick={() => setRegion(pill.id)}
                    className={`inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs min-h-[36px] rounded-full font-label text-label-sm shrink-0 whitespace-nowrap transition-colors ${
                      active
                        ? 'bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary'
                        : 'bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface'
                    }`}
                  >
                    {'icon' in pill && (
                      <span className="material-symbols-outlined text-body-sm" aria-hidden="true">
                        {pill.icon}
                      </span>
                    )}
                    {pill.label}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              aria-expanded={filterOpen}
              onClick={() => setFilterOpen((o) => !o)}
              className={`shrink-0 inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs min-h-[36px] rounded-full bg-light-surface-container-lowest dark:bg-dark-surface-container border text-light-on-surface dark:text-dark-on-surface transition-colors whitespace-nowrap ${
                filterOpen || activeFilterCount > 0
                  ? 'border-light-primary dark:border-dark-primary'
                  : 'border-light-outline-variant dark:border-dark-outline-variant hover:border-light-primary'
              }`}
            >
              <span className="material-symbols-outlined text-body-md text-light-primary dark:text-dark-primary" aria-hidden="true">
                tune
              </span>
              <span className="font-label text-label-sm">篩選</span>
              {activeFilterCount > 0 && (
                <span className="min-w-[16px] h-4 px-1 rounded-full bg-light-primary text-light-on-primary font-mono text-label-sm inline-flex items-center justify-center tabular-nums">
                  {activeFilterCount}
                </span>
              )}
            </button>
          </div>

          {/* Expandable Filter Panel */}
          {filterOpen && (
            <div className="bg-light-surface-container-lowest dark:bg-dark-surface-container-low rounded-md p-gutter-lg border border-light-outline-variant dark:border-dark-outline-variant shadow-sm flex flex-col gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  選擇地區
                </span>
                <div className="flex flex-wrap gap-gutter-xs">
                  {(
                    [
                      { id: 'all', label: '全部地區' },
                      { id: 'kk', label: '亞庇市區' },
                      { id: 'semporna', label: '仙本那' },
                      { id: 'kinabalu', label: '神山昆達山' },
                      { id: 'klias', label: '克里亞斯' },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setRegion(opt.id)}
                      className={`px-gutter-md py-gutter-xs rounded-full font-label text-label-sm whitespace-nowrap ${
                        region === opt.id
                          ? 'bg-light-primary text-light-on-primary'
                          : 'bg-light-surface-container dark:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  人均預算
                </span>
                <div className="flex flex-wrap gap-gutter-xs">
                  {(
                    [
                      { id: 'all', label: '不限預算' },
                      { id: 'low', label: 'RM 30以內' },
                      { id: 'mid', label: 'RM 30 - 100' },
                      { id: 'high', label: 'RM 100以上' },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setBudget(opt.id)}
                      className={`px-gutter-md py-gutter-xs rounded-full font-label text-label-sm whitespace-nowrap ${
                        budget === opt.id
                          ? 'bg-light-primary text-light-on-primary'
                          : 'bg-light-surface-container dark:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  遊玩時間
                </span>
                <div className="flex flex-wrap gap-gutter-xs">
                  {(
                    [
                      { id: 'all', label: '不限時長' },
                      { id: 'short', label: '1-2小時' },
                      { id: 'half', label: '半日遊' },
                      { id: 'full', label: '一日遊' },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setDuration(opt.id)}
                      className={`px-gutter-md py-gutter-xs rounded-full font-label text-label-sm whitespace-nowrap ${
                        duration === opt.id
                          ? 'bg-light-primary text-light-on-primary'
                          : 'bg-light-surface-container dark:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between pt-gutter-sm border-t border-light-outline-variant/60 dark:border-dark-outline-variant/60">
                <button
                  type="button"
                  onClick={resetFilters}
                  className="px-gutter-md py-gutter-xs min-h-[36px] rounded-full bg-light-surface-container dark:bg-dark-surface-container-high text-light-on-surface-variant dark:text-dark-on-surface-variant font-label text-label-sm"
                >
                  重設條件
                </button>
                <button
                  type="button"
                  onClick={() => setFilterOpen(false)}
                  className="px-gutter-lg py-gutter-xs min-h-[36px] rounded-full bg-light-secondary text-light-on-secondary font-label text-label-sm"
                >
                  套用篩選
                </button>
              </div>
            </div>
          )}
        </section>

        {/* 2-Column / 3-Column Discovery Grid */}
        {overviewPlaces.length === 0 ? (
          <div className="bg-light-surface-container-lowest dark:bg-dark-surface-container-low rounded-md p-gutter-xl border border-light-outline-variant dark:border-dark-outline-variant text-center flex flex-col items-center gap-gutter-sm">
            <span className="material-symbols-outlined text-3xl text-light-outline" aria-hidden="true">
              filter_alt_off
            </span>
            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              沒有符合目前篩選條件的沙巴景點或美食
            </p>
            <button
              type="button"
              onClick={() => {
                setCat('all');
                resetFilters();
              }}
              className="px-gutter-md py-gutter-xs rounded-full bg-light-primary text-light-on-primary font-label text-label-sm"
            >
              重設所有篩選
            </button>
          </div>
        ) : (
          <section aria-label="探索沙巴精選" className="grid grid-cols-2 md:grid-cols-3 gap-gutter-md items-stretch">
            {overviewPlaces.map((place) => {
              const isSaved = savedPlaceIds.includes(place.id);
              const badgeTone = place.overviewBadgeTone ?? place.badgeTone;
              const badgeText = place.overviewBadgeLabel ?? place.badgeLabel;
              return (
                <article
                  key={place.id}
                  onClick={() => openPlaceDetail(place)}
                  className="relative cursor-pointer h-full bg-light-surface-container-lowest dark:bg-dark-surface-container-low rounded-md overflow-hidden shadow-sm border border-light-outline-variant dark:border-dark-outline-variant flex flex-col hover:border-light-primary dark:hover:border-dark-primary transition-colors group"
                >
                  <div className="relative h-32 md:h-40 bg-light-surface-container dark:bg-dark-surface-container">
                    <ResilientImage
                      src={place.image}
                      alt={place.imageAlt}
                      className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-200"
                      fallbackLabel={place.overviewTitle ?? place.title}
                    />
                    <span
                      className={`absolute top-2 left-2 px-gutter-sm py-0.5 rounded-full ${OVERVIEW_BADGE_CLASSES[badgeTone]} font-label text-label-sm`}
                    >
                      {badgeText}
                    </span>
                  </div>
                  <div className="p-gutter-md flex-1 flex flex-col justify-between gap-gutter-sm">
                    <div>
                      <h3 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                        {place.overviewTitle ?? place.title}
                      </h3>
                      <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant mt-0.5">
                        {place.overviewSubtitle ?? place.subtitle}
                      </p>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                        {place.durationLabel}
                      </span>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleSavePlace(place);
                        }}
                        aria-pressed={isSaved}
                        aria-label={`收藏${place.overviewTitle ?? place.title}`}
                        className={`relative z-10 inline-flex items-center gap-1 min-h-[32px] px-1 transition-colors ${
                          isSaved
                            ? 'text-light-error dark:text-dark-error'
                            : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary'
                        }`}
                      >
                        <span
                          className={`material-symbols-outlined text-body-md ${isSaved ? 'filled' : ''}`}
                          aria-hidden="true"
                        >
                          favorite
                        </span>
                        <span className="font-mono text-mono-sm tabular-nums">{place.likesCount}</span>
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </section>
        )}

        {/* Sabah Cultural Calendar Banner */}
        <section
          aria-label="沙巴節慶行事曆"
          className="relative rounded-md overflow-hidden shadow-sm border border-light-outline-variant/40 dark:border-dark-outline-variant/40"
        >
          <ResilientImage
            src={IMAGES.cultureVillage}
            alt="沙巴豐收節文化活動"
            className="w-full h-28 md:h-36 object-cover"
            fallbackLabel="沙巴文化與節慶行事曆"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-dark-surface/90 via-dark-surface/75 to-dark-surface/40 p-gutter-lg md:p-6 flex items-center justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <h3 className="font-headline text-headline-md text-light-on-primary">
                沙巴文化與節慶行事曆
              </h3>
              <p className="font-body text-body-sm text-light-on-primary/95">
                豐收節 · 彩船節 · 週日市集不錯過
              </p>
            </div>
            <button
              type="button"
              onClick={() => openTool('calendar')}
              className="shrink-0 px-gutter-md py-gutter-xs min-h-[36px] rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm hover:opacity-95 transition-opacity whitespace-nowrap"
            >
              去看看
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}
