"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useSession } from "@/hooks/useSession";
import { toast } from "sonner";
import {
  User,
  BookOpen,
  Bot,
  Volume2,
  Database,
  Sun,
  Moon,
  Sparkles,
  RotateCcw,
  Save,
  CheckCircle2,
  Sliders,
  GraduationCap,
  VolumeX,
  Shield,
  Smartphone,
} from "lucide-react";

type SettingsTab = "profile" | "reading" | "ai" | "voice" | "storage";

interface ReadingSettings {
  defaultTheme: "light" | "sepia" | "dark";
  defaultFontSize: number;
  continuousScroll: boolean;
  highlightToAsk: boolean;
}

interface AISettings {
  explanationStyle: "concise" | "socratic" | "comprehensive";
  defaultQuizDifficulty: "easy" | "medium" | "hard";
  autoGenerateFlashcards: boolean;
  citationDetail: "detailed" | "compact";
}

interface VoiceSettings {
  preferredVoice: string;
  speechRate: number;
  autoStartVoice: boolean;
}

const DEFAULT_READING: ReadingSettings = {
  defaultTheme: "light",
  defaultFontSize: 16,
  continuousScroll: true,
  highlightToAsk: true,
};

const DEFAULT_AI: AISettings = {
  explanationStyle: "socratic",
  defaultQuizDifficulty: "medium",
  autoGenerateFlashcards: true,
  citationDetail: "detailed",
};

const DEFAULT_VOICE: VoiceSettings = {
  preferredVoice: "daniel",
  speechRate: 1.0,
  autoStartVoice: false,
};

