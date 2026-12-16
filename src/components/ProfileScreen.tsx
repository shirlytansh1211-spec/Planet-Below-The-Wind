import { useMemo } from 'react';
import { IMAGES } from '../data/sabahData';
import { useTravel } from '../context/TravelContext';
import { ResilientImage } from './ResilientImage';

const DATE_LABELS: Record<number, string> = {
  13: '12月13日 · 自由活動',
  14: '12月14日 · 自由活動',
  15: '12月15日 · 亞庇行程',
  16: '12月16日 · 仙本那行程',
  17: '12月17日 · 神山行程',
  18: '12月18日 · 亞庇自由行',
  19: '12月19日 · 返程日',
};

const CALENDAR_DAYS = [13, 14, 15, 16, 17, 18, 19];

export function ProfileScreen() {
  const {
    checklist,
    savedPlaceIds,
    viewedHistoryIds,
    itinerary,
    removeItineraryItem,
    selectedPlanDay,
    setSelectedPlanDay,
    setActiveTab,
    setAddPlanOpen,
    setSupportOpen,
    setNotificationsOpen,
    openTool,
  } = useTravel();

  const doneCount = useMemo(() => checklist.filter((c) => c.done).length, [checklist]);
  const dayItems = useMemo(
    () => itinerary.filter((item) => item.day === selectedPlanDay),
    [itinerary, selectedPlanDay]
  );

  const daysWithPlans = useMemo(() => new Set(itinerary.map((i) => i.day)), [itinerary]);

  return (
    <div className="flex flex-col flex-1">
      {/* Profile Hero Header */}
      <header className="relative bg-light-primary dark:bg-dark-primary-container text-light-on-primary px-page-margin md:px-6 pt-gutter-lg pb-gutter-xl overflow-hidden md:rounded-b-xl">
        <div className="flex items-center justify-between mb-gutter-lg">
          <div className="flex items-center gap-gutter-sm">
            <ResilientImage
              src={IMAGES.logo}
              alt="瘋夏猩球 Logo"
              className="w-7 h-7 rounded-full object-cover bg-light-surface-container-lowest"
              fallbackIcon="person"
            />
            <span className="font-headline text-title-md text-light-on-primary">瘋夏猩球</span>
          </div>
          <div className="flex items-center gap-gutter-sm">
            <button
              type="button"
              onClick={() => setSupportOpen(true)}
              aria-label="聯絡客服"
              className="w-9 h-9 rounded-full bg-light-primary-container text-light-on-primary-container flex items-center justify-center hover:opacity-90 transition-opacity"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                support_agent
              </span>
            </button>
            <button
              type="button"
              onClick={() => openTool('settings')}
              aria-label="設定"
              className="w-9 h-9 rounded-full bg-light-primary-container text-light-on-primary-container flex items-center justify-center hover:opacity-90 transition-opacity"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                settings
              </span>
            </button>
            <button
              type="button"
              onClick={() => setNotificationsOpen(true)}
              aria-label="通知"
              className="w-9 h-9 rounded-full bg-light-primary-container text-light-on-primary-container flex items-center justify-center hover:opacity-90 transition-opacity"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                notifications
              </span>
            </button>
          </div>
        </div>

        <div className="flex items-center gap-gutter-md">
          <ResilientImage
            src={IMAGES.avatar}
            alt="沙巴探索者頭像"
            className="w-16 h-16 rounded-full object-cover border-2 border-light-on-primary shadow-sm"
            fallbackIcon="face"
          />
          <div className="flex flex-col gap-gutter-xs">
            <h1 className="font-headline text-headline-md text-light-on-primary">風下探索家</h1>
            <span className="inline-flex items-center gap-1 px-gutter-sm py-0.5 rounded-full bg-light-secondary text-light-on-secondary font-label text-label-sm w-fit">
              <span className="material-symbols-outlined text-body-sm" aria-hidden="true">
                verified
              </span>
              沙巴旅遊達人
            </span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 px-page-margin md:px-6 -mt-4 flex flex-col gap-gutter-lg md:gap-6 relative z-10">
        {/* Stats Bar Card */}
        <section
          aria-label="個人旅遊數據"
          className="bg-light-surface-container-lowest dark:bg-dark-surface-container-low rounded-md p-gutter-lg shadow-sm border border-light-outline-variant dark:border-dark-outline-variant grid grid-cols-4 text-center"
        >
          <button
            type="button"
            onClick={() => setActiveTab('checklist')}
            className="flex flex-col items-center gap-0.5 hover:opacity-80 transition-opacity"
          >
            <span className="font-headline text-headline-md text-light-primary dark:text-dark-primary tabular-nums">
              {checklist.length}
            </span>
            <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              我的清單
            </span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('checklist')}
            className="flex flex-col items-center gap-0.5 hover:opacity-80 transition-opacity"
          >
            <span className="font-headline text-headline-md text-light-secondary dark:text-dark-secondary tabular-nums">
              {doneCount}
            </span>
            <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              已完成
            </span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('overview')}
            className="flex flex-col items-center gap-0.5 hover:opacity-80 transition-opacity"
          >
            <span className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface tabular-nums">
              {savedPlaceIds.length}
            </span>
            <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              收藏攻略
            </span>
          </button>
          <button
            type="button"
            onClick={() => openTool('offline')}
            className="flex flex-col items-center gap-0.5 hover:opacity-80 transition-opacity"
          >
            <span className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface tabular-nums">
              {viewedHistoryIds.length}
            </span>
            <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              瀏覽足跡
            </span>
          </button>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
          {/* Travel Itinerary Planner with Mini-Calendar */}
          <section aria-label="旅遊行程計畫" className="lg:col-span-7 flex flex-col gap-gutter-sm">
            <div className="flex items-center justify-between">
              <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
                旅遊行程計畫
              </h2>
              <button
                type="button"
                onClick={() => setAddPlanOpen(true)}
                className="inline-flex items-center gap-0.5 px-gutter-sm py-1 min-h-[32px] rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm hover:opacity-90 transition-opacity"
              >
                <span className="material-symbols-outlined text-body-sm" aria-hidden="true">
                  add
                </span>
                <span>新增行程</span>
              </button>
            </div>

            <div className="bg-light-surface-container-lowest dark:bg-dark-surface-container-low rounded-md p-gutter-md shadow-sm border border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-gutter-md">
              {/* Trip Summary Header */}
              <div className="flex items-center gap-gutter-md pb-gutter-sm border-b border-light-outline-variant/60 dark:border-dark-outline-variant/60">
                <ResilientImage
                  src={IMAGES.semporna}
                  alt="沙巴海島之旅"
                  className="w-12 h-12 rounded-sm object-cover shrink-0"
                  fallbackLabel="仙本那"
                />
                <div className="flex-1 min-w-0">
                  <h3 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                    亞庇 + 仙本那 5天4夜
                  </h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    12月15日 - 12月19日 · 已含飯店與預約項目
                  </p>
                </div>
              </div>

              {/* Compact Mini-Calendar (Dec 2026) */}
              <div className="bg-light-surface-container-low dark:bg-dark-surface-container rounded-sm p-gutter-sm flex flex-col gap-gutter-xs">
                <div className="flex items-center justify-between px-gutter-xs">
                  <span className="font-headline text-label-lg text-light-on-surface dark:text-dark-on-surface">
                    2026年 12月
                  </span>
                  <span className="inline-flex items-center gap-1 font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    <span className="w-2 h-2 rounded-full bg-light-secondary inline-block" />
                    已有安排
                  </span>
                </div>

                <div className="grid grid-cols-7 text-center font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant pt-gutter-xs">
                  <span>日</span>
                  <span>一</span>
                  <span>二</span>
                  <span>三</span>
                  <span>四</span>
                  <span>五</span>
                  <span>六</span>
                </div>

                <div className="grid grid-cols-7 gap-y-1 text-center" role="grid" aria-label="12月行程月曆">
                  {CALENDAR_DAYS.map((day) => {
                    const isSelected = selectedPlanDay === day;
                    const hasPlan = daysWithPlans.has(day);
                    return (
                      <button
                        key={day}
                        type="button"
                        onClick={() => setSelectedPlanDay(day)}
                        aria-pressed={isSelected}
                        className={`h-10 rounded-full flex flex-col items-center justify-center transition-colors ${
                          isSelected
                            ? 'bg-light-primary text-light-on-primary shadow-sm'
                            : 'text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container dark:hover:bg-dark-surface-container-high'
                        }`}
                      >
                        <span className="font-mono text-mono-sm tabular-nums">{day}</span>
                        {hasPlan && (
                          <span
                            className={`w-1 h-1 rounded-full ${
                              isSelected ? 'bg-light-on-primary' : 'bg-light-secondary'
                            }`}
                          />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Selected Date Header */}
              <div className="flex items-center justify-between px-gutter-xs">
                <span className="font-label text-label-lg text-light-primary dark:text-dark-primary">
                  {DATE_LABELS[selectedPlanDay] ?? `12月${selectedPlanDay}日`}
                </span>
                <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  點擊上方日期切換
                </span>
              </div>

              {/* Selected Day Schedule */}
              {dayItems.length === 0 ? (
                <div className="p-gutter-md rounded-sm bg-light-surface-container-low dark:bg-dark-surface-container text-center flex flex-col items-center gap-gutter-xs">
                  <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    當天目前為自由活動日，尚無飯店或項目預約
                  </span>
                  <button
                    type="button"
                    onClick={() => setAddPlanOpen(true)}
                    className="font-label text-label-sm text-light-primary dark:text-dark-primary min-h-[36px] px-2"
                  >
                    + 點擊新增行程
                  </button>
                </div>
              ) : (
                <div className="flex flex-col gap-gutter-sm">
                  {dayItems.map((item) => {
                    const isHotel = item.type === 'hotel';
                    return (
                      <div
                        key={item.id}
                        className="p-gutter-sm rounded-sm bg-light-surface-container-low dark:bg-dark-surface-container flex items-start gap-gutter-sm group"
                      >
                        <span
                          className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                            isHotel
                              ? 'bg-light-primary text-light-on-primary'
                              : 'bg-light-secondary text-light-on-secondary'
                          }`}
                        >
                          <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                            {isHotel ? 'hotel' : 'event_available'}
                          </span>
                        </span>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-gutter-xs">
                            <span
                              className={`font-label text-label-sm ${
                                isHotel
                                  ? 'text-light-primary dark:text-dark-primary'
                                  : 'text-light-secondary dark:text-dark-secondary'
                              }`}
                            >
                              {isHotel ? '飯店預訂 · 已確認' : '預約項目 · 已確認'}
                            </span>
                            <div className="flex items-center gap-1">
                              <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                                {item.time}
                              </span>
                              <button
                                type="button"
                                onClick={() => removeItineraryItem(item.id)}
                                aria-label={`移除${item.title}`}
                                className="w-6 h-6 rounded-full flex items-center justify-center text-light-outline hover:text-light-error transition-colors"
                              >
                                <span className="material-symbols-outlined text-body-sm" aria-hidden="true">
                                  close
                                </span>
                              </button>
                            </div>
                          </div>
                          <p className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface mt-0.5">
                            {item.title}
                          </p>
                          <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                            {item.note}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </section>

          {/* Right Column on Desktop: Travel Tools + Settings / Info List */}
          <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
            {/* My Travel Tools */}
            <section aria-label="沙巴旅行工具" className="flex flex-col gap-gutter-sm">
              <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
                旅行小工具
              </h2>
              <div className="bg-light-surface-container-lowest dark:bg-dark-surface-container-low rounded-md p-gutter-lg shadow-sm border border-light-outline-variant dark:border-dark-outline-variant grid grid-cols-4 gap-gutter-sm text-center">
                <button
                  type="button"
                  onClick={() => openTool('offline')}
                  className="flex flex-col items-center gap-gutter-xs hover:opacity-85 transition-opacity min-h-[44px]"
                >
                  <span className="w-10 h-10 rounded-md bg-light-primary-container/15 dark:bg-dark-primary/20 text-light-primary dark:text-dark-primary flex items-center justify-center">
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      download_for_offline
                    </span>
                  </span>
                  <span className="font-label text-label-sm text-light-on-surface dark:text-dark-on-surface whitespace-nowrap">
                    離線攻略
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => openTool('currency')}
                  className="flex flex-col items-center gap-gutter-xs hover:opacity-85 transition-opacity min-h-[44px]"
                >
                  <span className="w-10 h-10 rounded-md bg-light-secondary-container text-light-on-secondary-container flex items-center justify-center">
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      currency_exchange
                    </span>
                  </span>
                  <span className="font-label text-label-sm text-light-on-surface dark:text-dark-on-surface whitespace-nowrap">
                    馬幣匯率
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => openTool('weather')}
                  className="flex flex-col items-center gap-gutter-xs hover:opacity-85 transition-opacity min-h-[44px]"
                >
                  <span className="w-10 h-10 rounded-md bg-light-tertiary-container text-light-on-tertiary-container flex items-center justify-center">
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      wb_sunny
                    </span>
                  </span>
                  <span className="font-label text-label-sm text-light-on-surface dark:text-dark-on-surface whitespace-nowrap">
                    沙巴天氣
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => openTool('packing')}
                  className="flex flex-col items-center gap-gutter-xs hover:opacity-85 transition-opacity min-h-[44px]"
                >
                  <span className="w-10 h-10 rounded-md bg-light-primary-container/15 dark:bg-dark-primary/20 text-light-primary dark:text-dark-primary flex items-center justify-center">
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      luggage
                    </span>
                  </span>
                  <span className="font-label text-label-sm text-light-on-surface dark:text-dark-on-surface whitespace-nowrap">
                    行前清單
                  </span>
                </button>
              </div>
            </section>

            {/* Settings / Info List */}
            <section
              aria-label="更多功能"
              className="bg-light-surface-container-lowest dark:bg-dark-surface-container-low rounded-md border border-light-outline-variant dark:border-dark-outline-variant shadow-sm divide-y divide-light-outline-variant/60 dark:divide-dark-outline-variant/60 overflow-hidden"
            >
              <button
                type="button"
                onClick={() => setSupportOpen(true)}
                className="w-full px-gutter-lg py-gutter-md flex items-center justify-between text-left hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container transition-colors"
              >
                <div className="flex items-center gap-gutter-md">
                  <span className="material-symbols-outlined text-light-primary dark:text-dark-primary text-title-md" aria-hidden="true">
                    support_agent
                  </span>
                  <div className="flex flex-col">
                    <span className="font-body text-body-md text-light-on-surface dark:text-dark-on-surface">
                      線上客服 · 行程與預訂諮詢
                    </span>
                    <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      有問題隨時找客服，提供繁體中文服務
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-gutter-xs shrink-0">
                  <span className="px-gutter-sm py-0.5 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm">
                    線上
                  </span>
                  <span className="material-symbols-outlined text-light-outline text-title-md" aria-hidden="true">
                    chevron_right
                  </span>
                </div>
              </button>

              <button
                type="button"
                onClick={() => openTool('phrasebook')}
                className="w-full px-gutter-lg py-gutter-md flex items-center justify-between text-left hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container transition-colors"
              >
                <div className="flex items-center gap-gutter-md">
                  <span className="material-symbols-outlined text-light-primary dark:text-dark-primary text-title-md" aria-hidden="true">
                    translate
                  </span>
                  <span className="font-body text-body-md text-light-on-surface dark:text-dark-on-surface">
                    馬來語常用問候語小卡
                  </span>
                </div>
                <span className="material-symbols-outlined text-light-outline text-title-md" aria-hidden="true">
                  chevron_right
                </span>
              </button>

              <button
                type="button"
                onClick={() => openTool('about')}
                className="w-full px-gutter-lg py-gutter-md flex items-center justify-between text-left hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container transition-colors"
              >
                <div className="flex items-center gap-gutter-md">
                  <span className="material-symbols-outlined text-light-secondary dark:text-dark-secondary text-title-md" aria-hidden="true">
                    info
                  </span>
                  <span className="font-body text-body-md text-light-on-surface dark:text-dark-on-surface">
                    關於「瘋夏猩球」
                  </span>
                </div>
                <span className="material-symbols-outlined text-light-outline text-title-md" aria-hidden="true">
                  chevron_right
                </span>
              </button>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}
