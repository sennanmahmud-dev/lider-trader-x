import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useContext, useEffect, useState } from 'react';
import { BRAND } from '../constants/brand';
import { VERIFIED_ACADEMY_CHAPTERS } from '../data/academyChapters';
import { AcademyChapter, StudentProgress } from '../types/academy';
import {
  EmotionJournalEntry,
  ReadinessAssessment,
  TradingJournalEntry,
  UserAccount,
} from '../types/mindset';

interface Announcement {
  id: string;
  titleAr: string;
  bodyAr: string;
  createdAtIso: string;
}

interface AppContextValue {
  user: UserAccount | null;
  isLoading: boolean;
  loginAsStudent: (name: string, email: string) => Promise<void>;
  loginAsOwnerAdmin: (email: string) => Promise<void>;
  logout: () => Promise<void>;

  watchlist: string[];
  toggleWatchlist: (symbol: string) => void;
  recentMarkets: string[];
  addRecentMarket: (symbol: string) => void;

  chapters: AcademyChapter[];
  updateChapterContent: (chapterId: string, lessonId: string, newTextAr: string) => void;
  progress: StudentProgress;
  toggleLessonComplete: (lessonId: string) => void;
  toggleLessonBookmark: (lessonId: string) => void;
  setLastReadLesson: (lessonId: string) => void;
  saveLessonNote: (lessonId: string, note: string) => void;
  readerFontSize: number;
  setReaderFontSize: (size: number) => void;

  favoriteStrategies: string[];
  toggleFavoriteStrategy: (slug: string) => void;

  readinessLogs: ReadinessAssessment[];
  addReadinessLog: (entry: ReadinessAssessment) => void;
  emotionLogs: EmotionJournalEntry[];
  addEmotionLog: (entry: EmotionJournalEntry) => void;

  journalEntries: TradingJournalEntry[];
  addJournalEntry: (entry: TradingJournalEntry) => void;

  announcements: Announcement[];
  addAnnouncement: (titleAr: string, bodyAr: string) => void;
  telegramUrl: string;
  setTelegramUrl: (url: string) => void;
}

const STORAGE_KEY = 'lider_trader_x_state_v1';

const INITIAL_PROGRESS: StudentProgress = {
  completedLessonIds: [],
  bookmarkedLessonIds: [],
  lastReadLessonId: 'ch1-l1',
  notesByLessonId: {},
  quizScoresByLessonId: {},
};