export default function SettingsPage() {
  const { session, status } = useSession();
  const [activeTab, setActiveTab] = useState<SettingsTab>("profile");

  // Profile Form State
  const [academicRole, setAcademicRole] = useState("Undergraduate Student");
  const [fieldOfStudy, setFieldOfStudy] = useState("Computer Science");
  const [primaryStudyGoal, setPrimaryStudyGoal] = useState("Exam Preparation & Active Recall");

  // Settings State
  const [reading, setReading] = useState<ReadingSettings>(DEFAULT_READING);
  const [ai, setAi] = useState<AISettings>(DEFAULT_AI);
  const [voice, setVoice] = useState<VoiceSettings>(DEFAULT_VOICE);
  const [savedSuccess, setSavedSuccess] = useState(false);

  // Load persisted settings on mount
  useEffect(() => {
    try {
      const savedReading = localStorage.getItem("scholarsync_settings_reading");
      if (savedReading) setReading(JSON.parse(savedReading));

      const savedAi = localStorage.getItem("scholarsync_settings_ai");
      if (savedAi) setAi(JSON.parse(savedAi));

      const savedVoice = localStorage.getItem("scholarsync_settings_voice");
      if (savedVoice) setVoice(JSON.parse(savedVoice));

      const savedProfile = localStorage.getItem("scholarsync_settings_profile");
      if (savedProfile) {
        const parsed = JSON.parse(savedProfile);
        if (parsed.academicRole) setAcademicRole(parsed.academicRole);
        if (parsed.fieldOfStudy) setFieldOfStudy(parsed.fieldOfStudy);
        if (parsed.primaryStudyGoal) setPrimaryStudyGoal(parsed.primaryStudyGoal);
      }
    } catch {
      // LocalStorage access fallback
    }
  }, []);

  const handleSaveAll = () => {
    try {
      localStorage.setItem("scholarsync_settings_reading", JSON.stringify(reading));
      localStorage.setItem("scholarsync_settings_ai", JSON.stringify(ai));
      localStorage.setItem("scholarsync_settings_voice", JSON.stringify(voice));
      localStorage.setItem(
        "scholarsync_settings_profile",
        JSON.stringify({ academicRole, fieldOfStudy, primaryStudyGoal })
      );

      // Also sync reader theme globally
      localStorage.setItem("scholarsync_reader_theme", reading.defaultTheme);
      localStorage.setItem("scholarsync_reader_fontsize", reading.defaultFontSize.toString());

      setSavedSuccess(true);
      toast.success("Preferences updated successfully!");
      setTimeout(() => setSavedSuccess(false), 2500);
    } catch {
      toast.error("Failed to save settings to browser storage.");
    }
  };

  const handleResetDefaults = () => {
    setReading(DEFAULT_READING);
    setAi(DEFAULT_AI);
    setVoice(DEFAULT_VOICE);
    toast.info("Settings reset to defaults. Click 'Save Changes' to persist.");
  };

  const handleClearCache = () => {
    try {
      localStorage.removeItem("scholarsync_chat_history");
      localStorage.removeItem("scholarsync_cached_segments");
      toast.success("Local study cache and segment data cleared.");
    } catch {
      toast.error("Error clearing local cache.");
    }
  };

  return (
    <div className="min-h-screen bg-[#fbf9f4] pt-24 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        {/* Header Banner */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between pb-6 mb-8 border-b border-black/10 gap-4">
          <div>
            <div className="flex items-center gap-2 text-sm text-[#663820] font-semibold uppercase tracking-wider mb-1">
              <Sliders size={16} /> Workspace Configuration
            </div>
            <h1 className="text-3xl font-serif font-bold text-[#212a3b]">
              User Preferences & Settings
            </h1>
            <p className="text-sm text-gray-600 mt-1">
              Personalize your reading display, AI tutor behavior, voice synthesis, and academic focus.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handleResetDefaults}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl border border-gray-300 text-gray-700 text-sm font-medium hover:bg-gray-100 transition-colors"
            >
              <RotateCcw size={16} /> Reset
            </button>
            <button
              onClick={handleSaveAll}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#212a3b] text-white text-sm font-bold hover:bg-[#34425a] shadow-md transition-all active:scale-95"
            >
              {savedSuccess ? <CheckCircle2 size={16} className="text-green-400" /> : <Save size={16} />}
              Save Changes
            </button>
          </div>
        </div>

        {/* Tab Layout Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Sidebar Tabs */}
          <aside className="md:col-span-1 flex md:flex-col gap-2 overflow-x-auto pb-2 md:pb-0">
            <button
              onClick={() => setActiveTab("profile")}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-sm transition-all text-left whitespace-nowrap ${
                activeTab === "profile"
                  ? "bg-[#663820] text-white shadow-sm"
                  : "text-[#212a3b] hover:bg-black/5"
              }`}
            >
              <User size={18} />
              <span>Profile & Study Focus</span>
            </button>

            <button
              onClick={() => setActiveTab("reading")}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-sm transition-all text-left whitespace-nowrap ${
                activeTab === "reading"
                  ? "bg-[#663820] text-white shadow-sm"
                  : "text-[#212a3b] hover:bg-black/5"
              }`}
            >
              <BookOpen size={18} />
              <span>Reading Defaults</span>
            </button>

            <button
              onClick={() => setActiveTab("ai")}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-sm transition-all text-left whitespace-nowrap ${
                activeTab === "ai"
                  ? "bg-[#663820] text-white shadow-sm"
                  : "text-[#212a3b] hover:bg-black/5"
              }`}
            >
              <Bot size={18} />
              <span>AI Tutor Preferences</span>
            </button>

            <button
              onClick={() => setActiveTab("voice")}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-sm transition-all text-left whitespace-nowrap ${
                activeTab === "voice"
                  ? "bg-[#663820] text-white shadow-sm"
                  : "text-[#212a3b] hover:bg-black/5"
              }`}
            >
              <Volume2 size={18} />
              <span>Voice & Audio</span>
            </button>

            <button
              onClick={() => setActiveTab("storage")}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-sm transition-all text-left whitespace-nowrap ${
                activeTab === "storage"
                  ? "bg-[#663820] text-white shadow-sm"
                  : "text-[#212a3b] hover:bg-black/5"
              }`}
            >
              <Database size={18} />
              <span>Storage & Data</span>
            </button>
          </aside>

          {/* Tab Content Panel */}
          <main className="md:col-span-3 bg-white rounded-2xl border border-black/10 p-6 sm:p-8 shadow-xs">
            {/* TAB 1: Profile & Academic Role */}
            {activeTab === "profile" && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-xl font-serif font-bold text-[#212a3b]">
                    Student Profile & Academic Context
                  </h2>
                  <p className="text-sm text-gray-500">
                    Provides contextual hints to the Groq AI tutor when generating chapter summaries and quizzes.
                  </p>
                </div>

                <div className="p-4 bg-[#fbf9f4] rounded-xl border border-black/5 flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-[#f3e4c7] text-[#663820] flex items-center justify-center font-bold text-lg">
                    {session?.firstName?.[0] || "S"}
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#212a3b]">
                      {session?.firstName || "ScholarSync Student"} {session?.role === "admin" && "(Admin)"}
                    </h3>
                    <p className="text-sm text-gray-500">{session?.email || "Signed in with Clerk"}</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-[#212a3b] mb-1.5">
                      Academic Level
                    </label>
                    <select
                      value={academicRole}
                      onChange={(e) => setAcademicRole(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#663820]"
                    >
                      <option value="Senior High Student">Senior High School</option>
                      <option value="Undergraduate Student">College / Undergraduate</option>
                      <option value="Postgraduate / Master">Graduate / Master's</option>
                      <option value="Educator / Researcher">Educator / Researcher</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-[#212a3b] mb-1.5">
                      Major / Field of Study
                    </label>
                    <input
                      type="text"
                      value={fieldOfStudy}
                      onChange={(e) => setFieldOfStudy(e.target.value)}
                      placeholder="e.g. Computer Science, Nursing, Law"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#663820]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[#212a3b] mb-1.5">
                    Primary Study Goal
                  </label>
                  <select
                    value={primaryStudyGoal}
                    onChange={(e) => setPrimaryStudyGoal(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#663820]"
                  >
                    <option value="Exam Preparation & Active Recall">
                      Exam Preparation & Active Recall (Frequent Quizzes)
                    </option>
                    <option value="Conceptual Deep Dive">
                      Conceptual Deep Dive (Detailed Socratic Q&A)
                    </option>
                    <option value="Quick Review & Chapter Summaries">
                      Quick Review & Bulleted Summaries
                    </option>
                    <option value="Paper & Citation Research">
                      Paper & Citation Research
                    </option>
                  </select>
                </div>
              </div>
            )}

            {/* TAB 2: Reading Defaults */}
            {activeTab === "reading" && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-xl font-serif font-bold text-[#212a3b]">
                    Default Reading Appearance
                  </h2>
                  <p className="text-sm text-gray-500">
                    Set your preferred textbook display that loads automatically across all documents.
                  </p>
                </div>

                {/* Theme Selector */}
                <div>
                  <label className="block text-sm font-semibold text-[#212a3b] mb-3">
                    Default Color Theme
                  </label>
                  <div className="grid grid-cols-3 gap-3">
                    <button
                      type="button"
                      onClick={() => setReading({ ...reading, defaultTheme: "light" })}
                      className={`p-4 rounded-xl border-2 flex flex-col items-center gap-2 transition-all ${
                        reading.defaultTheme === "light"
                          ? "border-[#663820] bg-[#faf8f5] shadow-sm"
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                    >
                      <Sun className="text-amber-500" size={24} />
                      <span className="font-semibold text-sm text-gray-900">Light Paper</span>
                      <span className="text-xs text-gray-500">Daytime clarity</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setReading({ ...reading, defaultTheme: "sepia" })}
                      className={`p-4 rounded-xl border-2 flex flex-col items-center gap-2 transition-all ${
                        reading.defaultTheme === "sepia"
                          ? "border-[#663820] bg-[#fbf0d9] shadow-sm"
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                    >
                      <BookOpen className="text-amber-700" size={24} />
                      <span className="font-semibold text-sm text-[#5c3a21]">Warm Sepia</span>
                      <span className="text-xs text-amber-800/70">Reduces eye strain</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setReading({ ...reading, defaultTheme: "dark" })}
                      className={`p-4 rounded-xl border-2 flex flex-col items-center gap-2 transition-all ${
                        reading.defaultTheme === "dark"
                          ? "border-[#663820] bg-[#1e2029] text-white shadow-sm"
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                    >
                      <Moon className="text-indigo-400" size={24} />
                      <span className="font-semibold text-sm">Night Dark</span>
                      <span className="text-xs text-gray-400">OLED comfortable</span>
                    </button>
                  </div>
                </div>

                {/* Font Scaling Slider */}
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label className="text-sm font-semibold text-[#212a3b]">
                      Default Font Size: {reading.defaultFontSize}px
                    </label>
                    <span className="text-xs text-gray-500">Range: 14px – 22px</span>
                  </div>
                  <input
                    type="range"
                    min="14"
                    max="22"
                    step="1"
                    value={reading.defaultFontSize}
                    onChange={(e) =>
                      setReading({ ...reading, defaultFontSize: parseInt(e.target.value, 10) })
                    }
                    className="w-full accent-[#663820] cursor-pointer"
                  />
                  <div className="flex justify-between text-xs text-gray-400 mt-1">
                    <span>14px (Compact)</span>
                    <span>16px (Standard)</span>
                    <span>22px (Large Print)</span>
                  </div>
                </div>

                {/* Toggles */}
                <div className="space-y-4 pt-4 border-t border-gray-100">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-sm font-semibold text-[#212a3b]">Continuous Vertical Scroll</h4>
                      <p className="text-xs text-gray-500">Scroll PDF pages naturally instead of manual page flipping.</p>
                    </div>
                    <input
                      type="checkbox"
                      checked={reading.continuousScroll}
                      onChange={(e) => setReading({ ...reading, continuousScroll: e.target.checked })}
                      className="w-5 h-5 accent-[#663820] rounded cursor-pointer"
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-sm font-semibold text-[#212a3b]">Highlight-to-Ask AI</h4>
                      <p className="text-xs text-gray-500">Show instant AI explain popover whenever textbook text is highlighted.</p>
                    </div>
                    <input
                      type="checkbox"
                      checked={reading.highlightToAsk}
                      onChange={(e) => setReading({ ...reading, highlightToAsk: e.target.checked })}
                      className="w-5 h-5 accent-[#663820] rounded cursor-pointer"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* TAB 3: AI Preferences */}
            {activeTab === "ai" && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-xl font-serif font-bold text-[#212a3b]">
                    Groq Llama 3.3 AI Tutor Persona
                  </h2>
                  <p className="text-sm text-gray-500">
                    Adjust how the conversational study companion generates answers and practice tests.
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[#212a3b] mb-2">
                    Explanation Persona
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <button
                      type="button"
                      onClick={() => setAi({ ...ai, explanationStyle: "concise" })}
                      className={`p-3.5 rounded-xl border text-left transition-all ${
                        ai.explanationStyle === "concise"
                          ? "border-[#663820] bg-[#faf8f5] ring-1 ring-[#663820]"
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                    >
                      <span className="font-semibold text-sm block text-[#212a3b]">Concise Bullets</span>
                      <span className="text-xs text-gray-500">Direct, fast, and to the point.</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setAi({ ...ai, explanationStyle: "socratic" })}
                      className={`p-3.5 rounded-xl border text-left transition-all ${
                        ai.explanationStyle === "socratic"
                          ? "border-[#663820] bg-[#faf8f5] ring-1 ring-[#663820]"
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                    >
                      <span className="font-semibold text-sm block text-[#212a3b]">Socratic Tutor</span>
                      <span className="text-xs text-gray-500">Guides you with questions & examples.</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setAi({ ...ai, explanationStyle: "comprehensive" })}
                      className={`p-3.5 rounded-xl border text-left transition-all ${
                        ai.explanationStyle === "comprehensive"
                          ? "border-[#663820] bg-[#faf8f5] ring-1 ring-[#663820]"
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                    >
                      <span className="font-semibold text-sm block text-[#212a3b]">Comprehensive</span>
                      <span className="text-xs text-gray-500">Deep academic breakdown with proofs.</span>
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[#212a3b] mb-1.5">
                    Default Quiz Difficulty
                  </label>
                  <select
                    value={ai.defaultQuizDifficulty}
                    onChange={(e) =>
                      setAi({ ...ai, defaultQuizDifficulty: e.target.value as AISettings["defaultQuizDifficulty"] })
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#663820]"
                  >
                    <option value="easy">Easy (Foundational Definitions & Facts)</option>
                    <option value="medium">Medium (Application & Problem-Solving)</option>
                    <option value="hard">Hard (Advanced Synthesis & Scenario Analysis)</option>
                  </select>
                </div>

                <div className="space-y-4 pt-4 border-t border-gray-100">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-sm font-semibold text-[#212a3b]">Automatic Active Recall Studio Cards</h4>
                      <p className="text-xs text-gray-500">
                        Automatically extract key terms into flashcards whenever generating a chapter summary.
                      </p>
                    </div>
                    <input
                      type="checkbox"
                      checked={ai.autoGenerateFlashcards}
                      onChange={(e) => setAi({ ...ai, autoGenerateFlashcards: e.target.checked })}
                      className="w-5 h-5 accent-[#663820] rounded cursor-pointer"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* TAB 4: Voice & Audio */}
            {activeTab === "voice" && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-xl font-serif font-bold text-[#212a3b]">
                    Vapi Conversational Voice Assistant
                  </h2>
                  <p className="text-sm text-gray-500">
                    Configure your voice tutor personality and audio playback speed.
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[#212a3b] mb-2">
                    Tutor Voice
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {[
                      { id: "daniel", name: "Daniel", desc: "Clear, engaging, British" },
                      { id: "rachel", name: "Rachel", desc: "Warm, confident, American" },
                      { id: "dave", name: "Dave", desc: "Deep, calm, professional" },
                    ].map((v) => (
                      <button
                        key={v.id}
                        type="button"
                        onClick={() => setVoice({ ...voice, preferredVoice: v.id })}
                        className={`p-3.5 rounded-xl border text-left transition-all ${
                          voice.preferredVoice === v.id
                            ? "border-[#663820] bg-[#faf8f5] ring-1 ring-[#663820]"
                            : "border-gray-200 hover:border-gray-300"
                        }`}
                      >
                        <span className="font-semibold text-sm block text-[#212a3b]">{v.name}</span>
                        <span className="text-xs text-gray-500">{v.desc}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label className="text-sm font-semibold text-[#212a3b]">
                      Playback Speed: {voice.speechRate}x
                    </label>
                    <span className="text-xs text-gray-500">0.8x – 1.5x</span>
                  </div>
                  <input
                    type="range"
                    min="0.8"
                    max="1.5"
                    step="0.1"
                    value={voice.speechRate}
                    onChange={(e) => setVoice({ ...voice, speechRate: parseFloat(e.target.value) })}
                    className="w-full accent-[#663820] cursor-pointer"
                  />
                  <div className="flex justify-between text-xs text-gray-400 mt-1">
                    <span>0.8x (Deliberate)</span>
                    <span>1.0x (Normal)</span>
                    <span>1.5x (Speed Learn)</span>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 5: Storage & Data */}
            {activeTab === "storage" && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-xl font-serif font-bold text-[#212a3b]">
                    Local Storage & Data Management
                  </h2>
                  <p className="text-sm text-gray-500">
                    Manage client-side caching, offline document metadata, and session history.
                  </p>
                </div>

                <div className="p-4 bg-amber-50 rounded-xl border border-amber-200 flex items-start gap-3">
                  <Smartphone className="text-amber-700 shrink-0 mt-0.5" size={20} />
                  <div>
                    <h4 className="text-sm font-semibold text-amber-900">Mobile Offline Caching</h4>
                    <p className="text-xs text-amber-800 mt-0.5">
                      Textbooks and extracted chapter text segments are stored in IndexedDB for instant offline loading on mobile viewports.
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                  <div>
                    <h4 className="text-sm font-semibold text-[#212a3b]">Clear Local Study History</h4>
                    <p className="text-xs text-gray-500">
                      Wipes local cache of active recall questions and temporary chat state on this device.
                    </p>
                  </div>
                  <button
                    onClick={handleClearCache}
                    className="px-4 py-2 rounded-xl border border-red-200 text-red-600 hover:bg-red-50 text-sm font-medium transition-colors"
                  >
                    Clear Cache
                  </button>
                </div>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
