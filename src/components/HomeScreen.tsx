import { useMemo, useState } from 'react';
import { IMAGES, QUICK_SERVICES, SABAH_PLACES } from '../data/sabahData';
import { useTravel } from '../context/TravelContext';
import { ResilientImage } from './ResilientImage';
import { SabahPlace } from '../types';

type HomeFilter = 'all' | 'food' | 'attraction' | 'culture';

const BADGE_TONE_CLASSES: Record<SabahPlace['badgeTone'], string> = {
  primary: 'bg-light-primary text-light-on-primary',
  secondary: 'bg-light-secondary text-light-on-secondary',
  tertiary: 'bg-light-tertiary text-light-on-tertiary',
};

export function HomeScreen() {
  const {
    savedPlaceIds,
    toggleSavePlace,
    openPlaceDetail,
    openService,
    setActiveTab,
    addBundleToChecklist,
    unreadNotificationsCount,
    setNotificationsOpen,
  } = useTravel();

  const [searchQuery, setSearchQuery] = useState('');
  const [filter, setFilter] = useState<HomeFilter>('all');

  const homePlaces = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const base = query
      ? SABAH_PLACES
      : SABAH_PLACES.filter((p) => p.homeCategory !== undefined);

    return base.filter((place) => {
      const cat = place.homeCategory ?? place.checklistCat;
      const matchesCat = filter === 'all' || cat === filter;
      const matchesQuery =
        !query ||
        place.title.toLowerCase().includes(query) ||
        place.subtitle.toLowerCase().includes(query) ||
        place.location.toLowerCase().includes(query) ||
        place.description.toLowerCase().includes(query);
      return matchesCat && matchesQuery;
    });
  }, [searchQuery, filter]);

  return (
    <div className="flex flex-col flex-1">
      {/* Top App Header (Mobile Stitch faithful + clean desktop complement) */}
      <header className="sticky top-0 z-20 bg-light-surface/95 dark:bg-dark-surface/95 backdrop-blur-md px-page-margin md:px-6 pt-gutter-md pb-gutter-sm flex items-center justify-between border-b border-light-outline-variant/50 dark:border-dark-outline-variant/50 md:hidden">
        <div className="flex items-center gap-gutter-sm">
          <ResilientImage
            src={IMAGES.logo}
            alt="瘋夏猩球 Logo"
            className="w-9 h-9 rounded-full object-cover bg-light-surface-container-lowest border border-light-outline-variant shadow-sm"
            fallbackIcon="travel_explore"
          />
          <div className="flex flex-col">
            <div className="flex items-center gap-gutter-xs">
              <span className="font-headline text-title-md text-light-on-surface dark:text-dark-on-surface">
                瘋夏猩球
              </span>
              <span className="px-gutter-xs py-0.5 rounded-full bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container font-label text-label-sm">
                沙巴
              </span>
            </div>
            <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Planet below the wind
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
            <span className="w-2 h-2 rounded-full bg-accent-coral absolute top-2.5 right-2.5" />
          )}
        </button>
      </header>

      {/* Main Content */}
      <main className="flex-1 px-page-margin md:px-6 pt-gutter-md md:pt-6 flex flex-col gap-gutter-lg md:gap-6">
        {/* Search Bar */}
        <form
          role="search"
          onSubmit={(e) => e.preventDefault()}
          className="flex items-center gap-gutter-sm px-gutter-md py-gutter-sm rounded-full bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant shadow-sm focus-within:border-light-primary dark:focus-within:border-dark-primary transition-colors"
        >
          <span className="material-symbols-outlined text-light-primary dark:text-dark-primary text-title-md" aria-hidden="true">
            search
          </span>
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            aria-label="搜尋沙巴美食、景點或攻略"
            placeholder="搜尋沙巴叻沙、仙本那跳島、神山攻略..."
            className="w-full bg-transparent border-none p-0 font-body text-body-md text-light-on-surface dark:text-dark-on-surface placeholder:text-light-outline dark:placeholder:text-dark-outline focus:outline-none focus:ring-0"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="清除搜尋"
              className="w-7 h-7 rounded-full flex items-center justify-center text-light-outline hover:text-light-on-surface dark:text-dark-outline"
            >
              <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                close
              </span>
            </button>
          )}
        </form>

        {/* Hero Banner + Desktop 2-col layout balance */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-stretch">
          {/* Hero Banner */}
          <section
            aria-label="沙巴精選推薦"
            className="lg:col-span-7 relative rounded-lg overflow-hidden shadow-sm border border-light-outline-variant/40 dark:border-dark-outline-variant/40 min-h-[192px] lg:min-h-[240px]"
          >
            <ResilientImage
              src={IMAGES.heroSunset}
              alt="沙巴丹絨亞路海灘夕陽"
              className="w-full h-48 lg:h-full object-cover"
              fallbackIcon="wb_twilight"
              fallbackLabel="沙巴丹絨亞路海灘夕陽"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-dark-surface/90 via-dark-surface/70 to-dark-surface/20 flex flex-col justify-between p-gutter-lg md:p-6">
              <div className="flex items-center gap-gutter-xs">
                <span className="inline-flex items-center gap-gutter-xs px-gutter-sm py-0.5 rounded-full bg-light-primary-container/90 text-light-on-primary-container font-label text-label-sm">
                  <span className="material-symbols-outlined text-body-sm" aria-hidden="true">
                    location_on
                  </span>
                  馬來西亞 · 沙巴
                </span>
              </div>
              <div className="flex flex-col gap-gutter-xs max-w-[80%]">
                <h1 className="font-headline text-headline-lg md:text-[28px] md:leading-[34px] text-light-on-primary text-balance">
                  遇見風下之鄉
                </h1>
                <p className="font-body text-body-sm md:text-body-md text-light-on-primary/95 text-pretty">
                  海島浮潛 · 雨林秘境 · 道地南洋美食
                </p>
              </div>
              <div className="flex items-center gap-gutter-sm">
                <button
                  type="button"
                  onClick={() => openService('smart-guide')}
                  className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-full bg-light-secondary text-light-on-secondary shadow-sm hover:opacity-95 transition-opacity whitespace-nowrap shrink-0"
                >
                  <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                    explore
                  </span>
                  <span className="font-label text-label-sm">規劃專屬攻略</span>
                </button>
              </div>
            </div>
          </section>

          {/* 8-Icon Quick Navigation Grid */}
          <section
            aria-label="探索分類"
            className="lg:col-span-5 bg-light-surface-container-lowest dark:bg-dark-surface-container-low rounded-md p-gutter-md md:p-5 border border-light-outline-variant/60 dark:border-dark-outline-variant/60 shadow-sm flex flex-col justify-center"
          >
            <div className="grid grid-cols-4 gap-y-gutter-md gap-x-gutter-sm">
              {QUICK_SERVICES.map((svc) => (
                <button
                  key={svc.id}
                  type="button"
                  onClick={() => openService(svc.id)}
                  className="flex flex-col items-center gap-gutter-xs group min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-md p-1"
                >
                  <span
                    className={`w-11 h-11 rounded-md ${svc.bgClass} flex items-center justify-center shadow-sm group-hover:opacity-90 group-active:scale-95 transition-all`}
                  >
                    <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                      {svc.icon}
                    </span>
                  </span>
                  <span className="font-label text-label-sm text-light-on-surface dark:text-dark-on-surface whitespace-nowrap">
                    {svc.label}
                  </span>
                </button>
              ))}
            </div>
          </section>
        </div>

        {/* Popular Recommendations Section */}
        <section aria-label="熱門推薦" className="flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between">
            <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
              {searchQuery.trim() ? `搜尋結果（${homePlaces.length}）` : '熱門推薦'}
            </h2>
            <button
              type="button"
              onClick={() => setActiveTab('overview')}
              className="inline-flex items-center gap-gutter-xs font-label text-label-sm text-light-primary dark:text-dark-primary hover:underline min-h-[40px] px-1"
            >
              <span>全部攻略</span>
              <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                chevron_right
              </span>
            </button>
          </div>

          {/* Filter Chips */}
          <div className="flex items-center gap-gutter-sm overflow-x-auto pb-gutter-xs no-scrollbar" role="group" aria-label="推薦分類篩選">
            {(
              [
                { id: 'all', label: '全部推薦' },
                { id: 'food', label: '特色美食' },
                { id: 'attraction', label: '必去景點' },
                { id: 'culture', label: '在地文化' },
              ] as const
            ).map((chip) => {
              const selected = filter === chip.id;
              return (
                <button
                  key={chip.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setFilter(chip.id)}
                  className={`shrink-0 inline-flex items-center px-gutter-md py-gutter-xs min-h-[36px] rounded-full font-label text-label-sm whitespace-nowrap transition-colors ${
                    selected
                      ? 'bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary'
                      : 'bg-light-surface-container-lowest dark:bg-dark-surface-container text-light-on-surface-variant dark:text-dark-on-surface-variant border border-light-outline-variant dark:border-dark-outline-variant hover:border-light-primary'
                  }`}
                >
                  {chip.label}
                </button>
              );
            })}
          </div>

          {/* Card Grid */}
          {homePlaces.length === 0 ? (
            <div className="bg-light-surface-container-lowest dark:bg-dark-surface-container-low rounded-md p-gutter-xl border border-light-outline-variant dark:border-dark-outline-variant text-center flex flex-col items-center gap-gutter-sm">
              <span className="material-symbols-outlined text-3xl text-light-outline" aria-hidden="true">
                search_off
              </span>
              <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                找不到符合「{searchQuery}」的景點或美食
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setFilter('all');
                }}
                className="px-gutter-md py-gutter-xs rounded-full bg-light-primary text-light-on-primary font-label text-label-sm"
              >
                顯示全部推薦
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-gutter-md items-stretch">
              {homePlaces.map((place) => {
                const isSaved = savedPlaceIds.includes(place.id);
                return (
                  <article
                    key={place.id}
                    onClick={() => openPlaceDetail(place)}
                    className="relative cursor-pointer h-full bg-light-surface-container-lowest dark:bg-dark-surface-container-low rounded-md overflow-hidden shadow-sm border border-light-outline-variant dark:border-dark-outline-variant flex flex-col hover:border-light-primary dark:hover:border-dark-primary transition-colors group"
                  >
                    <div className="relative h-28 md:h-36 bg-light-surface-container dark:bg-dark-surface-container">
                      <ResilientImage
                        src={place.image}
                        alt={place.imageAlt}
                        className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-200"
                        fallbackLabel={place.title}
                      />
                      <span
                        className={`absolute top-2 left-2 px-gutter-sm py-0.5 rounded-full ${BADGE_TONE_CLASSES[place.badgeTone]} font-label text-label-sm`}
                      >
                        {place.badgeLabel}
                      </span>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleSavePlace(place);
                        }}
                        aria-label={`收藏${place.title}到我的清單`}
                        aria-pressed={isSaved}
                        className={`relative z-10 absolute top-1.5 right-1.5 w-8 h-8 rounded-full bg-light-surface-container-lowest/90 dark:bg-dark-surface-container/90 flex items-center justify-center shadow-sm hover:scale-105 transition-transform ${
                          isSaved ? 'text-accent-coral' : 'text-light-on-surface dark:text-dark-on-surface'
                        }`}
                      >
                        <span
                          className={`material-symbols-outlined text-body-md ${isSaved ? 'filled' : ''}`}
                          aria-hidden="true"
                        >
                          favorite
                        </span>
                      </button>
                    </div>
                    <div className="p-gutter-md flex-1 flex flex-col justify-between gap-gutter-xs">
                      <div>
                        <h3 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                          {place.title}
                        </h3>
                        <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant mt-0.5">
                          {place.subtitle}
                        </p>
                      </div>
                      <div className="flex items-center justify-between pt-gutter-xs">
                        <span className="font-mono text-mono-sm text-light-tertiary dark:text-dark-tertiary tabular-nums">
                          {place.rating.toFixed(1)} ★
                        </span>
                        <span
                          className={`font-label text-label-sm ${
                            isSaved
                              ? 'text-light-primary dark:text-dark-primary'
                              : 'text-light-secondary dark:text-dark-secondary'
                          }`}
                        >
                          {isSaved ? '已收藏' : '加入清單'}
                        </span>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        {/* Curated Guide Banner */}
        <section
          aria-label="新手懶人包專題"
          className="rounded-md bg-light-primary dark:bg-dark-primary-container text-light-on-primary p-gutter-lg md:p-6 flex items-center justify-between gap-gutter-md shadow-sm"
        >
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm text-light-on-primary/80">
              5天4夜行程靈感
            </span>
            <h3 className="font-headline text-headline-md text-light-on-primary">
              亞庇 + 仙本那懶人包
            </h3>
            <p className="font-body text-body-sm text-light-on-primary/90">
              一鍵收藏所有必吃必玩到我的清單
            </p>
          </div>
          <button
            type="button"
            onClick={addBundleToChecklist}
            className="shrink-0 px-gutter-md py-gutter-sm min-h-[40px] rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm hover:opacity-95 transition-opacity whitespace-nowrap"
          >
            去看看
          </button>
        </section>
      </main>
    </div>
  );
}
