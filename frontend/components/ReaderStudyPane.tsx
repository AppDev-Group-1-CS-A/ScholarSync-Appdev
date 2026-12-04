"use client";

import { useState, useEffect, useRef } from "react";
import { IBook } from "@/types";
import { ReaderTheme } from "./ReaderAppearanceControls";
import { getBookSummary, getPracticeQuiz } from "@/lib/actions/chat.actions";
import {
  Sparkles,
  FileText,
  Loader2,
  MessageSquarePlus,
  RefreshCw,
  ExternalLink,
  CheckCircle2,
  Brain,
  ChevronDown,
  ChevronUp,
  X,
} from "lucide-react";
import Image from "next/image";
import { toast } from "sonner";
import QuizModal, { PracticeQuiz } from "./QuizModal";

interface ReaderStudyPaneProps {
  book: IBook;
  theme: ReaderTheme;
  fontSize: number;
  onQuoteToChat?: (text: string) => void;
  onAskConcept?: (concept: string) => void;
  onOpenFlashcards?: () => void;
  onCloseMobile?: () => void;
  practiceQuiz?: PracticeQuiz | null;
  onGenerateQuiz?: () => void;
  isQuizLoading?: boolean;
}

export default function ReaderStudyPane({
  book,
  theme,
  fontSize,
  onAskConcept,
  onOpenFlashcards,
  onCloseMobile,
  practiceQuiz: externalPracticeQuiz,
  onGenerateQuiz,
  isQuizLoading: externalIsQuizLoading,
}: ReaderStudyPaneProps) {
  const [activeTab, setActiveTab] = useState<"summary" | "info">("summary");
  const [isMobileExpanded, setIsMobileExpanded] = useState(true);
  const touchStartY = useRef<number | null>(null);
  const ignoreSheetClick = useRef(false);

  // Summary State
  const [summary, setSummary] = useState<string>("");
  const [isSummaryLoading, setIsSummaryLoading] = useState(false);
  const [summaryLoaded, setSummaryLoaded] = useState(false);

  // Practice Quiz State (Fallback if not controlled externally)
  const [internalQuizLoading, setInternalQuizLoading] = useState(false);
  const [internalPracticeQuiz, setInternalPracticeQuiz] = useState<PracticeQuiz | null>(null);

  const practiceQuiz =
    externalPracticeQuiz !== undefined
      ? externalPracticeQuiz
      : internalPracticeQuiz;
  const isQuizLoading =
    externalIsQuizLoading !== undefined
      ? externalIsQuizLoading
      : internalQuizLoading;

  const handleStudyAction = () => {
    if (onOpenFlashcards) {
      onOpenFlashcards();
    } else if (onGenerateQuiz) {
      onGenerateQuiz();
    } else {
      generateQuiz();
    }
  };

  // Fetch initial summary from cache or storage if available
  useEffect(() => {
    try {
      const cacheKey = `scholarsync_summary_${book._id}`;
      const cached = localStorage.getItem(cacheKey);
      if (cached) {
        setSummary(cached);
        setSummaryLoaded(true);
      }
    } catch {
      // Ignore localStorage errors
    }
  }, [book._id]);

  const loadSummary = async () => {
    setIsSummaryLoading(true);
    try {
      const res = await getBookSummary(book._id, book.title);
      if (res.success && res.data) {
        setSummary(res.data);
        setSummaryLoaded(true);
        try {
          localStorage.setItem(`scholarsync_summary_${book._id}`, res.data);
        } catch {
          // Ignore
        }
        toast.success("AI Chapter Summary generated successfully!");
      } else {
        toast.error(res.error || "Failed to generate summary");
      }
    } catch (err) {
      console.error(err);
      toast.error("Failed to connect to AI summary service");
    } finally {
      setIsSummaryLoading(false);
    }
  };

  const generateQuiz = async () => {
    setInternalQuizLoading(true);
    try {
      const result = await getPracticeQuiz(book._id, book.title, book.userId);
      if (!result.success || !result.data) {
        throw new Error(result.error || "Failed to generate practice quiz");
      }
      setInternalPracticeQuiz(result.data);
    } catch (error) {
      console.error("Practice quiz request failed:", error);
      toast.error(
        error instanceof Error
          ? error.message
          : "Failed to connect to the practice quiz service",
      );
    } finally {
      setInternalQuizLoading(false);
    }
  };

  // Theme-aware styles for the Study Pane
  const themeStyles = {
    light: {
      header: "bg-[var(--color-brand-soft)] border-black/10 text-[#212a3b]",
      tabActive: "bg-white text-[var(--color-brand)] shadow-xs font-bold",
      tabInactive: "text-[#212a3b]/70 hover:text-[#212a3b] hover:bg-black/5",
      body: "bg-[#faf8f5] text-[#212a3b]",
      card: "bg-white border-black/10 shadow-xs",
      cardAccent: "bg-[#fffaf0] border-[#eed8b6]",
      quoteBtn: "hover:bg-[var(--color-brand-soft)] text-[var(--color-brand)]",
      termPill: "bg-[var(--color-brand-soft)] text-[var(--color-brand)]",
      badge: "bg-black/5 text-gray-600",
    },
    sepia: {
      header: "bg-[#eed8b6] border-[#dec8a0] text-[#433422]",
      tabActive: "bg-[#fff8ea] text-[var(--color-brand)] shadow-xs font-bold",
      tabInactive: "text-[#433422]/70 hover:text-[#433422] hover:bg-black/5",
      body: "bg-[#f5ead2] text-[#433422]",
      card: "bg-[#fff8ea] border-[#dec8a0] shadow-xs",
      cardAccent: "bg-[#fef4e0] border-[#dec8a0]",
      quoteBtn: "hover:bg-[#eed8b6] text-[var(--color-brand)]",
      termPill: "bg-[#eed8b6] text-[var(--color-brand)]",
      badge: "bg-[#e8d5b5] text-[#5c4731]",
    },
    dark: {
      header: "bg-[#181926] border-[#363a4f] text-[#cad3f5]",
      tabActive: "bg-[#24273a] text-[#f5a97f] shadow-xs font-bold",
      tabInactive: "text-[#cad3f5]/70 hover:text-[#cad3f5] hover:bg-white/5",
      body: "bg-[#141520] text-[#cad3f5]",
      card: "bg-[#1e2030] border-[#363a4f] shadow-xs",
      cardAccent: "bg-[#24273a] border-[#363a4f]",
      quoteBtn: "hover:bg-[#363a4f] text-[#f5a97f]",
      termPill: "bg-[#363a4f] text-[#f5a97f]",
      badge: "bg-[#24273a] text-[#a5adcb]",
    },
  };

  const currentStyles = themeStyles[theme];

  return (
    <>
      {/* Mobile Backdrop when bottom sheet is expanded */}
      {isMobileExpanded && (
        <div
          className="fixed inset-0 bg-black/40 backdrop-blur-[1px] z-30 md:hidden"
          onClick={() => setIsMobileExpanded(false)}
          aria-hidden="true"
        />
      )}

      <div
        className={`fixed inset-x-0 bottom-0 z-40 flex flex-col overflow-hidden h-[min(82dvh,640px)] rounded-t-3xl border-t shadow-2xl transition-transform duration-300 ease-out md:relative md:inset-auto md:z-auto md:h-full md:rounded-none md:border-t-0 md:shadow-none md:translate-y-0 ${
          isMobileExpanded
            ? "translate-y-0"
            : "translate-y-[calc(100%-3.5rem)]"
        } ${currentStyles.body}`}
      >
        {/* Mobile Bottom Sheet Drag Handle Bar */}
        <div
          className={`relative w-full h-14 px-4 flex items-center justify-between border-b shrink-0 md:hidden ${currentStyles.header}`}
        >
          <button
            type="button"
            aria-expanded={isMobileExpanded}
            aria-label={isMobileExpanded ? "Collapse Study Guide sheet" : "Expand Study Guide sheet"}
            onClick={() => {
              if (ignoreSheetClick.current) {
                ignoreSheetClick.current = false;
                return;
              }
              setIsMobileExpanded((prev) => !prev);
            }}
            onTouchStart={(e) => {
              touchStartY.current = e.touches[0]?.clientY ?? null;
            }}
            onTouchEnd={(e) => {
              const startY = touchStartY.current;
              const endY = e.changedTouches[0]?.clientY;
              touchStartY.current = null;
              if (startY === null || endY === undefined) return;
              const deltaY = endY - startY;
              if (Math.abs(deltaY) > 35) {
                e.preventDefault();
                ignoreSheetClick.current = true;
                window.setTimeout(() => {
                  ignoreSheetClick.current = false;
                }, 400);
                setIsMobileExpanded(deltaY < 0);
              }
            }}
            className="flex-1 h-full flex items-center justify-between touch-none text-left pr-2"
          >
            <div className="w-10 h-1 bg-gray-400 rounded-full mx-auto mb-2 absolute left-1/2 -translate-x-1/2 top-2" />
            <span className="mt-2 text-sm font-bold flex items-center gap-1.5">
              <Sparkles size={14} className="text-[var(--color-brand)]" />
              Study Guide Sheet
            </span>
            <span className="mt-2 opacity-75">
              {isMobileExpanded ? <ChevronDown size={18} /> : <ChevronUp size={18} />}
            </span>
          </button>

          {onCloseMobile && (
            <button
              type="button"
              onClick={onCloseMobile}
              className="mt-2 min-h-11 min-w-11 flex items-center justify-center rounded-xl hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
              aria-label="Back to AI Chat"
              title="Back to AI Chat"
            >
              <X size={18} />
            </button>
          )}
        </div>

        {/* Pane Tabs Header */}
        <div
          className={`px-4 py-2.5 flex items-center justify-between border-b transition-colors duration-300 shrink-0 ${currentStyles.header}`}
        >
        <div className="flex items-center gap-1.5 p-1 rounded-xl bg-black/5 dark:bg-white/5">
          <button
            type="button"
            onClick={() => setActiveTab("summary")}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs transition-all ${
              activeTab === "summary"
                ? currentStyles.tabActive
                : currentStyles.tabInactive
            }`}
          >
            <Sparkles size={14} className="text-[#663820] dark:text-[#f5a97f]" />
            <span>AI Study Guide</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("info")}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs transition-all ${
              activeTab === "info"
                ? currentStyles.tabActive
                : currentStyles.tabInactive
            }`}
          >
            <FileText size={14} />
            <span>Details</span>
          </button>
        </div>

        <div className="flex items-center gap-2">
          {activeTab === "summary" && summaryLoaded && (
            <button
              type="button"
              onClick={loadSummary}
              disabled={isSummaryLoading}
              className="flex items-center gap-1 text-[11px] font-bold opacity-70 hover:opacity-100 p-1.5 rounded-md hover:bg-black/5 dark:hover:bg-white/5 transition-all"
              title="Regenerate summary with AI"
            >
              <RefreshCw
                size={12}
                className={isSummaryLoading ? "animate-spin" : ""}
              />
              <span className="hidden sm:inline">Refresh</span>
            </button>
          )}

          <button
            type="button"
            onClick={handleStudyAction}
            disabled={isQuizLoading}
            className="flex items-center gap-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-1.5 text-xs font-bold transition-all shadow-sm hover:shadow disabled:cursor-not-allowed disabled:opacity-60"
            title="Open Active Recall Studio with Flashcards & Quiz powered by Groq AI"
          >
            <Brain size={14} className={isQuizLoading ? "animate-pulse" : ""} />
            <span className="hidden sm:inline">
              {isQuizLoading ? "Generating Cards..." : "Study Studio"}
            </span>
            <span className="sm:hidden">{isQuizLoading ? "..." : "Study"}</span>
          </button>
        </div>
      </div>

      {/* Pane Content Area */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
        {/* ================= TAB 1: AI STUDY GUIDE ================= */}
        {activeTab === "summary" && (
          <div className="space-y-4 max-w-3xl mx-auto">
            {!summaryLoaded && !isSummaryLoading && (
              <div
                className={`p-8 rounded-2xl text-center border flex flex-col items-center justify-center space-y-4 ${currentStyles.card}`}
              >
                <div className="w-14 h-14 rounded-2xl bg-[var(--color-brand)] text-white flex items-center justify-center shadow-lg">
                  <Sparkles size={28} />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-lg mb-1">
                    AI Chapter & Concept Summary
                  </h3>
                  <p className="text-xs opacity-75 max-w-sm mx-auto leading-relaxed">
                    Generate an instant academic study sheet with core concepts,
                    key takeaways, and exam definitions powered by Groq AI.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={loadSummary}
                  className="flex items-center gap-2 px-6 py-3 rounded-xl bg-[var(--color-brand)] text-white text-sm font-bold shadow-md hover:bg-[var(--color-brand-hover)] hover:scale-105 active:scale-95 transition-all"
                >
                  <Sparkles size={16} />
                  <span>Generate Study Summary</span>
                </button>
              </div>
            )}

            {isSummaryLoading && (
              <div
                className={`p-12 rounded-2xl text-center border flex flex-col items-center justify-center space-y-4 ${currentStyles.card}`}
              >
                <Loader2
                  size={32}
                  className="animate-spin text-[#663820] dark:text-[#f5a97f]"
                />
                <h4 className="font-bold text-sm">
                  Analyzing textbook segments with Groq...
                </h4>
                <p className="text-xs opacity-60">
                  Extracting key definitions and bullet takeaways
                </p>
              </div>
            )}

            {summaryLoaded && !isSummaryLoading && (
              <div className="space-y-4 animate-in fade-in duration-300">
                <div
                  className={`p-4 rounded-xl border flex items-center justify-between gap-3 ${currentStyles.cardAccent}`}
                >
                  <div className="flex items-center gap-2">
                    <CheckCircle2
                      size={16}
                      className="text-emerald-600 shrink-0"
                    />
                    <span className="text-xs font-semibold">
                      Study Summary for: <strong>{book.title}</strong>
                    </span>
                  </div>
                  <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-[var(--color-brand)] text-white shrink-0">
                    AI Generated
                  </span>
                </div>

                <div
                  style={{ fontSize: `${fontSize}px`, lineHeight: 1.6 }}
                  className={`p-6 rounded-2xl border leading-relaxed prose prose-sm max-w-none prose-headings:font-serif prose-headings:font-bold prose-h3:text-base prose-strong:text-[var(--color-brand)] dark:prose-strong:text-[#f5a97f] ${currentStyles.card}`}
                >
                  <div className="whitespace-pre-wrap">{summary}</div>
                </div>

                {onAskConcept && (
                  <div
                    className={`p-4 rounded-xl border flex items-center justify-between gap-3 text-xs ${currentStyles.card}`}
                  >
                    <span className="opacity-75">
                      Want to dive deeper into any concept?
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        onAskConcept(
                          `Can you give me practice quiz questions based on the summary of ${book.title}?`
                        )
                      }
                      className="flex items-center gap-1 font-bold text-[#663820] dark:text-[#f5a97f] hover:underline"
                    >
                      <MessageSquarePlus size={14} />
                      <span>Quiz Me on This</span>
                    </button>
                  </div>
                )}

                {/* Active Recall Studio CTA */}
                <div
                  className={`p-4 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs ${currentStyles.card}`}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white flex items-center justify-center shrink-0 shadow-sm">
                      <Brain size={18} />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <p className="font-bold text-xs">Active Recall Studio</p>
                        <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-emerald-500/15 text-emerald-700 dark:text-emerald-300">
                          Flashcards & Quiz
                        </span>
                      </div>
                      <p className="text-[11px] opacity-70 mt-0.5">
                        Test your memory with spaced-repetition flashcards or take a practice quiz.
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleStudyAction}
                    disabled={isQuizLoading}
                    className="flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shrink-0 transition-all shadow-sm hover:shadow disabled:opacity-50"
                  >
                    <Brain
                      size={13}
                      className={isQuizLoading ? "animate-pulse" : ""}
                    />
                    <span>{isQuizLoading ? "Generating Cards..." : "Open Study Studio"}</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ================= TAB 2: BOOK DETAILS & METRICS ================= */}
        {activeTab === "info" && (
          <div className="space-y-4 max-w-3xl mx-auto">
            <div className={`p-6 rounded-2xl border ${currentStyles.card}`}>
              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5">
                <div className="w-24 h-36 relative rounded-lg overflow-hidden shadow-md shrink-0 border border-black/10">
                  <Image
                    src={book.coverURL || "/assets/book-cover.svg"}
                    alt={book.title}
                    fill
                    className="object-cover"
                  />
                </div>

                <div className="flex-1 space-y-3 text-center sm:text-left">
                  <div>
                    <span className="text-[10px] uppercase font-bold tracking-widest text-[#663820] dark:text-[#f5a97f]">
                      Textbook Document
                    </span>
                    <h3 className="font-serif font-bold text-xl leading-tight mt-1">
                      {book.title}
                    </h3>
                    <p className="text-sm opacity-70 mt-0.5">
                      By {book.author || "Academic Author"}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 pt-2">
                    <div className={`p-2.5 rounded-xl ${currentStyles.badge}`}>
                      <span className="text-[10px] uppercase block opacity-60">
                        Indexed Segments
                      </span>
                      <span className="font-bold text-sm">
                        {book.totalSegments || 0}
                      </span>
                    </div>

                    <div className={`p-2.5 rounded-xl ${currentStyles.badge}`}>
                      <span className="text-[10px] uppercase block opacity-60">
                        File Size
                      </span>
                      <span className="font-bold text-sm">
                        {(book.fileSize / (1024 * 1024)).toFixed(1)} MB
                      </span>
                    </div>

                    <div className={`p-2.5 rounded-xl col-span-2 sm:col-span-1 ${currentStyles.badge}`}>
                      <span className="text-[10px] uppercase block opacity-60">
                        Added On
                      </span>
                      <span className="font-bold text-xs truncate block">
                        {new Date(book.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                  </div>

                  {book.fileURL && (
                    <div className="pt-2">
                      <a
                        href={book.fileURL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#663820] dark:text-[#f5a97f] hover:underline"
                      >
                        <ExternalLink size={14} />
                        <span>Open Source Document (PDF)</span>
                      </a>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {!onOpenFlashcards && practiceQuiz && (
        <QuizModal
          quiz={practiceQuiz}
          onClose={() => setInternalPracticeQuiz(null)}
          theme={theme}
        />
      )}
      </div>
    </>
  );
}