const INITIAL_ANNOUNCEMENTS: Announcement[] = [
  {
    id: 'ann-1',
    titleAr: 'مرحباً بكم في LIDER ACADEMY',
    bodyAr:
      'تم تجهيز هيكل الفصول التسعة للكتاب الأصلي للأستاذ محمود سنان. سيتم نشر نصوص الفصول المعتمدة فور رفعها من لوحة المالك.',
    createdAtIso: new Date().toISOString(),
  },
];

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [isLoading, setIsLoading] = useState(true);
  const [user, setUser] = useState<UserAccount | null>({
    id: 'student-local',
    name: 'متداول LIDER',
    email: 'student@lidertrader.local',
    role: 'STUDENT',
    preferredLanguage: 'ar',
    createdAtIso: new Date().toISOString(),
  });

  const [watchlist, setWatchlist] = useState<string[]>(['EUR/USD', 'XAU/USD', 'BTC/USD']);
  const [recentMarkets, setRecentMarkets] = useState<string[]>(['EUR/USD', 'EURUSD_OTC']);
  const [chapters, setChapters] = useState<AcademyChapter[]>(VERIFIED_ACADEMY_CHAPTERS);
  const [progress, setProgress] = useState<StudentProgress>(INITIAL_PROGRESS);
  const [readerFontSize, setReaderFontSize] = useState<number>(16);
  const [favoriteStrategies, setFavoriteStrategies] = useState<string[]>(['wick-sniper']);
  const [readinessLogs, setReadinessLogs] = useState<ReadinessAssessment[]>([]);
  const [emotionLogs, setEmotionLogs] = useState<EmotionJournalEntry[]>([]);
  const [journalEntries, setJournalEntries] = useState<TradingJournalEntry[]>([]);
  const [announcements, setAnnouncements] = useState<Announcement[]>(INITIAL_ANNOUNCEMENTS);
  const [telegramUrl, setTelegramUrl] = useState<string>(BRAND.defaultTelegramUrl);

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY)
      .then((raw) => {
        if (!raw) return;
        const parsed = JSON.parse(raw);
        if (parsed.user !== undefined) setUser(parsed.user);
        if (Array.isArray(parsed.watchlist)) setWatchlist(parsed.watchlist);
        if (Array.isArray(parsed.recentMarkets)) setRecentMarkets(parsed.recentMarkets);
        if (parsed.progress) setProgress(parsed.progress);
        if (typeof parsed.readerFontSize === 'number') setReaderFontSize(parsed.readerFontSize);
        if (Array.isArray(parsed.favoriteStrategies))
          setFavoriteStrategies(parsed.favoriteStrategies);
        if (Array.isArray(parsed.readinessLogs)) setReadinessLogs(parsed.readinessLogs);
        if (Array.isArray(parsed.emotionLogs)) setEmotionLogs(parsed.emotionLogs);
        if (Array.isArray(parsed.journalEntries)) setJournalEntries(parsed.journalEntries);
        if (Array.isArray(parsed.announcements)) setAnnouncements(parsed.announcements);
        if (typeof parsed.telegramUrl === 'string') setTelegramUrl(parsed.telegramUrl);
      })
      .catch(() => {})
      .finally(() => setIsLoading(false));
  }, []);

  useEffect(() => {
    if (isLoading) return;
    const payload = {
      user,
      watchlist,
      recentMarkets,
      progress,
      readerFontSize,
      favoriteStrategies,
      readinessLogs,
      emotionLogs,
      journalEntries,
      announcements,
      telegramUrl,
    };
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(payload)).catch(() => {});
  }, [
    isLoading,
    user,
    watchlist,
    recentMarkets,
    progress,
    readerFontSize,
    favoriteStrategies,
    readinessLogs,
    emotionLogs,
    journalEntries,
    announcements,
    telegramUrl,
  ]);

  const loginAsStudent = async (name: string, email: string) => {
    setUser({
      id: `stu-${Date.now()}`,
      name,
      email,
      role: 'STUDENT',
      preferredLanguage: 'ar',
      createdAtIso: new Date().toISOString(),
    });
  };

  const loginAsOwnerAdmin = async (email: string) => {
    setUser({
      id: 'owner-mahmoud-sennan',
      name: BRAND.authorAr,
      email,
      role: 'OWNER_ADMIN',
      preferredLanguage: 'ar',
      createdAtIso: new Date().toISOString(),
    });
  };

  const logout = async () => {
    setUser(null);
  };

  const toggleWatchlist = (symbol: string) => {
    setWatchlist((prev) =>
      prev.includes(symbol) ? prev.filter((s) => s !== symbol) : [...prev, symbol]
    );
  };

  const addRecentMarket = (symbol: string) => {
    setRecentMarkets((prev) => [symbol, ...prev.filter((s) => s !== symbol)].slice(0, 6));
  };

  const toggleLessonComplete = (lessonId: string) => {
    setProgress((prev) => {
      const exists = prev.completedLessonIds.includes(lessonId);
      return {
        ...prev,
        completedLessonIds: exists
          ? prev.completedLessonIds.filter((id) => id !== lessonId)
          : [...prev.completedLessonIds, lessonId],
      };
    });
  };

  const toggleLessonBookmark = (lessonId: string) => {
    setProgress((prev) => {
      const exists = prev.bookmarkedLessonIds.includes(lessonId);
      return {
        ...prev,
        bookmarkedLessonIds: exists
          ? prev.bookmarkedLessonIds.filter((id) => id !== lessonId)
          : [...prev.bookmarkedLessonIds, lessonId],
      };
    });
  };

  const setLastReadLesson = (lessonId: string) => {
    setProgress((prev) => ({ ...prev, lastReadLessonId: lessonId }));
  };

  const saveLessonNote = (lessonId: string, note: string) => {
    setProgress((prev) => ({
      ...prev,
      notesByLessonId: { ...prev.notesByLessonId, [lessonId]: note },
    }));
  };

  const updateChapterContent = (chapterId: string, lessonId: string, newTextAr: string) => {
    setChapters((prev) =>
      prev.map((ch) =>
        ch.id !== chapterId
          ? ch
          : {
              ...ch,
              sourceStatus: 'PUBLISHED_FROM_PDF',
              pdfUploadedByOwner: true,
              lessons: ch.lessons.map((l) =>
                l.id !== lessonId
                  ? l
                  : { ...l, sourceStatus: 'PUBLISHED_FROM_PDF', authorExplanationAr: newTextAr }
              ),
            }
      )
    );
  };

  const toggleFavoriteStrategy = (slug: string) => {
    setFavoriteStrategies((prev) =>
      prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug]
    );
  };

  const addReadinessLog = (entry: ReadinessAssessment) => {
    setReadinessLogs((prev) => [entry, ...prev]);
  };

  const addEmotionLog = (entry: EmotionJournalEntry) => {
    setEmotionLogs((prev) => [entry, ...prev]);
  };

  const addJournalEntry = (entry: TradingJournalEntry) => {
    setJournalEntries((prev) => [entry, ...prev]);
  };

  const addAnnouncement = (titleAr: string, bodyAr: string) => {
    setAnnouncements((prev) => [
      { id: `ann-${Date.now()}`, titleAr, bodyAr, createdAtIso: new Date().toISOString() },
      ...prev,
    ]);
  };

  return (
    <AppContext.Provider
      value={{
        user,
        isLoading,
        loginAsStudent,
        loginAsOwnerAdmin,
        logout,
        watchlist,
        toggleWatchlist,
        recentMarkets,
        addRecentMarket,
        chapters,
        updateChapterContent,
        progress,
        toggleLessonComplete,
        toggleLessonBookmark,
        setLastReadLesson,
        saveLessonNote,
        readerFontSize,
        setReaderFontSize,
        favoriteStrategies,
        toggleFavoriteStrategy,
        readinessLogs,
        addReadinessLog,
        emotionLogs,
        addEmotionLog,
        journalEntries,
        addJournalEntry,
        announcements,
        addAnnouncement,
        telegramUrl,
        setTelegramUrl,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
