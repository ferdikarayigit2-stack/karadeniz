import { ArrowUpRight, Box, Camera, FileText, Search, X } from 'lucide-react';
import type { KaradenizCity, SubRegion } from '../data/karadenizCities';

export type RegionFilter = 'Tümü' | SubRegion;

interface CitySidebarProps {
  cities: KaradenizCity[];
  selectedCityId: string;
  onSelectCity: (cityId: string) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  regionFilter: RegionFilter;
  onRegionFilterChange: (region: RegionFilter) => void;
  isMobileOpen: boolean;
  onCloseMobile: () => void;
}

const REGION_OPTIONS: { label: string; value: RegionFilter }[] = [
  { label: 'Tümü', value: 'Tümü' },
  { label: 'Doğu', value: 'Doğu Karadeniz' },
  { label: 'Orta', value: 'Orta Karadeniz' },
  { label: 'Batı', value: 'Batı Karadeniz' },
];

export function CitySidebar({
  cities,
  selectedCityId,
  onSelectCity,
  searchQuery,
  onSearchChange,
  regionFilter,
  onRegionFilterChange,
  isMobileOpen,
  onCloseMobile,
}: CitySidebarProps) {
  const sidebarContent = (
    <div className="flex h-full flex-col bg-paper-alt border-r border-hairline">
      {/* Masthead */}
      <div className="px-6 pt-6 pb-5 border-b border-hairline flex items-start justify-between gap-3">
        <div>
          <p className="font-serif text-2xl font-semibold tracking-tight text-ink">
            Karadeniz Atlası
          </p>
          <p className="mt-1 text-xs text-ink-muted">
            12 İl · Yöresel Mutfak ve Gezi Rehberi
          </p>
        </div>
        <button
          type="button"
          onClick={onCloseMobile}
          aria-label="Menüyü kapat"
          className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg text-ink hover:bg-black/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Search & Region Filter */}
      <div className="px-5 py-4 space-y-3 border-b border-hairline">
        <div className="relative">
          <Search
            className="w-4 h-4 text-ink-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Şehir, yemek veya yer ara..."
            aria-label="Şehir, yemek veya yer ara"
            className="w-full h-10 pl-9 pr-3 rounded-lg bg-white border border-hairline text-sm text-ink placeholder:text-ink-muted/70 focus:outline-none focus:border-forest transition-colors"
          />
        </div>

        <div
          role="group"
          aria-label="Bölge filtresi"
          className="grid grid-cols-4 gap-1 p-1 rounded-lg bg-[#E4E0D5]"
        >
          {REGION_OPTIONS.map((option) => {
            const isActive = regionFilter === option.value;
            return (
              <button
                key={option.value}
                type="button"
                onClick={() => onRegionFilterChange(option.value)}
                className={`h-8 px-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-forest ${
                  isActive
                    ? 'bg-white text-ink shadow-xs'
                    : 'text-ink-muted hover:text-ink'
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* City Navigation Menu */}
      <nav
        aria-label="Karadeniz şehirleri menüsü"
        className="flex-1 overflow-y-auto px-3 py-3 space-y-1"
      >
        <div className="px-3 pb-2 flex items-center justify-between text-[11px] font-mono uppercase tracking-wider text-ink-muted">
          <span>Şehirler</span>
          <span className="tabular-nums">{cities.length} İl</span>
        </div>

        {cities.length === 0 ? (
          <div className="px-3 py-8 text-center">
            <p className="text-sm font-medium text-ink">Eşleşen şehir bulunamadı</p>
            <p className="mt-1 text-xs text-ink-muted">
              Arama terimini değiştirin veya filtreyi sıfırlayın.
            </p>
            <button
              type="button"
              onClick={() => {
                onSearchChange('');
                onRegionFilterChange('Tümü');
              }}
              className="mt-3 px-4 py-2 text-xs font-medium rounded-lg bg-forest text-paper hover:bg-forest-hover transition-colors whitespace-nowrap"
            >
              Filtreleri Temizle
            </button>
          </div>
        ) : (
          <ul className="space-y-1">
            {cities.map((city) => {
              const isSelected = city.id === selectedCityId;
              return (
                <li key={city.id}>
                  <button
                    type="button"
                    onClick={() => {
                      onSelectCity(city.id);
                      onCloseMobile();
                    }}
                    aria-current={isSelected ? 'page' : undefined}
                    className={`w-full min-h-[48px] px-3 py-2.5 rounded-lg flex items-center justify-between gap-3 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest ${
                      isSelected
                        ? 'bg-forest text-paper'
                        : 'text-ink hover:bg-[#E5E1D7]'
                    }`}
                  >
                    <div className="min-w-0 flex items-center gap-3">
                      <span
                        className={`font-mono text-xs tabular-nums shrink-0 ${
                          isSelected ? 'text-paper/75' : 'text-ink-muted'
                        }`}
                      >
                        {city.plateCode}
                      </span>
                      <div className="min-w-0">
                        <span className="block text-sm font-semibold truncate">
                          {city.name}
                        </span>
                        <span
                          className={`block text-[11px] truncate ${
                            isSelected ? 'text-paper/75' : 'text-ink-muted'
                          }`}
                        >
                          {city.subRegion}
                        </span>
                      </div>
                    </div>
                    <span
                      className={`text-[11px] font-mono tabular-nums shrink-0 ${
                        isSelected ? 'text-paper/80' : 'text-ink-muted'
                      }`}
                    >
                      {city.yemekler.length + city.gezilecekYerler.length}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        )}

        <div className="mt-3 pt-3 border-t border-hairline">
          <p className="px-3 pb-1.5 text-[11px] font-mono uppercase tracking-wider text-ink-muted">
            Oyunlar
          </p>
          <div className="space-y-1.5">
            <a
              href="./oyun.html"
              onClick={onCloseMobile}
              className="w-full min-h-[48px] px-3 py-2.5 rounded-lg flex items-center justify-between gap-3 text-left text-ink bg-white/75 border border-hairline hover:border-forest hover:bg-white transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
            >
              <div className="min-w-0 flex items-center gap-3">
                <Box className="w-4 h-4 text-forest shrink-0" aria-hidden="true" />
                <div className="min-w-0">
                  <span className="block text-sm font-semibold truncate">
                    Küp Oyunu
                  </span>
                  <span className="block text-[11px] text-ink-muted truncate">
                    Küp Kulesi Bulmacası
                  </span>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-ink-muted shrink-0" aria-hidden="true" />
            </a>

            <a
              href="./kameraoyunu.html"
              onClick={onCloseMobile}
              className="w-full min-h-[48px] px-3 py-2.5 rounded-lg flex items-center justify-between gap-3 text-left text-ink bg-white/75 border border-hairline hover:border-forest hover:bg-white transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
            >
              <div className="min-w-0 flex items-center gap-3">
                <Camera className="w-4 h-4 text-forest shrink-0" aria-hidden="true" />
                <div className="min-w-0">
                  <span className="block text-sm font-semibold truncate">
                    Kamera Oyunu
                  </span>
                  <span className="block text-[11px] text-ink-muted truncate">
                    Etkileşimli Kamera Oyunu
                  </span>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-ink-muted shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="md:hidden mt-3 pt-3 border-t border-hairline">
          <p className="px-3 pb-1.5 text-[11px] font-mono uppercase tracking-wider text-ink-muted">
            Sınavlar
          </p>
          <div className="space-y-1">
            <a
              href="./1sinav.docx"
              onClick={onCloseMobile}
              className="w-full min-h-[44px] px-3 py-2 rounded-lg flex items-center justify-between gap-3 text-sm font-medium text-ink bg-white/75 border border-hairline hover:border-forest hover:bg-white transition-colors"
            >
              <span>1. Sınav</span>
              <FileText className="w-4 h-4 text-ink-muted shrink-0" aria-hidden="true" />
            </a>
            <a
              href="./2sinav.docx"
              onClick={onCloseMobile}
              className="w-full min-h-[44px] px-3 py-2 rounded-lg flex items-center justify-between gap-3 text-sm font-medium text-ink bg-white/75 border border-hairline hover:border-forest hover:bg-white transition-colors"
            >
              <span>2. Sınav</span>
              <FileText className="w-4 h-4 text-ink-muted shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>
      </nav>

      {/* Quiet Editorial Footer inside Sidebar */}
      <div className="px-6 py-4 border-t border-hairline text-xs text-ink-muted">
        Bir şehir seçerek yöresel yemeklerini ve gezilecek duraklarını inceleyin.
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop persistent left sidebar */}
      <aside className="hidden lg:block lg:w-72 xl:w-80 shrink-0 h-screen sticky top-0">
        {sidebarContent}
      </aside>

      {/* Mobile slide-over drawer */}
      {isMobileOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden flex"
          role="dialog"
          aria-modal="true"
          aria-label="Şehirler Menüsü"
        >
          <div
            className="fixed inset-0 bg-black/40 backdrop-blur-[1px]"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <aside className="relative z-10 w-[85vw] max-w-xs h-full shadow-xl">
            {sidebarContent}
          </aside>
        </div>
      )}
    </>
  );
}
