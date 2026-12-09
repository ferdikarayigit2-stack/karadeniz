import { useEffect, useMemo, useRef, useState } from 'react';
import { Bookmark, ChevronDown, FileText, Menu } from 'lucide-react';
import { KARADENIZ_CITIES } from './data/karadenizCities';
import { CitySidebar, type RegionFilter } from './components/CitySidebar';
import { CityShowcase, type ContentTab } from './components/CityShowcase';
import {
  SavedItineraryDrawer,
  type SavedEntry,
} from './components/SavedItineraryDrawer';

const STORAGE_KEY = 'karadeniz_atlasi_saved_items_v1';

export default function App() {
  const [selectedCityId, setSelectedCityId] = useState<string>(
    KARADENIZ_CITIES[0].id
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [regionFilter, setRegionFilter] = useState<RegionFilter>('Tümü');
  const [activeTab, setActiveTab] = useState<ContentTab>('all');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSavedDrawerOpen, setIsSavedDrawerOpen] = useState(false);
  const [isExamsOpen, setIsExamsOpen] = useState(false);
  const mainScrollRef = useRef<HTMLDivElement>(null);
  const examsMenuRef = useRef<HTMLDivElement>(null);

  const [savedItems, setSavedItems] = useState<SavedEntry[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          return parsed;
        }
      }
    } catch {
      // ignore storage read error
    }
    return [];
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(savedItems));
    } catch {
      // ignore storage write error
    }
  }, [savedItems]);

  useEffect(() => {
    if (!isExamsOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsExamsOpen(false);
      }
    };
    const handleClickOutside = (e: MouseEvent) => {
      if (
        examsMenuRef.current &&
        !examsMenuRef.current.contains(e.target as Node)
      ) {
        setIsExamsOpen(false);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isExamsOpen]);

  const filteredCities = useMemo(() => {
    const query = searchQuery.trim().toLocaleLowerCase('tr-TR');
    return KARADENIZ_CITIES.filter((city) => {
      const matchesRegion =
        regionFilter === 'Tümü' || city.subRegion === regionFilter;
      if (!matchesRegion) return false;

      if (!query) return true;

      const matchesCity =
        city.name.toLocaleLowerCase('tr-TR').includes(query) ||
        city.plateCode.includes(query) ||
        city.subRegion.toLocaleLowerCase('tr-TR').includes(query);

      const matchesDish = city.yemekler.some((d) =>
        d.name.toLocaleLowerCase('tr-TR').includes(query)
      );

      const matchesPlace = city.gezilecekYerler.some((p) =>
        p.name.toLocaleLowerCase('tr-TR').includes(query)
      );

      return matchesCity || matchesDish || matchesPlace;
    });
  }, [searchQuery, regionFilter]);

  const selectedCityIndex = KARADENIZ_CITIES.findIndex(
    (c) => c.id === selectedCityId
  );
  const selectedCity =
    KARADENIZ_CITIES[selectedCityIndex >= 0 ? selectedCityIndex : 0];

  const prevCity =
    selectedCityIndex > 0 ? KARADENIZ_CITIES[selectedCityIndex - 1] : null;
  const nextCity =
    selectedCityIndex >= 0 && selectedCityIndex < KARADENIZ_CITIES.length - 1
      ? KARADENIZ_CITIES[selectedCityIndex + 1]
      : null;

  const savedIds = useMemo(
    () => new Set(savedItems.map((item) => item.id)),
    [savedItems]
  );

  const handleSelectCity = (cityId: string) => {
    setSelectedCityId(cityId);
    setActiveTab('all');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    mainScrollRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleSave = (entry: SavedEntry) => {
    setSavedItems((prev) => {
      const exists = prev.some((item) => item.id === entry.id);
      if (exists) {
        return prev.filter((item) => item.id !== entry.id);
      }
      return [...prev, entry];
    });
  };

  const handleRemoveSaved = (id: string) => {
    setSavedItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleClearSaved = () => {
    setSavedItems([]);
  };

  const handleQuickJump = (section: 'overview' | 'food' | 'places' | 'tip') => {
    if (section === 'food') {
      setActiveTab('all');
      setTimeout(() => {
        document
          .getElementById('yoresel-yemekler')
          ?.scrollIntoView({ behavior: 'smooth' });
      }, 20);
      return;
    }
    if (section === 'places') {
      setActiveTab('all');
      setTimeout(() => {
        document
          .getElementById('gezilecek-yerler')
          ?.scrollIntoView({ behavior: 'smooth' });
      }, 20);
      return;
    }
    if (section === 'tip') {
      document
        .getElementById('seyahat-notu')
        ?.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    document
      .getElementById('sehir-ozeti')
      ?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex bg-paper text-ink">
      {/* Left Sidebar Navigation */}
      <CitySidebar
        cities={filteredCities}
        selectedCityId={selectedCity.id}
        onSelectCity={handleSelectCity}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        regionFilter={regionFilter}
        onRegionFilterChange={setRegionFilter}
        isMobileOpen={isMobileMenuOpen}
        onCloseMobile={() => setIsMobileMenuOpen(false)}
      />

      {/* Right Main Content Column */}
      <div
        ref={mainScrollRef}
        className="flex-1 min-w-0 flex flex-col min-h-screen"
      >
        {/* Top Bar Contract: 3 clean zones separated by gap-8 */}
        <header className="sticky top-0 z-30 bg-paper/95 backdrop-blur-sm border-b border-hairline px-5 sm:px-8 lg:px-12 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Brand Title / Mobile Menu Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(true)}
              aria-label="Şehirler menüsünü aç"
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 -ml-2 rounded-lg text-ink hover:bg-black/5 focus-visible:outline-2 focus-visible:outline-forest"
            >
              <Menu className="w-5 h-5" />
            </button>
            <a
              href="#sehir-ozeti"
              onClick={(e) => {
                e.preventDefault();
                handleQuickJump('overview');
              }}
              className="font-serif text-lg font-semibold tracking-tight text-ink whitespace-nowrap shrink-0"
            >
              {selectedCity.name} Rehberi
            </a>
          </div>

          {/* Zone 2: Clean Single-Line Anchor Navigation */}
          <nav
            aria-label="Sayfa içi bölümler"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-ink-muted"
          >
            <button
              type="button"
              onClick={() => handleQuickJump('overview')}
              className="hover:text-ink hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Şehir Özeti
            </button>
            <button
              type="button"
              onClick={() => handleQuickJump('food')}
              className="hover:text-ink hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Yöresel Yemekler
            </button>
            <button
              type="button"
              onClick={() => handleQuickJump('places')}
              className="hover:text-ink hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Gezilecek Yerler
            </button>
            <button
              type="button"
              onClick={() => handleQuickJump('tip')}
              className="hover:text-ink hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Saha Notu
            </button>

            <div
              ref={examsMenuRef}
              className="relative shrink-0"
              onMouseEnter={() => setIsExamsOpen(true)}
              onMouseLeave={() => setIsExamsOpen(false)}
            >
              <button
                type="button"
                onClick={() => setIsExamsOpen((prev) => !prev)}
                aria-expanded={isExamsOpen}
                aria-haspopup="menu"
                className="inline-flex items-center gap-1 hover:text-ink hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-forest rounded"
              >
                <span>Sınavlar</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-150 ${
                    isExamsOpen ? 'rotate-180 text-ink' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              {isExamsOpen && (
                <div
                  role="menu"
                  aria-label="Sınavlar menüsü"
                  className="absolute left-0 top-full pt-2 z-40 min-w-[176px]"
                >
                  <div className="rounded-lg border border-hairline bg-white shadow-md py-1.5">
                    <a
                      role="menuitem"
                      href="./1sinav.docx"
                      onClick={() => setIsExamsOpen(false)}
                      className="flex items-center justify-between gap-3 px-4 py-2.5 text-sm font-medium text-ink hover:bg-paper-alt hover:text-forest transition-colors whitespace-nowrap"
                    >
                      <span>1. Sınav</span>
                      <FileText
                        className="w-3.5 h-3.5 text-ink-muted shrink-0"
                        aria-hidden="true"
                      />
                    </a>
                    <a
                      role="menuitem"
                      href="./2sinav.docx"
                      onClick={() => setIsExamsOpen(false)}
                      className="flex items-center justify-between gap-3 px-4 py-2.5 text-sm font-medium text-ink hover:bg-paper-alt hover:text-forest transition-colors whitespace-nowrap"
                    >
                      <span>2. Sınav</span>
                      <FileText
                        className="w-3.5 h-3.5 text-ink-muted shrink-0"
                        aria-hidden="true"
                      />
                    </a>
                  </div>
                </div>
              )}
            </div>
          </nav>

          {/* Zone 3: Single Primary Action */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={() => setIsSavedDrawerOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2 min-h-[40px] rounded-lg bg-forest text-paper text-xs font-medium hover:bg-forest-hover transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
            >
              <Bookmark className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="tabular-nums">
                Gezi Listem ({savedItems.length})
              </span>
            </button>
          </div>
        </header>

        {/* Main Showcase */}
        <main className="flex-1">
          <CityShowcase
            city={selectedCity}
            activeTab={activeTab}
            onTabChange={setActiveTab}
            savedIds={savedIds}
            onToggleSave={handleToggleSave}
            prevCity={prevCity}
            nextCity={nextCity}
            onSelectCity={handleSelectCity}
          />
        </main>

        {/* Clean Archival Footer */}
        <footer className="border-t border-hairline px-5 sm:px-8 lg:px-12 py-6 text-xs text-ink-muted flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <p>
            Karadeniz Atlası · Batı, Orta ve Doğu Karadeniz illeri kültür ve
            gastronomi rehberi
          </p>
          <p className="font-mono tabular-nums">
            12 İl · {KARADENIZ_CITIES.reduce((sum, c) => sum + c.yemekler.length, 0)} Lezzet ·{' '}
            {KARADENIZ_CITIES.reduce((sum, c) => sum + c.gezilecekYerler.length, 0)} Durak
          </p>
        </footer>
      </div>

      {/* Saved Itinerary Drawer */}
      <SavedItineraryDrawer
        isOpen={isSavedDrawerOpen}
        onClose={() => setIsSavedDrawerOpen(false)}
        items={savedItems}
        onRemoveItem={handleRemoveSaved}
        onClearAll={handleClearSaved}
        onNavigateToCity={handleSelectCity}
      />
    </div>
  );
}
