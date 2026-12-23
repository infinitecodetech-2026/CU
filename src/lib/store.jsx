import { createContext, useContext, useEffect, useState } from "react";
import {
  ARTICLES,
  BANNERS,
  COMMITTEE,
  EVENTS,
  FOLDERS,
  HISTORY,
  MEMBERS,
  MEMORIAM,
} from "@/data/seed";

const STORAGE_KEY = "cu-batch18-archive-v2";
const SESSION_KEY = "cu-batch18-admin-session";

export const ADMIN_CREDENTIALS = {
  email: "admin@cubatch18.com",
  password: "admin",
};

const createSeedState = () => ({
  banners: BANNERS,
  events: EVENTS,
  folders: FOLDERS,
  members: MEMBERS,
  committee: COMMITTEE,
  history: HISTORY,
  articles: ARTICLES,
  memoriam: MEMORIAM,
  registrations: [],
});

const DataContext = createContext(null);

const makeId = (prefix) =>
  `${prefix}-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;

export function DataProvider({ children }) {
  const [data, setData] = useState(createSeedState);
  const [hydrated, setHydrated] = useState(false);
  const [admin, setAdmin] = useState(null);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const saved = JSON.parse(raw);
        if (saved && typeof saved === "object") {
          setData((prev) => ({ ...prev, ...saved }));
        }
      }
      const session = window.localStorage.getItem(SESSION_KEY);
      if (session) setAdmin(JSON.parse(session));
    } catch {
      /* ignore unreadable archive data */
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      /* storage may be full or blocked */
    }
  }, [data, hydrated]);

  const loginAdmin = (email, password) => {
    const matches =
      String(email).trim().toLowerCase() === ADMIN_CREDENTIALS.email &&
      String(password) === ADMIN_CREDENTIALS.password;
    if (!matches) return false;
    const session = { email: ADMIN_CREDENTIALS.email, name: "Batch 18 Admin" };
    setAdmin(session);
    try {
      window.localStorage.setItem(SESSION_KEY, JSON.stringify(session));
    } catch {
      /* ignore */
    }
    return true;
  };

  const logoutAdmin = () => {
    setAdmin(null);
    try {
      window.localStorage.removeItem(SESSION_KEY);
    } catch {
      /* ignore */
    }
  };

  const addBanner = (banner) =>
    setData((prev) => ({ ...prev, banners: [...prev.banners, { id: makeId("banner"), ...banner }] }));

  const updateBanner = (id, patch) =>
    setData((prev) => ({
      ...prev,
      banners: prev.banners.map((item) => (item.id === id ? { ...item, ...patch } : item)),
    }));

  const deleteBanner = (id) =>
    setData((prev) => ({ ...prev, banners: prev.banners.filter((item) => item.id !== id) }));

  const addFolder = (folder) => {
    const id = makeId("folder");
    setData((prev) => ({
      ...prev,
      folders: [...prev.folders, { id, photos: [], videos: [], ...folder }],
    }));
    return id;
  };

  const deleteFolder = (id) =>
    setData((prev) => ({ ...prev, folders: prev.folders.filter((item) => item.id !== id) }));

  const addPhoto = (folderId, photo) =>
    setData((prev) => ({
      ...prev,
      folders: prev.folders.map((folder) =>
        folder.id === folderId
          ? { ...folder, photos: [...folder.photos, { id: makeId("photo"), ...photo }] }
          : folder
      ),
    }));

  const deletePhoto = (folderId, photoId) =>
    setData((prev) => ({
      ...prev,
      folders: prev.folders.map((folder) =>
        folder.id === folderId
          ? { ...folder, photos: folder.photos.filter((photo) => photo.id !== photoId) }
          : folder
      ),
    }));

  const addVideo = (folderId, video) =>
    setData((prev) => ({
      ...prev,
      folders: prev.folders.map((folder) =>
        folder.id === folderId
          ? { ...folder, videos: [...folder.videos, { id: makeId("video"), ...video }] }
          : folder
      ),
    }));

  const deleteVideo = (folderId, videoId) =>
    setData((prev) => ({
      ...prev,
      folders: prev.folders.map((folder) =>
        folder.id === folderId
          ? { ...folder, videos: folder.videos.filter((video) => video.id !== videoId) }
          : folder
      ),
    }));

  const addEvent = (event) =>
    setData((prev) => ({ ...prev, events: [...prev.events, { id: makeId("event"), ...event }] }));

  const updateEvent = (id, patch) =>
    setData((prev) => ({
      ...prev,
      events: prev.events.map((item) => (item.id === id ? { ...item, ...patch } : item)),
    }));

  const deleteEvent = (id) =>
    setData((prev) => ({ ...prev, events: prev.events.filter((item) => item.id !== id) }));

  const addRegistration = (registration) =>
    setData((prev) => ({
      ...prev,
      registrations: [
        {
          id: makeId("reg"),
          status: "Pending",
          submittedAt: new Date().toISOString(),
          ...registration,
        },
        ...prev.registrations,
      ],
    }));

  const deleteRegistration = (id) =>
    setData((prev) => ({
      ...prev,
      registrations: prev.registrations.filter((item) => item.id !== id),
    }));

  const addArticle = (article) =>
    setData((prev) => ({ ...prev, articles: [{ id: makeId("article"), ...article }, ...prev.articles] }));

  const deleteArticle = (id) =>
    setData((prev) => ({ ...prev, articles: prev.articles.filter((item) => item.id !== id) }));

  const addMember = (member) =>
    setData((prev) => ({ ...prev, members: [{ id: makeId("member"), ...member }, ...prev.members] }));

  const deleteMember = (id) =>
    setData((prev) => ({ ...prev, members: prev.members.filter((item) => item.id !== id) }));

  const value = {
    data,
    admin,
    isReady: hydrated,
    loginAdmin,
    logoutAdmin,
    addBanner,
    updateBanner,
    deleteBanner,
    addFolder,
    deleteFolder,
    addPhoto,
    deletePhoto,
    addVideo,
    deleteVideo,
    addEvent,
    updateEvent,
    deleteEvent,
    addRegistration,
    deleteRegistration,
    addArticle,
    deleteArticle,
    addMember,
    deleteMember,
  };

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
}

export function useData() {
  const context = useContext(DataContext);
  if (!context) throw new Error("useData must be used within DataProvider");
  return context;
}