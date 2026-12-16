import React, { useMemo, useState } from 'react';
import { IMAGES, SABAH_PLACES } from '../data/sabahData';
import { useTravel } from '../context/TravelContext';
import { ResilientImage } from './ResilientImage';
import { ChecklistItem } from '../types';

type ChecklistFilter = 'all' | 'attraction' | 'food' | 'culture';

const CAT_BADGE_MAP: Record<ChecklistItem['category'], { label: string; cls: string }> = {
  food: { label: '美食', cls: 'bg-light-tertiary-container text-light-on-tertiary-container' },
  attraction: { label: '景點', cls: 'bg-light-primary text-light-on-primary' },
  culture: { label: '文化', cls: 'bg-light-secondary-container text-light-on-secondary-container' },
};

export function ChecklistScreen() {
  const {
    checklist,
    toggleChecklistDone,
    addChecklistItem,
    removeChecklistItem,
    openPlaceDetail,
    unreadNotificationsCount,
    setNotificationsOpen,
  } = useTravel();

  const [filter, setFilter] = useState<ChecklistFilter>('all');
  const [showAddForm, setShowAddForm] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newCat, setNewCat] = useState<ChecklistItem['category']>('attraction');
  const [newDayTag, setNewDayTag] = useState('D2 · 自訂');

  const doneCount = useMemo(() => checklist.filter((i) => i.done).length, [checklist]);
  const totalCount = checklist.length;
  const progressPct = totalCount === 0 ? 0 : Math.round((doneCount / totalCount) * 100);

  const filteredItems = useMemo(
    () => checklist.filter((item) => filter === 'all' || item.category === filter),
    [checklist, filter]
  );

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    addChecklistItem({
      title: newTitle.trim(),
      category: newCat,
      dayTag: newDayTag.trim() || '自由安排',
      image: IMAGES.heroSunset,
      done: false,
    });
    setNewTitle('');
    setShowAddForm(false);
  };

  const handleOpenLinkedPlace = (placeId?: string) => {
    if (!placeId) return;
    const match = SABAH_PLACES.find((p) => p.id === placeId);
    if (match) openPlaceDetail(match);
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
            fallbackIcon="checklist"
          />
          <div className="flex flex-col">
            <div className="flex items-center gap-gutter-xs">
              <span className="font-headline text-title-md text-light-on-surface dark:text-dark-on-surface">
                我的清單
              </span>
              <span className="px-gutter-xs py-0.5 rounded-full bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container font-mono text-label-sm tabular-nums">
                {doneCount}/{totalCount} 已完成
              </span>
            </div>
            <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              收藏的沙巴美食、景點與行程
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
        {/* Filter Chips */}
        <div className="flex items-center justify-between gap-gutter-sm">
          <div className="flex items-center gap-gutter-sm overflow-x-auto pb-gutter-xs no-scrollbar" role="group" aria-label="清單狀態篩選">
            {(
              [
                { id: 'all', label: `全部 (${totalCount})` },
                { id: 'attraction', label: '想去景點' },
                { id: 'food', label: '必吃美食' },
                { id: 'culture', label: '文化體驗' },
              ] as const
            ).map((chip) => {
              const selected = filter === chip.id;
              return (
                <button
                  key={chip.id}
                  type="button"
                  onClick={() => setFilter(chip.id)}
                  className={`shrink-0 px-gutter-md py-gutter-xs min-h-[36px] rounded-full font-label text-label-sm whitespace-nowrap transition-colors ${
                    selected
                      ? 'bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary'
                      : 'bg-light-surface-container-lowest dark:bg-dark-surface-container text-light-on-surface-variant dark:text-dark-on-surface-variant border border-light-outline-variant dark:border-dark-outline-variant'
                  }`}
                >
                  {chip.label}
                </button>
              );
            })}
          </div>
          <button
            type="button"
            onClick={() => setShowAddForm((s) => !s)}
            className="shrink-0 inline-flex items-center gap-1 px-gutter-md py-gutter-xs min-h-[36px] rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm whitespace-nowrap"
          >
            <span className="material-symbols-outlined text-body-sm" aria-hidden="true">
              {showAddForm ? 'close' : 'add'}
            </span>
            {showAddForm ? '收合' : '新增願望'}
          </button>
        </div>

        {/* Inline Add Form */}
        {showAddForm && (
          <form
            onSubmit={handleAddSubmit}
            className="bg-light-surface-container-lowest dark:bg-dark-surface-container-low rounded-md p-gutter-md border border-light-outline-variant dark:border-dark-outline-variant shadow-sm flex flex-col md:flex-row gap-gutter-sm"
          >
            <select
              value={newCat}
              onChange={(e) => setNewCat(e.target.value as ChecklistItem['category'])}
              aria-label="願望類別"
              className="px-gutter-md py-gutter-sm rounded-sm bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant font-body text-body-md text-light-on-surface dark:text-dark-on-surface"
            >
              <option value="attraction">想去景點</option>
              <option value="food">必吃美食</option>
              <option value="culture">文化體驗</option>
            </select>
            <input
              type="text"
              value={newDayTag}
              onChange={(e) => setNewDayTag(e.target.value)}
              placeholder="標籤 (如 D2 · 亞庇)"
              className="md:w-36 px-gutter-md py-gutter-sm rounded-sm bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant font-body text-body-md text-light-on-surface dark:text-dark-on-surface"
            />
            <input
              type="text"
              required
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="輸入沙巴美食或景點名稱（如 富源茶室烤吐司）"
              className="flex-1 px-gutter-md py-gutter-sm rounded-sm bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant font-body text-body-md text-light-on-surface dark:text-dark-on-surface"
            />
            <button
              type="submit"
              className="px-gutter-lg py-gutter-sm rounded-full bg-light-primary text-light-on-primary font-label text-label-sm whitespace-nowrap"
            >
              加入清單
            </button>
          </form>
        )}

        {/* Featured Trip Card */}
        <section
          aria-label="目前沙巴行程"
          className="bg-light-surface-container-lowest dark:bg-dark-surface-container-low rounded-md overflow-hidden shadow-sm border border-light-outline-variant dark:border-dark-outline-variant"
        >
          <div className="relative h-36 md:h-44">
            <ResilientImage
              src={IMAGES.heroSunset}
              alt="沙巴 5天4夜行程封面"
              className="w-full h-full object-cover"
              fallbackLabel="亞庇 + 仙本那風下之旅"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-dark-surface/90 via-dark-surface/65 to-dark-surface/20 p-gutter-lg md:p-6 flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="px-gutter-sm py-0.5 rounded-full bg-light-secondary text-light-on-secondary font-label text-label-sm">
                  規劃中
                </span>
                <span className="font-mono text-mono-sm text-light-on-primary tabular-nums">
                  5天4夜
                </span>
              </div>
              <div>
                <h1 className="font-headline text-headline-md md:text-headline-lg text-light-on-primary">
                  亞庇 + 仙本那風下之旅
                </h1>
                <p className="font-body text-body-sm text-light-on-primary/95">
                  海島浮潛 · 加雅街覓食 · 神山牧場
                </p>
              </div>
            </div>
          </div>
          <div className="p-gutter-md flex items-center justify-between gap-gutter-md">
            <div className="flex-1 flex flex-col gap-gutter-xs">
              <div className="flex items-center justify-between">
                <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  清單完成度（{doneCount} / {totalCount}）
                </span>
                <span className="font-mono text-mono-sm text-light-primary dark:text-dark-primary tabular-nums">
                  {progressPct}%
                </span>
              </div>
              <div className="w-full h-2 rounded-full bg-light-surface-container dark:bg-dark-surface-container overflow-hidden">
                <div
                  className="h-full bg-light-secondary rounded-full transition-all duration-300"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>
          </div>
        </section>

        {/* Checklist Items */}
        <section aria-label="收藏清單列表" className="flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between">
            <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
              已收藏願望清單
            </h2>
            <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              點擊左側圓圈勾選完成
            </span>
          </div>

          {filteredItems.length === 0 ? (
            <div className="bg-light-surface-container-lowest dark:bg-dark-surface-container-low rounded-md p-gutter-xl border border-light-outline-variant dark:border-dark-outline-variant text-center">
              <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                此分類目前尚無收藏項目
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-sm md:gap-gutter-md">
              {filteredItems.map((item) => {
                const badge = CAT_BADGE_MAP[item.category];
                return (
                  <div
                    key={item.id}
                    className="bg-light-surface-container-lowest dark:bg-dark-surface-container-low rounded-md p-gutter-md border border-light-outline-variant dark:border-dark-outline-variant shadow-sm flex items-center gap-gutter-md"
                  >
                    <button
                      type="button"
                      onClick={() => toggleChecklistDone(item.id)}
                      aria-label={`標記${item.title}為${item.done ? '未完成' : '已完成'}`}
                      aria-pressed={item.done}
                      className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                        item.done
                          ? 'bg-light-secondary text-light-on-secondary'
                          : 'border-2 border-light-outline dark:border-dark-outline bg-transparent text-transparent hover:border-light-primary'
                      }`}
                    >
                      <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                        check
                      </span>
                    </button>

                    <div
                      onClick={() => handleOpenLinkedPlace(item.placeId)}
                      className={`flex items-center gap-gutter-md flex-1 min-w-0 ${
                        item.placeId ? 'cursor-pointer' : ''
                      }`}
                    >
                      <ResilientImage
                        src={item.image}
                        alt={item.title}
                        className="w-14 h-14 rounded-sm object-cover shrink-0"
                        fallbackLabel={item.title}
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-gutter-xs">
                          <span className={`px-gutter-xs py-0.5 rounded-sm ${badge.cls} font-label text-label-sm`}>
                            {badge.label}
                          </span>
                          <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant truncate">
                            {item.dayTag}
                          </span>
                        </div>
                        <h3
                          className={`font-title text-title-md mt-0.5 truncate ${
                            item.done
                              ? 'text-light-on-surface-variant dark:text-dark-on-surface-variant line-through'
                              : 'text-light-on-surface dark:text-dark-on-surface'
                          }`}
                        >
                          {item.title}
                        </h3>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => removeChecklistItem(item.id)}
                      aria-label={`移除${item.title}`}
                      className="w-8 h-8 rounded-full flex items-center justify-center text-light-outline hover:text-light-error hover:bg-light-error-container/30 transition-colors shrink-0"
                    >
                      <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                        delete_outline
                      </span>
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
