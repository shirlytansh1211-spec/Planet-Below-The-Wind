import { SERVICE_DATA } from '../data/sabahData';
import { useTravel } from '../context/TravelContext';

export function ServiceSheetModal() {
  const { activeService, closeService, addItineraryItem, setSelectedPlanDay, setActiveTab } = useTravel();

  if (!activeService) return null;
  const service = SERVICE_DATA[activeService];
  if (!service) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="service-sheet-title"
      onClick={closeService}
      className="fixed inset-0 z-50 bg-dark-surface/60 backdrop-blur-sm flex items-end md:items-center justify-center p-0 md:p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg bg-light-surface-container-lowest dark:bg-dark-surface-container-low rounded-t-xl md:rounded-xl p-gutter-lg md:p-6 flex flex-col gap-gutter-md shadow-xl max-h-[85vh]"
      >
        <div className="flex items-center justify-between pb-gutter-sm border-b border-light-outline-variant/60 dark:border-dark-outline-variant/60">
          <div className="flex items-center gap-gutter-sm">
            <span className="w-10 h-10 rounded-md bg-light-primary text-light-on-primary flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                {service.icon}
              </span>
            </span>
            <div>
              <h2 id="service-sheet-title" className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
                {service.title}
              </h2>
              <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                {service.subtitle}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={closeService}
            aria-label="關閉"
            className="w-9 h-9 rounded-full bg-light-surface-container dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface flex items-center justify-center"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <div className="overflow-y-auto flex flex-col gap-gutter-sm pr-1">
          {service.items.map((item) => (
            <div
              key={item.id}
              className="p-gutter-md rounded-md bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant/60 dark:border-dark-outline-variant/60 flex flex-col gap-gutter-xs"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="px-gutter-sm py-0.5 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm">
                  {item.tag}
                </span>
                <span className="font-mono text-mono-sm text-light-primary dark:text-dark-primary tabular-nums">
                  {item.price}
                </span>
              </div>
              <h3 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface mt-0.5">
                {item.name}
              </h3>
              <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                {item.meta}
              </p>
              <p className="font-body text-body-sm text-light-on-surface dark:text-dark-on-surface mt-0.5 leading-relaxed">
                {item.desc}
              </p>
              <div className="flex justify-end pt-2">
                <button
                  type="button"
                  onClick={() => {
                    addItineraryItem({
                      day: item.daySuggestion,
                      type: item.type,
                      time: item.type === 'hotel' ? '14:00 入住' : '10:00 安排',
                      title: item.name,
                      note: `${item.meta} · ${item.price}`,
                    });
                    setSelectedPlanDay(item.daySuggestion);
                    closeService();
                    setActiveTab('profile');
                  }}
                  className="inline-flex items-center gap-1 px-gutter-md py-1.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm hover:opacity-95 transition-opacity"
                >
                  <span className="material-symbols-outlined text-body-sm" aria-hidden="true">
                    event_available
                  </span>
                  加入 12月{item.daySuggestion}日行程
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
