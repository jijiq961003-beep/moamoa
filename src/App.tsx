import { useCallback, useEffect, useState } from 'react';
import { Header } from './components/Header';
import { CALCULATORS, CalculatorTabs } from './components/CalculatorTabs';
import { SalaryCalculator } from './components/calculators/SalaryCalculator';
import { HolidayPayCalculator } from './components/calculators/HolidayPayCalculator';
import { SeveranceCalculator } from './components/calculators/SeveranceCalculator';
import { UnemploymentCalculator } from './components/calculators/UnemploymentCalculator';
import { LoanDsrCalculator } from './components/calculators/LoanDsrCalculator';
import { AcquisitionTaxCalculator } from './components/calculators/AcquisitionTaxCalculator';
import { AdSenseSlot } from './components/AdSenseSlot';
import { SavedHistory, type SavedRecord } from './components/SavedHistory';
import { ReferenceSection } from './components/ReferenceSection';
import { FaqAndAboutSection } from './components/FaqAndAboutSection';
import { Footer } from './components/Footer';
import { PolicyModal, type ModalTopic } from './components/PolicyModal';
import type { CalculatorId } from './utils/calculators';

const THEME_STORAGE_KEY = 'moacalc_theme';
const HISTORY_STORAGE_KEY = 'moacalc_history_v1';

const VALID_IDS: CalculatorId[] = [
  'salary',
  'holiday',
  'severance',
  'unemployment',
  'loan',
  'tax',
];

function getInitialCalculator(): CalculatorId {
  try {
    const hash = window.location.hash.replace('#', '') as CalculatorId;
    if (VALID_IDS.includes(hash)) return hash;
  } catch {
    // ignore
  }
  return 'salary';
}

function getInitialDark(): boolean {
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'dark') return true;
    if (saved === 'light') return false;
    return window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false;
  } catch {
    return false;
  }
}

function loadSavedHistory(): SavedRecord[] {
  try {
    const raw = localStorage.getItem(HISTORY_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [activeId, setActiveId] = useState<CalculatorId>(getInitialCalculator);
  const [isDark, setIsDark] = useState<boolean>(getInitialDark);
  const [history, setHistory] = useState<SavedRecord[]>(loadSavedHistory);
  const [modalTopic, setModalTopic] = useState<ModalTopic>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(THEME_STORAGE_KEY, isDark ? 'dark' : 'light');
    } catch {
      // ignore storage errors
    }
  }, [isDark]);

  useEffect(() => {
    try {
      localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(history));
    } catch {
      // ignore storage errors
    }
  }, [history]);

  const handleSelectCalculator = useCallback((id: CalculatorId) => {
    setActiveId(id);
    try {
      window.history.replaceState(null, '', `#${id}`);
    } catch {
      // ignore
    }
  }, []);

  const handleSaveRecord = useCallback(
    (title: string, summary: string, detail: string) => {
      const now = new Date();
      const timeText = `${now.getMonth() + 1}/${now.getDate()} ${String(
        now.getHours()
      ).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

      const entry: SavedRecord = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        title,
        summary,
        detail,
        createdAt: timeText,
      };
      setHistory((prev) => [entry, ...prev].slice(0, 12));
    },
    []
  );

  const handleDeleteRecord = useCallback((id: string) => {
    setHistory((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const handleClearAll = useCallback(() => {
    setHistory([]);
  }, []);

  const activeMeta = CALCULATORS.find((c) => c.id === activeId) ?? CALCULATORS[0];

  return (
    <div id="top" className="min-h-screen flex flex-col bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <Header
        isDark={isDark}
        onToggleTheme={() => setIsDark((d) => !d)}
      />

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6 sm:py-8 space-y-8">
        {/* Hero / Active Calculator Heading */}
        <section className="space-y-2">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
            <span>급여·세무·부동산·대출 통합 계산</span>
            <span aria-hidden="true">·</span>
            <span>브라우저 내 즉시 산출</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-slate-50 text-balance">
            {activeMeta.label} 계산기
          </h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-2xl">
            {activeMeta.description}
          </p>
        </section>

        {/* Top AdSense Banner Slot */}
        <AdSenseSlot
          slotId={import.meta.env.VITE_ADSENSE_SLOT_TOP as string | undefined}
          positionLabel="상단 반응형 배너"
        />

        {/* Calculator Switcher & Active Panel */}
        <section id="calculators" className="space-y-5">
          <CalculatorTabs
            activeId={activeId}
            onSelect={handleSelectCalculator}
          />

          <div
            role="tabpanel"
            id={`panel-${activeId}`}
            aria-labelledby={`tab-${activeId}`}
          >
            {activeId === 'salary' && <SalaryCalculator onSave={handleSaveRecord} />}
            {activeId === 'holiday' && (
              <HolidayPayCalculator onSave={handleSaveRecord} />
            )}
            {activeId === 'severance' && (
              <SeveranceCalculator onSave={handleSaveRecord} />
            )}
            {activeId === 'unemployment' && (
              <UnemploymentCalculator onSave={handleSaveRecord} />
            )}
            {activeId === 'loan' && <LoanDsrCalculator onSave={handleSaveRecord} />}
            {activeId === 'tax' && (
              <AcquisitionTaxCalculator onSave={handleSaveRecord} />
            )}
          </div>
        </section>

        {/* Mid-page AdSense Slot */}
        <AdSenseSlot
          slotId={import.meta.env.VITE_ADSENSE_SLOT_MID as string | undefined}
          positionLabel="중단 콘텐츠 배너"
        />

        {/* Saved Calculation History */}
        <SavedHistory
          records={history}
          onDelete={handleDeleteRecord}
          onClearAll={handleClearAll}
        />

        {/* Statutory Rates & Guide Content for SEO & AdSense Approval */}
        <ReferenceSection />

        {/* FAQ & Editorial Transparency Section */}
        <FaqAndAboutSection onOpenPolicy={setModalTopic} />

        {/* Bottom AdSense Slot */}
        <AdSenseSlot
          slotId={import.meta.env.VITE_ADSENSE_SLOT_BOTTOM as string | undefined}
          positionLabel="하단 반응형 배너"
        />
      </main>

      <Footer
        onSelectCalculator={handleSelectCalculator}
        onOpenPolicy={setModalTopic}
      />

      <PolicyModal topic={modalTopic} onClose={() => setModalTopic(null)} />
    </div>
  );
}
