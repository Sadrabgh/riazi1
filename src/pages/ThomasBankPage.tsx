import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  Circle,
  Eye,
  HelpCircle,
  Layers,
  Lightbulb,
  X,
} from 'lucide-react';
import type { ChapterData, ThemeMode, ThomasProblem } from '../types';
import { getChapterPalette } from '../utils/themePalette';
import { MathFormula, RichMathText } from '../components/ui/MathText';
import { ConfirmResetButton } from '../components/ui/ConfirmResetButton';
import { THOMAS_SUPPLEMENT_NOTES } from '../data/thomas';

interface ThomasBankPageProps {
  chapters: ChapterData[];
  problems: ThomasProblem[];
  solvedIds: string[];
  theme: ThemeMode;
  initialChapterId?: string;
  initialStepId?: string;
  onToggleSolved: (id: string) => void;
  onResetChapter: (problemsInChapter: ThomasProblem[]) => void;
  onResetAll: () => void;
  onBackHome: () => void;
  onOpenChapterStep: (chapterId: string, stepIndex: number) => void;
}

function ThomasProblemCard({
  problem,
  accent,
  accentSolid,
  accentSoft,
  onAccent,
  solved,
  onToggleSolved,
}: {
  problem: ThomasProblem;
  accent: string;
  accentSolid: string;
  accentSoft: string;
  onAccent: string;
  solved: boolean;
  onToggleSolved: () => void;
}) {
  const [revealedCount, setRevealedCount] = useState(0);
  const [showHint, setShowHint] = useState(false);

  const allRevealed = revealedCount >= problem.steps.length;

  const diffStyles: Record<ThomasProblem['difficulty'], { bg: string; color: string }> = {
    پایه: { bg: 'var(--success-bg)', color: 'var(--success-text)' },
    امتحانی: { bg: 'var(--warn-bg)', color: 'var(--warn-text)' },
    چالشی: { bg: 'var(--danger-bg)', color: 'var(--danger-text)' },
  };

  return (
    <motion.div
      layout="position"
      className="surface-card rounded-2xl p-4 sm:p-6 transition-all"
      style={{ borderColor: solved ? 'var(--success-border)' : 'var(--border-subtle)' }}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          <span
            className="inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-bold"
            style={{ backgroundColor: accentSoft, color: accent }}
          >
            فصل {problem.chapterNumber} • سوال {problem.number}
          </span>
          <span
            className="inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-medium"
            style={diffStyles[problem.difficulty]}
          >
            {problem.difficulty}
          </span>
          <span
            className="inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-medium"
            style={{
              backgroundColor: 'var(--bg-subtle)',
              color: 'var(--text-muted)',
              border: '1px solid var(--border-subtle)',
            }}
          >
            {problem.sectionRef}
          </span>
        </div>

        <div className="no-print flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setShowHint((v) => !v)}
            className="inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1.5 rounded-xl transition-colors cursor-pointer"
            style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--text-secondary)' }}
          >
            <HelpCircle className="w-3.5 h-3.5" />
            <span>{showHint ? 'بستن راهنما' : 'راهنما'}</span>
          </button>

          <motion.button
            type="button"
            whileTap={{ scale: 0.96 }}
            onClick={onToggleSolved}
            className="inline-flex items-center gap-1 px-2.5 sm:px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer"
            style={{
              backgroundColor: solved ? 'var(--success-bg)' : 'var(--bg-subtle)',
              color: solved ? 'var(--success-text)' : 'var(--text-secondary)',
              border: solved ? '1px solid var(--success-border)' : '1px solid transparent',
            }}
          >
            {solved ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Circle className="w-3.5 h-3.5" />}
            <span>{solved ? 'حل شد' : 'حل کردم'}</span>
          </motion.button>
        </div>
      </div>

      <p className="text-[14.5px] sm:text-[15.5px] leading-8 font-medium mb-2" style={{ color: 'var(--text-primary)' }}>
        <RichMathText text={problem.question} />
      </p>

      {problem.questionLatex && (
        <div className="math-scroll-box math-tray rounded-xl px-3.5 py-2.5 my-2.5">
          <MathFormula latex={problem.questionLatex} />
        </div>
      )}

      <AnimatePresence initial={false}>
        {showHint && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div
              className="rounded-xl p-3.5 my-3 text-xs sm:text-sm leading-7 flex items-start gap-2"
              style={{
                backgroundColor: 'var(--warn-bg)',
                border: '1px solid var(--warn-border)',
                color: 'var(--warn-text)',
              }}
            >
              <Lightbulb className="w-4 h-4 shrink-0 mt-1" />
              <span>
                <RichMathText text={problem.hint} />
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="space-y-2.5 mt-3.5">
        <AnimatePresence initial={false}>
          {problem.steps.slice(0, revealedCount).map((st, idx) => (
            <motion.div
              key={`${problem.id}-st-${idx}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="rounded-xl p-3.5 sm:p-4"
              style={{
                backgroundColor: 'var(--bg-recessed)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              <div className="flex items-center gap-2 mb-1">
                <span
                  className="w-5 h-5 rounded-full text-[11px] font-bold inline-flex items-center justify-center shrink-0"
                  style={{ backgroundColor: accentSolid, color: onAccent }}
                >
                  {idx + 1}
                </span>
                <span className="text-xs font-bold" style={{ color: accent }}>
                  {st.label}
                </span>
              </div>
              <p className="text-xs sm:text-sm leading-7 m-0" style={{ color: 'var(--text-secondary)' }}>
                <RichMathText text={st.text} />
              </p>
              {st.latex && (
                <div className="math-scroll-box mt-2 pt-2 border-t" style={{ borderColor: 'var(--border-subtle)' }}>
                  <MathFormula latex={st.latex} />
                </div>
              )}
            </motion.div>
          ))}
        </AnimatePresence>

        {allRevealed && (
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="math-scroll-box rounded-xl p-3.5 sm:p-4"
            style={{
              backgroundColor: 'var(--success-bg)',
              border: '1px solid var(--success-border)',
            }}
          >
            <div className="text-xs font-bold mb-1" style={{ color: 'var(--success-text)' }}>
              پاسخ نهایی
            </div>
            <MathFormula latex={problem.answerLatex} />
          </motion.div>
        )}
      </div>

      <div className="no-print flex flex-wrap items-center gap-2 mt-4 pt-3 border-t" style={{ borderColor: 'var(--border-subtle)' }}>
        {!allRevealed ? (
          <>
            <motion.button
              type="button"
              whileTap={{ scale: 0.98 }}
              onClick={() => setRevealedCount((c) => Math.min(problem.steps.length, c + 1))}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold cursor-pointer"
              style={{ backgroundColor: accentSolid, color: onAccent }}
            >
              <Eye className="w-4 h-4" />
              {revealedCount === 0
                ? problem.steps.length === 1
                  ? 'نمایش راه‌حل کامل'
                  : `شروع حل گام‌به‌گام (${problem.steps.length} مرحله)`
                : `مرحله ${revealedCount + 1} از ${problem.steps.length}`}
            </motion.button>
            {problem.steps.length > 1 && (
              <button
                type="button"
                onClick={() => setRevealedCount(problem.steps.length)}
                className="inline-flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-medium cursor-pointer"
                style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--text-secondary)' }}
              >
                نمایش کامل حل
              </button>
            )}
          </>
        ) : (
          <button
            type="button"
            onClick={() => setRevealedCount(0)}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-medium cursor-pointer"
            style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--text-muted)' }}
          >
            <ChevronDown className="w-3.5 h-3.5 rotate-180" />
            بستن راه‌حل
          </button>
        )}
      </div>
    </motion.div>
  );
}

export function ThomasBankPage({
  chapters,
  problems,
  solvedIds,
  theme,
  initialChapterId,
  initialStepId,
  onToggleSolved,
  onResetChapter,
  onResetAll,
  onBackHome,
  onOpenChapterStep,
}: ThomasBankPageProps) {
  const [selectedChapterId, setSelectedChapterId] = useState<string>(initialChapterId || 'all');
  const [selectedStepId, setSelectedStepId] = useState<string | null>(initialStepId || null);
  const [difficultyFilter, setDifficultyFilter] = useState<'all' | 'پایه' | 'امتحانی' | 'چالشی' | 'unsolved'>('all');
  const [listMode, setListMode] = useState(false);
  const [showSupplement, setShowSupplement] = useState(false);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [dir, setDir] = useState(1);

  useEffect(() => {
    setSelectedChapterId(initialChapterId || 'all');
    setSelectedStepId(initialStepId || null);
    setCurrentIdx(0);
  }, [initialChapterId, initialStepId]);

  const chapterScopedProblems = useMemo(() => {
    if (selectedChapterId === 'all') return problems;
    return problems.filter((p) => p.chapterId === selectedChapterId);
  }, [problems, selectedChapterId]);

  const filteredProblems = useMemo(() => {
    return chapterScopedProblems.filter((p) => {
      if (selectedStepId && p.stepId !== selectedStepId) return false;
      if (difficultyFilter === 'unsolved') return !solvedIds.includes(p.id);
      if (difficultyFilter !== 'all' && p.difficulty !== difficultyFilter) return false;
      return true;
    });
  }, [chapterScopedProblems, selectedStepId, difficultyFilter, solvedIds]);

  useEffect(() => {
    if (currentIdx >= filteredProblems.length && filteredProblems.length > 0) {
      setCurrentIdx(0);
    }
  }, [filteredProblems.length, currentIdx]);

  const activeStepInfo = useMemo(() => {
    if (!selectedStepId) return null;
    for (const ch of chapters) {
      const idx = ch.steps.findIndex((s) => s.id === selectedStepId);
      if (idx >= 0) return { chapter: ch, step: ch.steps[idx], stepIndex: idx };
    }
    return null;
  }, [chapters, selectedStepId]);

  const totalSolved = solvedIds.length;
  const scopedSolved = chapterScopedProblems.filter((p) => solvedIds.includes(p.id)).length;
  const scopedPercent =
    chapterScopedProblems.length > 0
      ? Math.round((scopedSolved / chapterScopedProblems.length) * 100)
      : 0;

  const currentChapterObj =
    selectedChapterId !== 'all' ? chapters.find((c) => c.id === selectedChapterId) ?? null : null;
  const activePalette = getChapterPalette(currentChapterObj?.number ?? 1, theme);

  const visibleSupplements = useMemo(() => {
    if (selectedChapterId === 'all') return THOMAS_SUPPLEMENT_NOTES;
    return THOMAS_SUPPLEMENT_NOTES.filter((n) => n.chapterId === selectedChapterId);
  }, [selectedChapterId]);

  const jumpTo = (idx: number) => {
    const safe = Math.min(Math.max(0, idx), filteredProblems.length - 1);
    setDir(safe >= currentIdx ? 1 : -1);
    setCurrentIdx(safe);
  };

  return (
    <div className="max-w-4xl mx-auto px-3.5 sm:px-6 py-6 sm:py-10">
      {/* Top Action Bar */}
      <div className="no-print flex flex-wrap items-center justify-between gap-2 mb-5">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium cursor-pointer"
          style={{ color: 'var(--text-muted)' }}
        >
          <ArrowRight className="w-4 h-4" />
          بازگشت به صفحه اصلی
        </button>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setListMode((v) => !v)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium cursor-pointer"
            style={{
              backgroundColor: listMode ? 'var(--brand-soft)' : 'var(--bg-subtle)',
              color: listMode ? 'var(--brand)' : 'var(--text-secondary)',
            }}
          >
            {listMode ? <BookOpen className="w-3.5 h-3.5" /> : <Layers className="w-3.5 h-3.5" />}
            <span>{listMode ? 'حالت دانه به دانه' : 'نمایش لیستی'}</span>
          </button>

          {selectedChapterId !== 'all' ? (
            <ConfirmResetButton
              label="ریست این فصل"
              confirmLabel="پاک شود؟"
              compact
              disabled={scopedSolved === 0}
              onConfirm={() => onResetChapter(chapterScopedProblems)}
            />
          ) : (
            <ConfirmResetButton
              label="ریست بانک توماس"
              confirmLabel="پاک کردن کل توماس؟"
              compact
              disabled={totalSolved === 0}
              onConfirm={onResetAll}
            />
          )}
        </div>
      </div>

      {/* Header Card */}
      <header className="surface-card rounded-2xl p-5 sm:p-6 mb-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h1 className="text-xl sm:text-2xl font-bold mb-1.5 m-0" style={{ color: 'var(--text-primary)' }}>
              بانک مسائل منتخب توماس (مطابق سرفصل ۷ فصل جزوه)
            </h1>
            <p className="text-xs sm:text-sm m-0 leading-7" style={{ color: 'var(--text-muted)' }}>
              {problems.length} مسئله غیرتکراری و امتحانی از حساب دیفرانسیل و انتگرال توماس با راهنما و راه‌حل گام‌به‌گام، بدون تغییر در مسیر سبک جزوه.
            </p>
          </div>
          <div
            className="rounded-xl px-3.5 py-2 text-center shrink-0"
            style={{ backgroundColor: 'var(--bg-subtle)' }}
          >
            <div className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
              حل‌شده ({selectedChapterId === 'all' ? 'کل بانک' : `فصل ${currentChapterObj?.number}`})
            </div>
            <div className="text-sm font-bold" style={{ color: activePalette.accent }}>
              {scopedSolved} از {chapterScopedProblems.length} ({scopedPercent}٪)
            </div>
          </div>
        </div>
      </header>

      {/* Chapter Filter Pills */}
      <div className="no-print flex flex-wrap gap-1.5 sm:gap-2 mb-4">
        <button
          type="button"
          onClick={() => {
            setSelectedChapterId('all');
            setSelectedStepId(null);
            setCurrentIdx(0);
          }}
          className="relative px-3.5 py-1.5 rounded-full text-xs font-bold cursor-pointer"
          style={{
            backgroundColor: selectedChapterId === 'all' ? 'transparent' : 'var(--bg-subtle)',
            color: selectedChapterId === 'all' ? 'var(--on-brand)' : 'var(--text-secondary)',
          }}
        >
          {selectedChapterId === 'all' && (
            <motion.span
              layoutId="th-ch-pill"
              className="absolute inset-0 rounded-full"
              style={{ backgroundColor: 'var(--brand-solid)' }}
              transition={{ type: 'spring', stiffness: 400, damping: 32 }}
            />
          )}
          <span className="relative z-10">همه فصل‌ها ({problems.length})</span>
        </button>

        {chapters.map((ch) => {
          const active = selectedChapterId === ch.id;
          const p = getChapterPalette(ch.number, theme);
          const count = problems.filter((item) => item.chapterId === ch.id).length;
          return (
            <button
              key={ch.id}
              type="button"
              onClick={() => {
                setSelectedChapterId(ch.id);
                setSelectedStepId(null);
                setCurrentIdx(0);
              }}
              className="relative px-3 py-1.5 rounded-full text-xs font-medium cursor-pointer"
              style={{
                backgroundColor: active ? 'transparent' : 'var(--bg-subtle)',
                color: active ? p.onAccent : 'var(--text-secondary)',
              }}
            >
              {active && (
                <motion.span
                  layoutId="th-ch-pill"
                  className="absolute inset-0 rounded-full"
                  style={{ backgroundColor: p.accentSolid }}
                  transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                />
              )}
              <span className="relative z-10">
                فصل {ch.number} ({count})
              </span>
            </button>
          );
        })}
      </div>

      {/* Active Step Filter Banner (when jumped from a specific step) */}
      {activeStepInfo && (
        <div
          className="no-print rounded-2xl px-4 py-2.5 mb-4 flex flex-wrap items-center justify-between gap-2 text-xs"
          style={{
            backgroundColor: activePalette.accentSoft,
            border: `1px solid ${activePalette.borderGlow}`,
          }}
        >
          <span className="font-medium" style={{ color: 'var(--text-primary)' }}>
            فیلتر روی گام {activeStepInfo.stepIndex + 1} فصل {activeStepInfo.chapter.number}:{' '}
            <strong style={{ color: activePalette.accent }}>{activeStepInfo.step.tag}</strong>
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onOpenChapterStep(activeStepInfo.chapter.id, activeStepInfo.stepIndex)}
              className="font-bold cursor-pointer underline"
              style={{ color: activePalette.accent }}
            >
              بازگشت به درسنامه این گام
            </button>
            <button
              type="button"
              onClick={() => setSelectedStepId(null)}
              className="inline-flex items-center gap-1 px-2 py-1 rounded-lg cursor-pointer"
              style={{ backgroundColor: 'var(--bg-surface)', color: 'var(--text-secondary)' }}
            >
              <X className="w-3 h-3" />
              نمایش کل فصل
            </button>
          </div>
        </div>
      )}

      {/* Supplemental Mini-Lessons for Extra Thomas Types (matches main lecture-note styling) */}
      {visibleSupplements.length > 0 && (
        <section className="no-print mb-5">
          <button
            type="button"
            onClick={() => setShowSupplement((v) => !v)}
            className="w-full surface-card rounded-2xl px-4 py-3 flex items-center justify-between gap-2 text-right cursor-pointer"
          >
            <div className="flex items-center gap-2">
              <BookOpen className="w-4 h-4 shrink-0" style={{ color: activePalette.accent }} />
              <span className="text-xs sm:text-sm font-bold" style={{ color: 'var(--text-primary)' }}>
                درسنامه تکمیلی تیپ‌های اضافی توماس ({visibleSupplements.length} مبحث کوتاه)
              </span>
            </div>
            <ChevronDown
              className={`w-4 h-4 shrink-0 transition-transform ${showSupplement ? 'rotate-180' : ''}`}
              style={{ color: 'var(--text-muted)' }}
            />
          </button>

          <AnimatePresence initial={false}>
            {showSupplement && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden"
              >
                <div className="space-y-4 pt-3">
                  {visibleSupplements.map((note) => {
                    const chObj = chapters.find((c) => c.id === note.chapterId);
                    const np = getChapterPalette(chObj?.number ?? 1, theme);
                    return (
                      <div key={note.id} className="surface-card rounded-2xl p-4 sm:p-6 space-y-4 relative overflow-hidden">
                        <div className="absolute top-0 bottom-0 right-0 w-1.5" style={{ backgroundColor: np.accent }} />
                        <div className="pr-3 space-y-3">
                          <div className="flex flex-wrap items-center gap-2">
                            {chObj && (
                              <span
                                className="px-2.5 py-0.5 rounded-full text-[11px] font-bold"
                                style={{ backgroundColor: np.accentSoft, color: np.accent }}
                              >
                                فصل {chObj.number}
                              </span>
                            )}
                            <h2 className="text-sm sm:text-base font-bold m-0" style={{ color: 'var(--text-primary)' }}>
                              {note.title}
                            </h2>
                          </div>

                          <div className="space-y-2.5">
                            {note.intuition.split('\n\n').map((para, idx) => (
                              <p key={idx} className="lesson-prose m-0 text-xs sm:text-sm">
                                <RichMathText text={para} />
                              </p>
                            ))}
                          </div>

                          <div className="space-y-2.5">
                            {note.formulas.map((f, idx) => (
                              <div
                                key={idx}
                                className="rounded-xl p-3.5"
                                style={{ backgroundColor: 'var(--bg-recessed)', border: '1px solid var(--border-subtle)' }}
                              >
                                <div className="text-xs font-bold mb-2" style={{ color: np.accent }}>
                                  {f.title}
                                </div>
                                <div className="math-scroll-box math-tray rounded-lg px-3 py-2 mb-2">
                                  <MathFormula latex={f.latex} />
                                </div>
                                <p className="text-xs leading-6 m-0" style={{ color: 'var(--text-secondary)' }}>
                                  <RichMathText text={f.plainExplain} />
                                </p>
                              </div>
                            ))}
                          </div>

                          {note.tip && (
                            <aside
                              className="rounded-xl p-3.5 flex items-start gap-2.5"
                              style={{ backgroundColor: 'var(--success-bg)', border: '1px solid var(--success-border)' }}
                            >
                              <Lightbulb className="w-4 h-4 shrink-0 mt-0.5" style={{ color: 'var(--success)' }} />
                              <div>
                                <div className="text-xs font-bold mb-0.5" style={{ color: 'var(--success-text)' }}>
                                  {note.tip.title}
                                </div>
                                <p className="text-xs leading-6 m-0" style={{ color: 'var(--success-text)' }}>
                                  <RichMathText text={note.tip.body} />
                                </p>
                              </div>
                            </aside>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </section>
      )}

      {/* Difficulty & Unsolved Filter Row */}
      <div className="no-print flex flex-wrap items-center justify-between gap-2 mb-5">
        <div
          className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl"
          style={{ backgroundColor: 'var(--bg-subtle)' }}
        >
          {(
            [
              { id: 'all', label: 'همه سطوح' },
              { id: 'پایه', label: 'پایه' },
              { id: 'امتحانی', label: 'امتحانی' },
              { id: 'چالشی', label: 'چالشی' },
              { id: 'unsolved', label: 'حل‌نشده' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setDifficultyFilter(tab.id);
                setCurrentIdx(0);
              }}
              className="relative px-3 py-1 rounded-lg text-xs font-bold cursor-pointer"
              style={{
                color: difficultyFilter === tab.id ? activePalette.onAccent : 'var(--text-secondary)',
              }}
            >
              {difficultyFilter === tab.id && (
                <motion.span
                  layoutId="th-diff-pill"
                  className="absolute inset-0 rounded-lg"
                  style={{ backgroundColor: activePalette.accentSolid }}
                  transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                />
              )}
              <span className="relative z-10">{tab.label}</span>
            </button>
          ))}
        </div>

        <span className="text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
          {filteredProblems.length} مسئله مطابق فیلتر
        </span>
      </div>

      {/* Main Content */}
      {filteredProblems.length === 0 ? (
        <div className="surface-card rounded-2xl p-8 text-center text-sm" style={{ color: 'var(--text-muted)' }}>
          مسئله‌ای با این فیلتر باقی نمانده است.
        </div>
      ) : listMode ? (
        <div className="space-y-4">
          {filteredProblems.map((pr) => {
            const p = getChapterPalette(pr.chapterNumber, theme);
            return (
              <ThomasProblemCard
                key={pr.id}
                problem={pr}
                accent={p.accent}
                accentSolid={p.accentSolid}
                accentSoft={p.accentSoft}
                onAccent={p.onAccent}
                solved={solvedIds.includes(pr.id)}
                onToggleSolved={() => onToggleSolved(pr.id)}
              />
            );
          })}
        </div>
      ) : (
        <div className="space-y-4">
          {/* Numbered Jump Strip */}
          <div className="surface-card rounded-2xl p-3 sm:p-3.5 space-y-2.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold" style={{ color: 'var(--text-primary)' }}>
                سوال {currentIdx + 1} از {filteredProblems.length}
              </span>
              <span style={{ color: 'var(--text-muted)' }}>برای پرش مستقیم، شماره سوال را لمس کنید</span>
            </div>
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
              {filteredProblems.map((pr, i) => {
                const active = i === currentIdx;
                const solved = solvedIds.includes(pr.id);
                const p = getChapterPalette(pr.chapterNumber, theme);
                return (
                  <button
                    key={pr.id}
                    type="button"
                    onClick={() => jumpTo(i)}
                    className="shrink-0 min-w-[36px] h-9 px-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer"
                    style={{
                      backgroundColor: active
                        ? p.accentSolid
                        : solved
                          ? 'var(--success-bg)'
                          : 'var(--bg-subtle)',
                      color: active
                        ? p.onAccent
                        : solved
                          ? 'var(--success-text)'
                          : 'var(--text-secondary)',
                      border: solved && !active ? '1px solid var(--success-border)' : '1px solid transparent',
                    }}
                  >
                    {selectedChapterId === 'all' ? `${pr.chapterNumber}-${pr.number}` : pr.number}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Focused Single Problem Card */}
          <AnimatePresence mode="wait" initial={false}>
            {(() => {
              const pr = filteredProblems[currentIdx];
              const p = getChapterPalette(pr.chapterNumber, theme);
              return (
                <motion.div
                  key={pr.id}
                  initial={{ opacity: 0, x: dir > 0 ? -18 : 18 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: dir > 0 ? 18 : -18 }}
                  transition={{ type: 'spring', stiffness: 340, damping: 30 }}
                >
                  <ThomasProblemCard
                    problem={pr}
                    accent={p.accent}
                    accentSolid={p.accentSolid}
                    accentSoft={p.accentSoft}
                    onAccent={p.onAccent}
                    solved={solvedIds.includes(pr.id)}
                    onToggleSolved={() => onToggleSolved(pr.id)}
                  />
                </motion.div>
              );
            })()}
          </AnimatePresence>

          {/* Prev / Next Controls */}
          <div className="flex items-center justify-between gap-2 pt-1">
            <button
              type="button"
              disabled={currentIdx === 0}
              onClick={() => jumpTo(currentIdx - 1)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-medium disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
              style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--text-primary)' }}
            >
              <ArrowRight className="w-4 h-4" />
              سوال قبلی
            </button>

            {currentIdx < filteredProblems.length - 1 ? (
              <motion.button
                type="button"
                whileTap={{ scale: 0.98 }}
                onClick={() => jumpTo(currentIdx + 1)}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold cursor-pointer"
                style={{
                  backgroundColor: getChapterPalette(filteredProblems[currentIdx].chapterNumber, theme).accentSolid,
                  color: getChapterPalette(filteredProblems[currentIdx].chapterNumber, theme).onAccent,
                }}
              >
                سوال بعدی
                <ArrowLeft className="w-4 h-4" />
              </motion.button>
            ) : (
              <span className="text-xs font-bold" style={{ color: 'var(--success-text)' }}>
                پایان این مجموعه
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
