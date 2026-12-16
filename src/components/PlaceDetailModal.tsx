import { useState } from 'react';
import { useTravel } from '../context/TravelContext';
import { ResilientImage } from './ResilientImage';

export function PlaceDetailModal() {
  const {
    selectedPlace,
    closePlaceDetail,
    savedPlaceIds,
    toggleSavePlace,
    offlineSavedIds,
    toggleOfflineGuide,
    addItineraryItem,
    setActiveTab,
    setSelectedPlanDay,
  } = useTravel();

  const [selectedDay, setSelectedDay] = useState(15);

  if (!selectedPlace) return null;

  const isSaved = savedPlaceIds.includes(selectedPlace.id);
  const isOffline = offlineSavedIds.includes(selectedPlace.id);

  const handleAddToItinerary = () => {
    addItineraryItem({
      day: selectedDay,
      type: 'activity',
      time: '10:00 安排',
      title: selectedPlace.title,
      note: `${selectedPlace.subtitle} · ${selectedPlace.priceLabel}`,
    });
    setSelectedPlanDay(selectedDay);
    closePlaceDetail();
    setActiveTab('profile');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="place-detail-title"
      onClick={closePlaceDetail}
      className="fixed inset-0 z-50 bg-dark-surface/65 backdrop-blur-sm flex items-end md:items-center justify-center p-0 md:p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg bg-light-surface-container-lowest dark:bg-dark-surface-container-low rounded-t-xl md:rounded-xl overflow-hidden shadow-xl max-h-[90vh] flex flex-col"
      >
        {/* Top Cover Image */}
        <div className="relative h-52 sm:h-60 shrink-0 bg-light-surface-container">
          <ResilientImage
            src={selectedPlace.image}
            alt={selectedPlace.imageAlt}
            className="w-full h-full object-cover"
            fallbackLabel={selectedPlace.title}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-dark-surface/85 via-dark-surface/20 to-transparent" />
          <button
            type="button"
            onClick={closePlaceDetail}
            aria-label="關閉詳情"
            className="absolute top-3 right-3 w-10 h-10 rounded-full bg-dark-surface/60 text-light-on-primary flex items-center justify-center hover:bg-dark-surface/80 transition-colors"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              close
            </span>
          </button>
          <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between gap-2">
            <div>
              <span className="inline-block px-gutter-sm py-0.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm mb-1">
                {selectedPlace.badgeLabel}
              </span>
              <h2 id="place-detail-title" className="font-headline text-headline-lg text-light-on-primary">
                {selectedPlace.title}
              </h2>
            </div>
            <span className="font-mono text-title-md text-light-tertiary-container tabular-nums shrink-0">
              {selectedPlace.rating.toFixed(1)} ★
            </span>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="p-gutter-lg md:p-6 overflow-y-auto flex-1 flex flex-col gap-gutter-md">
          <div className="grid grid-cols-2 gap-gutter-sm bg-light-surface-container-low dark:bg-dark-surface-container p-gutter-md rounded-md">
            <div>
              <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant block">
                參考費用
              </span>
              <span className="font-mono text-body-md text-light-primary dark:text-dark-primary tabular-nums">
                {selectedPlace.priceLabel}
              </span>
            </div>
            <div>
              <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant block">
                建議時長
              </span>
              <span className="font-mono text-body-md text-light-on-surface dark:text-dark-on-surface">
                {selectedPlace.durationLabel}
              </span>
            </div>
            <div className="col-span-2 pt-1 border-t border-light-outline-variant/50 dark:border-dark-outline-variant/50">
              <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant block">
                地點與時間
              </span>
              <p className="font-body text-body-sm text-light-on-surface dark:text-dark-on-surface mt-0.5">
                {selectedPlace.location} · {selectedPlace.openHours}
              </p>
            </div>
          </div>

          <div>
            <h3 className="font-headline text-title-md text-light-on-surface dark:text-dark-on-surface mb-1">
              景點特色
            </h3>
            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant leading-relaxed">
              {selectedPlace.description}
            </p>
          </div>

          <div>
            <h3 className="font-headline text-title-md text-light-on-surface dark:text-dark-on-surface mb-1.5">
              必玩亮點
            </h3>
            <ul className="flex flex-col gap-1.5">
              {selectedPlace.highlights.map((hl, idx) => (
                <li key={idx} className="flex items-start gap-2 font-body text-body-sm text-light-on-surface dark:text-dark-on-surface">
                  <span className="material-symbols-outlined text-light-secondary dark:text-dark-secondary text-body-md shrink-0 mt-0.5" aria-hidden="true">
                    check_circle
                  </span>
                  <span>{hl}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-gutter-md rounded-md bg-light-tertiary-container/45 dark:bg-dark-tertiary-container/25 border border-light-tertiary/20">
            <span className="font-label text-label-sm text-light-tertiary dark:text-dark-tertiary block mb-0.5">
              在地達人提醒
            </span>
            <p className="font-body text-body-sm text-light-on-surface dark:text-dark-on-surface">
              {selectedPlace.tips}
            </p>
          </div>

          {/* Add to Day Selector */}
          <div className="flex items-center justify-between gap-gutter-sm pt-2 border-t border-light-outline-variant/50 dark:border-dark-outline-variant/50">
            <label htmlFor="detail-day-select" className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              排入行程日期
            </label>
            <select
              id="detail-day-select"
              value={selectedDay}
              onChange={(e) => setSelectedDay(Number(e.target.value))}
              className="px-gutter-md py-1.5 rounded-sm bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant font-mono text-body-sm text-light-on-surface dark:text-dark-on-surface"
            >
              {[15, 16, 17, 18, 19].map((d) => (
                <option key={d} value={d}>
                  12月{d}日
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Sticky Bottom Action Bar */}
        <div className="p-gutter-md bg-light-surface-container-lowest dark:bg-dark-surface-container-low border-t border-light-outline-variant/60 dark:border-dark-outline-variant/60 flex items-center gap-gutter-sm">
          <button
            type="button"
            onClick={() => toggleSavePlace(selectedPlace)}
            aria-label={isSaved ? '取消收藏' : '加入收藏'}
            className={`w-11 h-11 rounded-full border flex items-center justify-center shrink-0 transition-colors ${
              isSaved
                ? 'border-accent-coral bg-accent-coral/10 text-accent-coral'
                : 'border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface'
            }`}
          >
            <span className={`material-symbols-outlined text-title-md ${isSaved ? 'filled' : ''}`} aria-hidden="true">
              favorite
            </span>
          </button>
          <button
            type="button"
            onClick={() => toggleOfflineGuide(selectedPlace.id)}
            aria-label={isOffline ? '已儲存離線攻略' : '下載離線攻略'}
            className={`w-11 h-11 rounded-full border flex items-center justify-center shrink-0 transition-colors ${
              isOffline
                ? 'border-light-secondary bg-light-secondary-container text-light-on-secondary-container'
                : 'border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface'
            }`}
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              {isOffline ? 'offline_pin' : 'download_for_offline'}
            </span>
          </button>
          <button
            type="button"
            onClick={handleAddToItinerary}
            className="flex-1 h-11 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:opacity-95 transition-opacity whitespace-nowrap"
          >
            加入 12月{selectedDay}日行程
          </button>
        </div>
      </div>
    </div>
  );
}
