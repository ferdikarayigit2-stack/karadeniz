import { useState, useEffect } from 'react';
import { ArrowLeft, ArrowRight, Bookmark, Check } from 'lucide-react';
import type { DishItem, KaradenizCity, PlaceItem } from '../data/karadenizCities';
import { EditorialPlate } from './EditorialPlate';
import type { SavedEntry } from './SavedItineraryDrawer';

export type ContentTab = 'all' | 'food' | 'places';

interface CityShowcaseProps {
  city: KaradenizCity;
  activeTab: ContentTab;
  onTabChange: (tab: ContentTab) => void;
  savedIds: Set<string>;
  onToggleSave: (entry: SavedEntry) => void;
  prevCity: KaradenizCity | null;
  nextCity: KaradenizCity | null;
  onSelectCity: (cityId: string) => void;
}

function DishImage({ dish }: { dish: DishItem }) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [dish.image]);

  if (!dish.image || failed) {
    return null;
  }

  return (
    <div className="mb-5 overflow-hidden rounded-lg border border-hairline bg-paper-alt aspect-[4/3]">
      <img
        src={dish.image}
        alt={dish.imageAlt || dish.name}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className="h-full w-full object-cover"
      />
    </div>
  );
}

export function CityShowcase({
  city,
  activeTab,
  onTabChange,
  savedIds,
  onToggleSave,
  prevCity,
  nextCity,
  onSelectCity,
}: CityShowcaseProps) {
  const [heroImageError, setHeroImageError] = useState(false);

  useEffect(() => {
    setHeroImageError(false);
  }, [city.id]);

  const showFood = activeTab === 'all' || activeTab === 'food';
  const showPlaces = activeTab === 'all' || activeTab === 'places';

  const handleSaveDish = (dish: DishItem) => {
    onToggleSave({
      id: dish.id,
      type: 'dish',
      cityId: city.id,
      cityName: city.name,
      title: dish.name,
      subtitle: dish.category,
    });
  };

  const handleSavePlace = (place: PlaceItem) => {
    onToggleSave({
      id: place.id,
      type: 'place',
      cityId: city.id,
      cityName: city.name,
      title: place.name,
      subtitle: `${place.district} · ${place.category}`,
    });
  };

  return (
    <article className="mx-auto w-full max-w-[1160px] px-5 sm:px-8 lg:px-12 py-8 lg:py-12">
      {/* Editorial Hero Split */}
      <section id="sehir-ozeti" className="scroll-mt-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Narrative Column */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-mono text-ink-muted tabular-nums">
                <span>{city.subRegion}</span>
                <span aria-hidden="true">·</span>
                <span>Plaka {city.plateCode}</span>
                <span aria-hidden="true">·</span>
                <span>{city.coordinates}</span>
              </div>

              <h1
                className="mt-3 font-serif font-semibold text-ink tracking-tight leading-[1.08]"
                style={{
                  fontSize: 'clamp(2.5rem, 4.5vw, 3.75rem)',
                  textWrap: 'balance',
                }}
              >
                {city.name}
              </h1>

              <p
                className="mt-3 font-serif italic text-lg sm:text-xl text-ink-muted leading-relaxed max-w-2xl"
                style={{ textWrap: 'balance' }}
              >
                {city.tagline}
              </p>

              <div className="mt-6 pt-6 border-t border-hairline">
                <p className="text-[15px] sm:text-base text-ink/90 leading-[1.75] max-w-[68ch] first-letter:text-5xl first-letter:font-serif first-letter:font-semibold first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-none first-letter:text-forest">
                  {city.summary}
                </p>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-hairline flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-ink-muted">
              <span>
                <strong className="font-semibold text-ink">Mutfak Kimliği:</strong>{' '}
                {city.culinaryCharacter}
              </span>
            </div>
          </div>

          {/* Right Visual Anchor (Generated Photo or Archival Topographic Plate) */}
          <div className="lg:col-span-5 flex flex-col">
            {city.heroImage && !heroImageError ? (
              <figure className="h-full flex flex-col">
                <div className="relative flex-1 min-h-[260px] lg:min-h-[340px] overflow-hidden rounded-xl border border-hairline bg-paper-alt">
                  <img
                    src={city.heroImage}
                    alt={city.heroImageAlt || `${city.name} manzarası`}
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImageError(true)}
                    className="h-full w-full object-cover"
                  />
                  <div
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/50 via-black/15 to-transparent"
                    aria-hidden="true"
                  />
                </div>
                {city.heroCaption && (
                  <figcaption className="mt-2.5 text-xs font-serif italic text-ink-muted">
                    {city.heroCaption}
                  </figcaption>
                )}
              </figure>
            ) : (
              <EditorialPlate city={city} />
            )}
          </div>
        </div>

        {/* Full-Width 4-Column Operational Facts Strip */}
        <dl className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-px bg-hairline rounded-xl border border-hairline overflow-hidden">
          <div className="bg-white/90 p-4 sm:p-5">
            <dt className="text-[11px] font-mono uppercase tracking-wider text-ink-muted">
              İmza Lezzet
            </dt>
            <dd className="mt-1.5 font-serif text-base font-medium text-ink">
              {city.signatureDish}
            </dd>
          </div>
          <div className="bg-white/90 p-4 sm:p-5">
            <dt className="text-[11px] font-mono uppercase tracking-wider text-ink-muted">
              Başlıca Durak
            </dt>
            <dd className="mt-1.5 font-serif text-base font-medium text-ink">
              {city.topLandmark}
            </dd>
          </div>
          <div className="bg-white/90 p-4 sm:p-5">
            <dt className="text-[11px] font-mono uppercase tracking-wider text-ink-muted">
              İdeal Ziyaret
            </dt>
            <dd className="mt-1.5 text-sm font-medium text-ink tabular-nums">
              {city.bestSeason}
            </dd>
          </div>
          <div className="bg-white/90 p-4 sm:p-5">
            <dt className="text-[11px] font-mono uppercase tracking-wider text-ink-muted">
              Yükselti Profili
            </dt>
            <dd className="mt-1.5 text-sm font-mono font-medium text-ink tabular-nums">
              {city.elevationProfile}
            </dd>
          </div>
        </dl>
      </section>

      {/* Content Filter Tabs */}
      <div className="mt-10 flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-hairline">
        <div
          role="tablist"
          aria-label="Şehir içerik görünümü"
          className="inline-flex items-center gap-1 p-1 rounded-lg bg-paper-alt border border-hairline"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'all'}
            onClick={() => onTabChange('all')}
            className={`px-4 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-forest ${
              activeTab === 'all'
                ? 'bg-forest text-paper'
                : 'text-ink-muted hover:text-ink'
            }`}
          >
            Tümü ({city.yemekler.length + city.gezilecekYerler.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'food'}
            onClick={() => onTabChange('food')}
            className={`px-4 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-forest ${
              activeTab === 'food'
                ? 'bg-forest text-paper'
                : 'text-ink-muted hover:text-ink'
            }`}
          >
            Yöresel Yemekler ({city.yemekler.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'places'}
            onClick={() => onTabChange('places')}
            className={`px-4 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-forest ${
              activeTab === 'places'
                ? 'bg-forest text-paper'
                : 'text-ink-muted hover:text-ink'
            }`}
          >
            Gezilecek Yerler ({city.gezilecekYerler.length})
          </button>
        </div>

        <p className="text-xs text-ink-muted tabular-nums">
          {city.name} için {city.yemekler.length} yöresel yemek ve{' '}
          {city.gezilecekYerler.length} gezi durağı listeleniyor
        </p>
      </div>

      {/* Section 01: Yöresel Yemekler */}
      {showFood && (
        <section id="yoresel-yemekler" className="mt-10 scroll-mt-24">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
            <div>
              <p className="text-xs font-mono uppercase tracking-widest text-copper">
                01. Yöresel Mutfak
              </p>
              <h2 className="mt-1 font-serif text-2xl sm:text-3xl font-semibold text-ink">
                {city.name} Yöresel Yemekleri
              </h2>
            </div>
            <p className="text-xs text-ink-muted">
              Bölgeye özgü tarifler, temel malzemeler ve sunum gelenekleri
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {city.yemekler.map((dish, index) => {
              const isSaved = savedIds.has(dish.id);
              return (
                <div
                  key={dish.id}
                  className="bg-white border border-hairline rounded-xl p-6 flex flex-col justify-between transition-colors hover:border-ink/25"
                >
                  <div>
                    <DishImage dish={dish} />

                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2 text-xs text-ink-muted">
                        <span className="font-mono tabular-nums text-copper">
                          0{index + 1}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{dish.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{dish.timing}</span>
                      </div>
                    </div>

                    <h3 className="mt-2 font-serif text-xl font-semibold text-ink">
                      {dish.name}
                    </h3>

                    <p className="mt-2.5 text-sm text-ink/85 leading-relaxed">
                      {dish.description}
                    </p>

                    <div className="mt-4 pt-3 border-t border-hairline space-y-1.5 text-xs">
                      <p className="text-ink-muted leading-relaxed">
                        <span className="font-semibold text-ink">Temel Malzemeler: </span>
                        {dish.ingredients.join(' · ')}
                      </p>
                      <p className="text-ink-muted leading-relaxed">
                        <span className="font-semibold text-ink">Servis Notu: </span>
                        {dish.servingNote}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 pt-4 border-t border-hairline flex items-center justify-end">
                    <button
                      type="button"
                      onClick={() => handleSaveDish(dish)}
                      aria-pressed={isSaved}
                      className={`inline-flex items-center gap-2 px-4 py-2 min-h-[40px] rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-forest ${
                        isSaved
                          ? 'bg-forest text-paper hover:bg-forest-hover'
                          : 'bg-paper-alt text-ink hover:bg-[#E4E0D5]'
                      }`}
                    >
                      {isSaved ? (
                        <>
                          <Check className="w-3.5 h-3.5" aria-hidden="true" />
                          Listemde
                        </>
                      ) : (
                        <>
                          <Bookmark className="w-3.5 h-3.5" aria-hidden="true" />
                          Listeme Ekle
                        </>
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Section 02: Gezilecek Yerler */}
      {showPlaces && (
        <section id="gezilecek-yerler" className="mt-14 scroll-mt-24">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
            <div>
              <p className="text-xs font-mono uppercase tracking-widest text-forest">
                02. Gezi Durakları
              </p>
              <h2 className="mt-1 font-serif text-2xl sm:text-3xl font-semibold text-ink">
                {city.name} Gezilecek Yerler
              </h2>
            </div>
            <p className="text-xs text-ink-muted">
              Tarihi anıtlar, yaylalar, kanyonlar ve seyir noktaları
            </p>
          </div>

          <div className="divide-y divide-hairline border border-hairline rounded-xl bg-white overflow-hidden">
            {city.gezilecekYerler.map((place, index) => {
              const isSaved = savedIds.has(place.id);
              return (
                <div
                  key={place.id}
                  className="p-6 sm:p-7 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-start transition-colors hover:bg-paper/40"
                >
                  <div className="lg:col-span-8">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-ink-muted">
                      <span className="font-mono tabular-nums text-forest font-medium">
                        0{index + 1}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{place.district}</span>
                      <span aria-hidden="true">·</span>
                      <span>{place.category}</span>
                    </div>

                    <h3 className="mt-2 font-serif text-xl sm:text-2xl font-semibold text-ink">
                      {place.name}
                    </h3>

                    <p className="mt-2.5 text-sm sm:text-[15px] text-ink/85 leading-relaxed max-w-[66ch]">
                      {place.description}
                    </p>

                    <p className="mt-3 text-xs text-ink-muted">
                      <span className="font-semibold text-ink">Öne Çıkan Deneyim: </span>
                      {place.highlight}
                    </p>
                  </div>

                  <div className="lg:col-span-4 flex flex-col justify-between gap-4 lg:border-l lg:border-hairline lg:pl-6">
                    <dl className="grid grid-cols-2 lg:grid-cols-1 gap-3 text-xs">
                      <div>
                        <dt className="text-ink-muted">Ortalama Süre</dt>
                        <dd className="mt-0.5 font-medium text-ink tabular-nums">
                          {place.duration}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-ink-muted">İdeal Saat / Dönem</dt>
                        <dd className="mt-0.5 font-medium text-ink tabular-nums">
                          {place.bestTime}
                        </dd>
                      </div>
                    </dl>

                    <button
                      type="button"
                      onClick={() => handleSavePlace(place)}
                      aria-pressed={isSaved}
                      className={`inline-flex items-center justify-center gap-2 px-4 py-2 min-h-[40px] rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-forest ${
                        isSaved
                          ? 'bg-forest text-paper hover:bg-forest-hover'
                          : 'bg-paper-alt text-ink hover:bg-[#E4E0D5]'
                      }`}
                    >
                      {isSaved ? (
                        <>
                          <Check className="w-3.5 h-3.5" aria-hidden="true" />
                          Rotamda
                        </>
                      ) : (
                        <>
                          <Bookmark className="w-3.5 h-3.5" aria-hidden="true" />
                          Rotama Ekle
                        </>
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Travel Note Callout */}
      <section
        id="seyahat-notu"
        className="mt-12 rounded-xl border border-hairline bg-paper-alt p-6 sm:p-7 scroll-mt-24"
      >
        <p className="text-xs font-mono uppercase tracking-widest text-ink-muted">
          Saha Notu · {city.name}
        </p>
        <p className="mt-2 font-serif text-lg sm:text-xl text-ink leading-relaxed">
          {city.travelTip}
        </p>
      </section>

      {/* Previous / Next City Navigation */}
      <nav
        aria-label="Şehirler arası geçiş"
        className="mt-12 pt-8 border-t border-hairline grid grid-cols-1 sm:grid-cols-2 gap-4"
      >
        <div>
          {prevCity && (
            <button
              type="button"
              onClick={() => onSelectCity(prevCity.id)}
              className="w-full p-4 rounded-xl border border-hairline bg-white hover:border-forest/40 text-left transition-colors flex items-center gap-3 group focus-visible:outline-2 focus-visible:outline-forest"
            >
              <ArrowLeft
                className="w-4 h-4 text-ink-muted group-hover:text-forest transition-transform group-hover:-translate-x-0.5 shrink-0"
                aria-hidden="true"
              />
              <div className="min-w-0">
                <span className="block text-[11px] font-mono text-ink-muted uppercase">
                  Önceki Şehir · {prevCity.plateCode}
                </span>
                <span className="block font-serif text-lg font-medium text-ink truncate">
                  {prevCity.name}
                </span>
              </div>
            </button>
          )}
        </div>

        <div className="sm:text-right">
          {nextCity && (
            <button
              type="button"
              onClick={() => onSelectCity(nextCity.id)}
              className="w-full p-4 rounded-xl border border-hairline bg-white hover:border-forest/40 text-left sm:text-right transition-colors flex items-center justify-between sm:justify-end gap-3 group focus-visible:outline-2 focus-visible:outline-forest"
            >
              <div className="min-w-0">
                <span className="block text-[11px] font-mono text-ink-muted uppercase">
                  Sonraki Şehir · {nextCity.plateCode}
                </span>
                <span className="block font-serif text-lg font-medium text-ink truncate">
                  {nextCity.name}
                </span>
              </div>
              <ArrowRight
                className="w-4 h-4 text-ink-muted group-hover:text-forest transition-transform group-hover:translate-x-0.5 shrink-0"
                aria-hidden="true"
              />
            </button>
          )}
        </div>
      </nav>
    </article>
  );
}
