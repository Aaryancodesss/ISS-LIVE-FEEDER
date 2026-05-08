import { create } from "zustand";
import { askOrbitalAi } from "../services/aiService";
import { fetchIssTelemetry } from "../services/issService";
import { fetchNewsArticles } from "../services/newsService";
import { fetchPeopleInSpace } from "../services/peopleService";
import { getCachedItem, setCachedItem } from "../utils/cache";
import { calculateSpeedKmh } from "../utils/haversine";
import { fallbackNews } from "../data/fallbackNews";
import { fallbackCrew, fallbackTelemetry } from "../data/fallbackTelemetry";

const CHAT_KEY = "orbitalx-chat";
const NEWS_KEY = "orbitalx-news";
const THEME_KEY = "orbitalx-theme";

const readInitialMessages = () => {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(localStorage.getItem(CHAT_KEY) || "[]");
  } catch {
    return [];
  }
};

const persistMessages = (messages) => {
  if (typeof window === "undefined") return;
  localStorage.setItem(CHAT_KEY, JSON.stringify(messages.slice(-30)));
};

const applyTheme = (theme) => {
  if (typeof document === "undefined") return;
  document.documentElement.classList.toggle("light", theme === "light");
};

const summarizeContext = (state) => ({
  iss: {
    latitude: state.iss.current?.latitude?.toFixed?.(2) ?? "unknown",
    longitude: state.iss.current?.longitude?.toFixed?.(2) ?? "unknown",
    region: state.iss.current?.region ?? "unknown",
    speedKmh: state.iss.current?.speed ?? 0,
    orbitalVelocity: state.iss.current?.orbitalVelocity ?? 0,
  },
  people: {
    count: state.people.count,
    names: state.people.list.slice(0, 10).map((person) => person.name),
  },
  news: state.news.articles.slice(0, 5).map((article) => ({
    title: article.title,
    category: article.category,
    source: article.source,
  })),
});

const useDashboardStore = create((set, get) => ({
  theme: "dark",
  isIntroVisible: true,
  iss: {
    current: null,
    history: [],
    lastUpdated: null,
    loading: true,
  },
  people: {
    count: 0,
    list: [],
    loading: true,
  },
  news: {
    articles: getCachedItem(NEWS_KEY, 15 * 60 * 1000) || fallbackNews,
    loading: true,
    query: "",
    sortBy: "date",
  },
  chat: {
    open: false,
    loading: false,
    messages: readInitialMessages(),
  },
  initializeTheme: () => {
    const saved = localStorage.getItem(THEME_KEY) || "dark";
    applyTheme(saved);
    set({ theme: saved });
  },
  toggleTheme: () =>
    set((state) => {
      const nextTheme = state.theme === "dark" ? "light" : "dark";
      localStorage.setItem(THEME_KEY, nextTheme);
      applyTheme(nextTheme);
      return { theme: nextTheme };
    }),
  dismissIntro: () => set({ isIntroVisible: false }),
  setNewsQuery: (query) =>
    set((state) => ({ news: { ...state.news, query } })),
  setNewsSort: (sortBy) =>
    set((state) => ({ news: { ...state.news, sortBy } })),
  toggleChat: () =>
    set((state) => ({ chat: { ...state.chat, open: !state.chat.open } })),
  clearChat: () =>
    set((state) => {
      persistMessages([]);
      return { chat: { ...state.chat, messages: [] } };
    }),
  refreshIss: async () => {
    set((state) => ({ iss: { ...state.iss, loading: true } }));
    try {
      const incoming = await fetchIssTelemetry();
      const previous = get().iss.history.at(-1);
      const point = {
        latitude: incoming.latitude,
        longitude: incoming.longitude,
        timestamp: incoming.timestamp,
      };
      const speed = calculateSpeedKmh(previous, point) || incoming.orbitalVelocity;
      set((state) => {
        const history = [...state.iss.history, point].slice(-15);
        return {
          iss: {
            loading: false,
            lastUpdated: incoming.timestamp * 1000,
            current: {
              ...incoming,
              speed,
            },
            history,
          },
        };
      });
    } catch {
      const incoming = fallbackTelemetry;
      const point = {
        latitude: incoming.latitude,
        longitude: incoming.longitude,
        timestamp: incoming.timestamp,
      };
      set((state) => ({
        iss: {
          loading: false,
          lastUpdated: incoming.timestamp * 1000,
          current: {
            ...incoming,
            speed: incoming.orbitalVelocity,
          },
          history: [...state.iss.history, point].slice(-15),
        },
      }));
    }
  },
  refreshPeople: async () => {
    set((state) => ({ people: { ...state.people, loading: true } }));
    try {
      const incoming = await fetchPeopleInSpace();
      set({
        people: {
          count: incoming.number,
          list: incoming.people,
          loading: false,
        },
      });
    } catch {
      set({
        people: {
          count: fallbackCrew.number,
          list: fallbackCrew.people,
          loading: false,
        },
      });
    }
  },
  refreshNews: async () => {
    set((state) => ({ news: { ...state.news, loading: true } }));
    try {
      const incoming = await fetchNewsArticles();
      setCachedItem(NEWS_KEY, incoming.articles);
      set((state) => ({
        news: {
          ...state.news,
          loading: false,
          articles: incoming.articles.length ? incoming.articles : fallbackNews,
        },
      }));
    } catch {
      set((state) => ({
        news: {
          ...state.news,
          loading: false,
          articles: state.news.articles.length ? state.news.articles : fallbackNews,
        },
      }));
    }
  },
  refreshAll: async () => {
    await Promise.all([get().refreshIss(), get().refreshPeople(), get().refreshNews()]);
  },
  sendChatMessage: async (question) => {
    const userMessage = {
      id: `${Date.now()}-user`,
      role: "user",
      content: question,
      timestamp: Date.now(),
    };

    const nextMessages = [...get().chat.messages, userMessage].slice(-30);
    persistMessages(nextMessages);
    set((state) => ({
      chat: { ...state.chat, messages: nextMessages, loading: true, open: true },
    }));

    try {
      const payload = { question, context: summarizeContext(get()) };
      const result = await askOrbitalAi(payload);
      const assistantMessage = {
        id: `${Date.now()}-assistant`,
        role: "assistant",
        content: result.answer,
        timestamp: Date.now(),
      };
      const finalMessages = [...get().chat.messages, assistantMessage].slice(-30);
      persistMessages(finalMessages);
      set((state) => ({
        chat: { ...state.chat, loading: false, messages: finalMessages },
      }));
    } catch {
      const fallback = {
        id: `${Date.now()}-assistant-error`,
        role: "assistant",
        content: "Orbital AI could not complete that request. Try refreshing telemetry and asking again.",
        timestamp: Date.now(),
      };
      const finalMessages = [...get().chat.messages, fallback].slice(-30);
      persistMessages(finalMessages);
      set((state) => ({
        chat: { ...state.chat, loading: false, messages: finalMessages },
      }));
    }
  },
}));

export default useDashboardStore;
