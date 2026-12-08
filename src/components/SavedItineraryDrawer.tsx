import { ArrowRight, Trash2, X } from 'lucide-react';

export interface SavedEntry {
  id: string;
  type: 'dish' | 'place';
  cityId: string;
  cityName: string;
  title: string;
  subtitle: string;
}

interface SavedItineraryDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: SavedEntry[];
  onRemoveItem: (id: string) => void;
  onClearAll: () => void;
  onNavigateToCity: (cityId: string) => void;
}

export function SavedItineraryDrawer({
  isOpen,
  onClose,
  items,
  onRemoveItem,
  onClearAll,
  onNavigateToCity,
}: SavedItineraryDrawerProps) {
  if (!isOpen) return null;

  const dishes = items.filter((item) => item.type === 'dish');
  const places = items.filter((item) => item.type === 'place');

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Kayıtlı Gezi ve Lezzet Listem"
    >
      <div
        className="fixed inset-0 bg-black/40 backdrop-blur-[1px]"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="relative z-10 w-full max-w-md h-full bg-paper border-l border-hairline shadow-2xl flex flex-col">
        <div className="px-6 py-5 border-b border-hairline flex items-center justify-between gap-4">
          <div>
            <h2 className="font-serif text-xl font-semibold text-ink">
              Gezi ve Lezzet Listem
            </h2>
            <p className="mt-0.5 text-xs text-ink-muted tabular-nums">
              {places.length} durak · {dishes.length} yöresel lezzet
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Listeyi kapat"
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg text-ink hover:bg-black/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
          {items.length === 0 ? (
            <div className="py-12 text-center">
              <p className="font-serif text-lg font-medium text-ink">
                Listeniz henüz boş
              </p>
              <p className="mt-2 text-sm text-ink-muted leading-relaxed">
                Şehirleri gezerken denemek istediğiniz yöresel yemekleri ve görmek
                istediğiniz yerleri listenize ekleyebilirsiniz.
              </p>
            </div>
          ) : (
            <>
              {places.length > 0 && (
                <section>
                  <h3 className="text-xs font-mono uppercase tracking-wider text-ink-muted pb-2 border-b border-hairline">
                    Gezilecek Yerler ({places.length})
                  </h3>
                  <ul className="divide-y divide-hairline">
                    {places.map((item) => (
                      <li
                        key={item.id}
                        className="py-3.5 flex items-start justify-between gap-3"
                      >
                        <button
                          type="button"
                          onClick={() => {
                            onNavigateToCity(item.cityId);
                            onClose();
                          }}
                          className="text-left group min-w-0 flex-1 focus-visible:outline-2 focus-visible:outline-forest rounded"
                        >
                          <p className="text-xs text-forest font-medium">
                            {item.cityName} · {item.subtitle}
                          </p>
                          <p className="mt-0.5 font-serif text-base font-medium text-ink group-hover:underline">
                            {item.title}
                          </p>
                        </button>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.id)}
                          aria-label={`${item.title} kaydını sil`}
                          className="inline-flex items-center justify-center w-10 h-10 rounded-lg text-ink-muted hover:text-ink hover:bg-black/5 shrink-0"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {dishes.length > 0 && (
                <section>
                  <h3 className="text-xs font-mono uppercase tracking-wider text-ink-muted pb-2 border-b border-hairline">
                    Tadılacak Lezzetler ({dishes.length})
                  </h3>
                  <ul className="divide-y divide-hairline">
                    {dishes.map((item) => (
                      <li
                        key={item.id}
                        className="py-3.5 flex items-start justify-between gap-3"
                      >
                        <button
                          type="button"
                          onClick={() => {
                            onNavigateToCity(item.cityId);
                            onClose();
                          }}
                          className="text-left group min-w-0 flex-1 focus-visible:outline-2 focus-visible:outline-forest rounded"
                        >
                          <p className="text-xs text-copper font-medium">
                            {item.cityName} · {item.subtitle}
                          </p>
                          <p className="mt-0.5 font-serif text-base font-medium text-ink group-hover:underline">
                            {item.title}
                          </p>
                        </button>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.id)}
                          aria-label={`${item.title} kaydını sil`}
                          className="inline-flex items-center justify-center w-10 h-10 rounded-lg text-ink-muted hover:text-ink hover:bg-black/5 shrink-0"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </li>
                    ))}
                  </ul>
                </section>
              )}
            </>
          )}
        </div>

        {items.length > 0 && (
          <div className="px-6 py-4 border-t border-hairline bg-paper-alt flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={onClearAll}
              className="px-4 py-2 text-xs font-medium text-ink-muted hover:text-ink transition-colors whitespace-nowrap"
            >
              Listeyi Temizle
            </button>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-forest text-paper text-xs font-medium hover:bg-forest-hover transition-colors whitespace-nowrap"
            >
              Keşfe Devam Et
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
