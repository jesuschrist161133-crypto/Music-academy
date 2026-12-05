import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import { onAuthStateChanged, signInWithPopup, signOut, type User as FirebaseUser } from "firebase/auth";
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  where,
} from "firebase/firestore";
import type { AcademyCatalog, AuthUser, DigitalProduct, ProductOrder, QuizAttempt } from "../data/types.ts";
import { COMPOSERS_DATA, PERIODS_DATA } from "../data/catalog-people-eras.ts";
import { INSTRUMENTS_DATA, THEORY_DATA } from "../data/catalog-theory-inst.ts";
import {
  ARTICLES_DATA,
  COURSES_DATA,
  DICTIONARY_DATA,
  LISTENING_ROOM_DATA,
  PRODUCTS_DATA,
  SHEET_MUSIC_DATA,
  WORKS_DATA,
} from "../data/catalog-works-academy.ts";
import { auth, db, googleAuthProvider, handleFirestoreError, OperationType } from "./firebase.ts";
import { initExternalAnalytics } from "./seo.ts";

function createFallbackCatalog(): AcademyCatalog {
  return {
    periods: PERIODS_DATA,
    composers: COMPOSERS_DATA,
    theory: THEORY_DATA,
    instruments: INSTRUMENTS_DATA,
    works: WORKS_DATA,
    courses: COURSES_DATA,
    dictionary: DICTIONARY_DATA,
    scores: SHEET_MUSIC_DATA,
    listening: LISTENING_ROOM_DATA,
    products: PRODUCTS_DATA.map((p) => ({ ...p, currency: "BRL" })),
    articles: ARTICLES_DATA,
    settings: {
      premiumMonthlyPriceCents: 3990,
      premiumAnnualPriceCents: 34900,
      currency: "BRL",
      adsenseEnabled: false,
    },
  };
}

const BOOTSTRAP_ADMIN_EMAIL = "jesuschrist161133@gmail.com";

interface StudentPortalState {
  favoriteComposerIds: string[];
  savedArticleIds: string[];
  enrolledCourseIds: string[];
  completedLessons: { courseSlug: string; lessonId: string; completedAt: string }[];
  quizAttempts: QuizAttempt[];
  orders: ProductOrder[];
}

interface AcademyContextValue {
  catalog: AcademyCatalog | null;
  loadingCatalog: boolean;
  authReady: boolean;
  firebaseUser: FirebaseUser | null;
  user: AuthUser | null;
  token: string | null;
  portal: StudentPortalState | null;
  refreshCatalog: () => Promise<void>;
  refreshPortal: () => Promise<void>;
  setSession: (user: AuthUser | null, token: string | null) => void;
  signInWithGoogle: () => Promise<{ ok: boolean; error?: string }>;
  logout: () => Promise<void>;
  apiRequest: <T = unknown>(url: string, options?: RequestInit) => Promise<{ ok: boolean; status: number; data: T }>;
}

const AcademyContext = createContext<AcademyContextValue | null>(null);

function sanitizeDocId(raw: string): string {
  return raw.replace(/[^a-zA-Z0-9_-]/g, "_").slice(0, 128);
}

export function AcademyProvider({ children }: { children: React.ReactNode }) {
  const [catalog, setCatalog] = useState<AcademyCatalog | null>(() => createFallbackCatalog());
  const [loadingCatalog, setLoadingCatalog] = useState(true);
  const [authReady, setAuthReady] = useState(false);
  const [firebaseUser, setFirebaseUser] = useState<FirebaseUser | null>(null);
  const [user, setUser] = useState<AuthUser | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [portal, setPortal] = useState<StudentPortalState | null>(null);

  const mirrorActionToFirestore = useCallback(
    async (uid: string, url: string, bodyJson: Record<string, unknown>) => {
      if (url === "/api/student/action") {
        const action = String(bodyJson.action || "");
        if (action === "toggle_favorite_composer" && bodyJson.composerId) {
          const id = sanitizeDocId(String(bodyJson.composerId));
          const path = `users/${uid}/favoriteComposers/${id}`;
          try {
            const ref = doc(db, "users", uid, "favoriteComposers", id);
            const snap = await getDoc(ref);
            if (snap.exists()) {
              await deleteDoc(ref);
            } else {
              await setDoc(ref, { userId: uid, composerId: id, createdAt: serverTimestamp() });
            }
          } catch (err) {
            handleFirestoreError(err, OperationType.WRITE, path);
          }
        } else if (action === "toggle_save_article" && bodyJson.articleId) {
          const id = sanitizeDocId(String(bodyJson.articleId));
          const path = `users/${uid}/savedArticles/${id}`;
          try {
            const ref = doc(db, "users", uid, "savedArticles", id);
            const snap = await getDoc(ref);
            if (snap.exists()) {
              await deleteDoc(ref);
            } else {
              await setDoc(ref, { userId: uid, articleId: id, createdAt: serverTimestamp() });
            }
          } catch (err) {
            handleFirestoreError(err, OperationType.WRITE, path);
          }
        } else if (action === "enroll_course" && bodyJson.courseId) {
          const id = sanitizeDocId(String(bodyJson.courseId));
          const slug = sanitizeDocId(String(bodyJson.courseSlug || id));
          const path = `users/${uid}/enrollments/${id}`;
          try {
            await setDoc(doc(db, "users", uid, "enrollments", id), {
              userId: uid,
              courseId: id,
              courseSlug: slug,
              enrolledAt: serverTimestamp(),
            });
          } catch (err) {
            handleFirestoreError(err, OperationType.WRITE, path);
          }
        } else if (action === "complete_lesson" && bodyJson.courseSlug && bodyJson.lessonId) {
          const courseSlug = sanitizeDocId(String(bodyJson.courseSlug));
          const lessonId = sanitizeDocId(String(bodyJson.lessonId));
          const progressId = sanitizeDocId(`${courseSlug}__${lessonId}`);
          const path = `users/${uid}/lessonProgress/${progressId}`;
          try {
            await setDoc(doc(db, "users", uid, "lessonProgress", progressId), {
              userId: uid,
              courseSlug,
              lessonId,
              completedAt: serverTimestamp(),
            });
          } catch (err) {
            handleFirestoreError(err, OperationType.WRITE, path);
          }
        } else if (action === "record_quiz" && bodyJson.topic) {
          const attemptId = `quiz_${Date.now()}`;
          const path = `users/${uid}/quizAttempts/${attemptId}`;
          try {
            await setDoc(doc(db, "users", uid, "quizAttempts", attemptId), {
              userId: uid,
              topic: String(bodyJson.topic).slice(0, 160),
              score: Number(bodyJson.score || 0),
              total: Math.max(1, Number(bodyJson.total || 1)),
              createdAt: serverTimestamp(),
            });
          } catch (err) {
            handleFirestoreError(err, OperationType.WRITE, path);
          }
        }
      } else if (url === "/api/admin/manage") {
        const entity = String(bodyJson.entity || "");
        const data = (bodyJson.data || {}) as Record<string, unknown>;
        if (entity === "settings") {
          const path = "catalogOverrides/settings";
          try {
            await setDoc(doc(db, "catalogOverrides", "settings"), {
              premiumMonthlyPriceCents:
                data.premiumMonthlyPriceCents == null || data.premiumMonthlyPriceCents === ""
                  ? null
                  : Number(data.premiumMonthlyPriceCents),
              premiumAnnualPriceCents:
                data.premiumAnnualPriceCents == null || data.premiumAnnualPriceCents === ""
                  ? null
                  : Number(data.premiumAnnualPriceCents),
              currency: String(data.currency || "BRL").toUpperCase(),
              adsenseEnabled: Boolean(data.adsenseEnabled),
              updatedAt: serverTimestamp(),
            });
          } catch (err) {
            handleFirestoreError(err, OperationType.WRITE, path);
          }
        } else if (entity === "product_price" && data.id) {
          const productId = sanitizeDocId(String(data.id));
          const path = `productConfigs/${productId}`;
          try {
            await setDoc(doc(db, "productConfigs", productId), {
              productId,
              priceCents: data.priceCents == null || data.priceCents === "" ? null : Number(data.priceCents),
              currency: String(data.currency || "BRL").toUpperCase(),
              active: data.active ?? true,
              isPremiumFree: Boolean(data.isPremiumFree),
              updatedAt: serverTimestamp(),
            });
          } catch (err) {
            handleFirestoreError(err, OperationType.WRITE, path);
          }
        }
      }
    },
    []
  );

  const apiRequest = useCallback(
    async <T = unknown,>(url: string, options: RequestInit = {}): Promise<{ ok: boolean; status: number; data: T }> => {
      let activeToken = token;
      if (firebaseUser) {
        try {
          activeToken = await firebaseUser.getIdToken();
        } catch {
          // fallback to existing in-memory token
        }
      }

      const headers = new Headers(options.headers || {});
      if (!headers.has("Content-Type") && options.body) {
        headers.set("Content-Type", "application/json");
      }
      if (activeToken) {
        headers.set("Authorization", `Bearer ${activeToken}`);
      }
      try {
        const res = await fetch(url, { ...options, headers });
        const contentType = res.headers.get("content-type") || "";
        let data = {} as T;
        if (contentType.includes("application/json")) {
          try {
            data = (await res.json()) as T;
          } catch {
            // non-JSON response
          }
        }

        if (res.ok && firebaseUser && options.body && typeof options.body === "string") {
          try {
            const parsedBody = JSON.parse(options.body) as Record<string, unknown>;
            await mirrorActionToFirestore(firebaseUser.uid, url, parsedBody);
          } catch {
            // ignore non-JSON or mirrored errors handled via handleFirestoreError
          }
          return { ok: true, status: res.status, data };
        }

        if (!res.ok && firebaseUser && url === "/api/student/action" && options.body && typeof options.body === "string") {
          try {
            const parsedBody = JSON.parse(options.body) as Record<string, unknown>;
            await mirrorActionToFirestore(firebaseUser.uid, url, parsedBody);
            return { ok: true, status: 200, data };
          } catch {
            // fall through to original status
          }
        }

        return { ok: res.ok && contentType.includes("application/json"), status: res.status, data };
      } catch {
        if (firebaseUser && url === "/api/student/action" && options.body && typeof options.body === "string") {
          try {
            const parsedBody = JSON.parse(options.body) as Record<string, unknown>;
            await mirrorActionToFirestore(firebaseUser.uid, url, parsedBody);
            return { ok: true, status: 200, data: {} as T };
          } catch {
            // ignore
          }
        }
        return { ok: false, status: 0, data: {} as T };
      }
    },
    [token, firebaseUser, mirrorActionToFirestore]
  );

  const refreshCatalog = useCallback(async () => {
    setLoadingCatalog(true);
    try {
      let data: AcademyCatalog = createFallbackCatalog();
      try {
        const res = await fetch("/api/catalog");
        const contentType = res.headers.get("content-type") || "";
        if (res.ok && contentType.includes("application/json")) {
          data = (await res.json()) as AcademyCatalog;
        }
      } catch {
        // fallback estático já carregado para hospedagens sem servidor Node
      }

      try {
        const settingsSnap = await getDoc(doc(db, "catalogOverrides", "settings"));
        if (settingsSnap.exists()) {
          const s = settingsSnap.data() as Partial<AcademyCatalog["settings"]>;
          data.settings = {
            premiumMonthlyPriceCents: s.premiumMonthlyPriceCents ?? data.settings.premiumMonthlyPriceCents,
            premiumAnnualPriceCents: s.premiumAnnualPriceCents ?? data.settings.premiumAnnualPriceCents,
            currency: s.currency || data.settings.currency,
            adsenseEnabled: s.adsenseEnabled ?? data.settings.adsenseEnabled,
          };
        }
        const prodSnaps = await getDocs(query(collection(db, "productConfigs"), limit(50)));
        if (!prodSnaps.empty) {
          const map = new Map<string, Partial<DigitalProduct>>();
          prodSnaps.forEach((d) => {
            map.set(d.id, d.data() as Partial<DigitalProduct>);
          });
          data.products = data.products.map((p) => {
            const cfg = map.get(p.id);
            return cfg
              ? {
                  ...p,
                  priceCents: cfg.priceCents !== undefined ? cfg.priceCents : p.priceCents,
                  currency: cfg.currency || p.currency,
                  active: cfg.active ?? p.active,
                  isPremiumFree: cfg.isPremiumFree ?? p.isPremiumFree,
                }
              : p;
          });
        }
      } catch {
        // public overrides optional if offline
      }
      setCatalog(data);
      initExternalAnalytics(data.settings.adsenseEnabled);
    } finally {
      setLoadingCatalog(false);
    }
  }, []);

  const syncFirebaseUserToFirestore = useCallback(async (fbUser: FirebaseUser): Promise<AuthUser> => {
    const uid = fbUser.uid;
    const isBootstrapAdmin =
      fbUser.emailVerified && (fbUser.email || "").toLowerCase() === BOOTSTRAP_ADMIN_EMAIL;
    const userRef = doc(db, "users", uid);
    const privateRef = doc(db, "users", uid, "private", "info");

    try {
      const snap = await getDoc(userRef);
      if (!snap.exists()) {
        const role = isBootstrapAdmin ? "ADMIN" : "STUDENT";
        const subscriptionTier = isBootstrapAdmin ? "PREMIUM" : "FREE";
        const subscriptionStatus = isBootstrapAdmin ? "ACTIVE" : "INACTIVE";
        await setDoc(userRef, {
          uid,
          displayName: (fbUser.displayName || fbUser.email || "Estudante").slice(0, 120),
          role,
          subscriptionTier,
          subscriptionStatus,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
        await setDoc(privateRef, {
          uid,
          email: (fbUser.email || "").toLowerCase(),
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
        return {
          id: uid,
          name: fbUser.displayName || fbUser.email || "Estudante",
          email: fbUser.email || "",
          role,
          subscriptionTier,
          subscriptionStatus,
          createdAt: new Date().toISOString(),
        };
      }
      const d = snap.data() as {
        displayName?: string;
        role?: "STUDENT" | "ADMIN";
        subscriptionTier?: "FREE" | "PREMIUM";
        subscriptionStatus?: "INACTIVE" | "ACTIVE" | "CANCELED";
      };
      return {
        id: uid,
        name: d.displayName || fbUser.displayName || "Estudante",
        email: fbUser.email || "",
        role: isBootstrapAdmin ? "ADMIN" : d.role || "STUDENT",
        subscriptionTier: isBootstrapAdmin ? "PREMIUM" : d.subscriptionTier || "FREE",
        subscriptionStatus: isBootstrapAdmin ? "ACTIVE" : d.subscriptionStatus || "INACTIVE",
        createdAt: new Date().toISOString(),
      };
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, `users/${uid}`);
    }
  }, []);

  const refreshPortal = useCallback(async () => {
    if (!token && !firebaseUser) {
      setPortal(null);
      return;
    }

    let activeToken = token;
    if (firebaseUser) {
      try {
        activeToken = await firebaseUser.getIdToken();
      } catch {
        // use cached token
      }
    }
    if (!activeToken) return;

    const mergedPortal: StudentPortalState = {
      favoriteComposerIds: [],
      savedArticleIds: [],
      enrolledCourseIds: [],
      completedLessons: [],
      quizAttempts: [],
      orders: [],
    };

    try {
      const res = await fetch("/api/student/portal", {
        headers: { Authorization: `Bearer ${activeToken}` },
      });
      const contentType = res.headers.get("content-type") || "";
      if (res.ok && contentType.includes("application/json")) {
        const data = await res.json();
        setUser(data.user);
        mergedPortal.favoriteComposerIds = data.favoriteComposerIds || [];
        mergedPortal.savedArticleIds = data.savedArticleIds || [];
        mergedPortal.enrolledCourseIds = data.enrolledCourseIds || [];
        mergedPortal.completedLessons = data.completedLessons || [];
        mergedPortal.quizAttempts = data.quizAttempts || [];
        mergedPortal.orders = data.orders || [];
      } else if (res.status === 401 && !firebaseUser) {
        setUser(null);
        setToken(null);
        setPortal(null);
        return;
      }
    } catch {
      // portal API optional when running statically; Firestore sync continues below
    }

    if (authReady && firebaseUser) {
      const uid = firebaseUser.uid;
      try {
        const [favSnap, artSnap, enrSnap, progSnap, quizSnap] = await Promise.all([
          getDocs(query(collection(db, "users", uid, "favoriteComposers"), where("userId", "==", uid), limit(100))),
          getDocs(query(collection(db, "users", uid, "savedArticles"), where("userId", "==", uid), limit(100))),
          getDocs(query(collection(db, "users", uid, "enrollments"), where("userId", "==", uid), limit(100))),
          getDocs(query(collection(db, "users", uid, "lessonProgress"), where("userId", "==", uid), limit(100))),
          getDocs(query(collection(db, "users", uid, "quizAttempts"), where("userId", "==", uid), limit(50))),
        ]);

        const favSet = new Set(mergedPortal.favoriteComposerIds);
        favSnap.forEach((d) => favSet.add(String(d.data().composerId || d.id)));
        mergedPortal.favoriteComposerIds = Array.from(favSet);

        const artSet = new Set(mergedPortal.savedArticleIds);
        artSnap.forEach((d) => artSet.add(String(d.data().articleId || d.id)));
        mergedPortal.savedArticleIds = Array.from(artSet);

        const enrSet = new Set(mergedPortal.enrolledCourseIds);
        enrSnap.forEach((d) => enrSet.add(String(d.data().courseId || d.id)));
        mergedPortal.enrolledCourseIds = Array.from(enrSet);

        const lessonMap = new Map(mergedPortal.completedLessons.map((l) => [`${l.courseSlug}:${l.lessonId}`, l]));
        progSnap.forEach((d) => {
          const item = d.data() as { courseSlug: string; lessonId: string };
          const k = `${item.courseSlug}:${item.lessonId}`;
          if (!lessonMap.has(k)) {
            lessonMap.set(k, {
              courseSlug: item.courseSlug,
              lessonId: item.lessonId,
              completedAt: new Date().toISOString(),
            });
          }
        });
        mergedPortal.completedLessons = Array.from(lessonMap.values());

        if (mergedPortal.quizAttempts.length === 0 && !quizSnap.empty) {
          quizSnap.forEach((d) => {
            const q = d.data() as { topic: string; score: number; total: number };
            mergedPortal.quizAttempts.push({
              id: d.id,
              userId: uid,
              topic: q.topic,
              score: q.score,
              total: q.total,
              createdAt: new Date().toISOString(),
            });
          });
        }
      } catch (err) {
        handleFirestoreError(err, OperationType.LIST, `users/${uid}/portal`);
      }
    }

    setPortal(mergedPortal);
  }, [token, firebaseUser, authReady]);

  useEffect(() => {
    refreshCatalog();
  }, [refreshCatalog]);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (fbUser) => {
      setFirebaseUser(fbUser);
      if (fbUser) {
        try {
          const idToken = await fbUser.getIdToken();
          setToken(idToken);
          const syncedUser = await syncFirebaseUserToFirestore(fbUser);
          setUser((prev) => prev || syncedUser);
        } catch (err) {
          console.error("Erro ao sincronizar sessão Firebase:", err);
        }
      }
      setAuthReady(true);
    });
    return unsub;
  }, [syncFirebaseUserToFirestore]);

  useEffect(() => {
    if (authReady && (token || firebaseUser)) {
      void refreshPortal();
    }
  }, [authReady, token, firebaseUser, refreshPortal]);

  const signInWithGoogle = useCallback(async () => {
    try {
      const cred = await signInWithPopup(auth, googleAuthProvider);
      const idToken = await cred.user.getIdToken();
      setFirebaseUser(cred.user);
      setToken(idToken);
      const synced = await syncFirebaseUserToFirestore(cred.user);
      setUser(synced);
      return { ok: true };
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Não foi possível entrar com sua conta Google neste momento.";
      return { ok: false, error: message };
    }
  }, [syncFirebaseUserToFirestore]);

  const setSession = useCallback((nextUser: AuthUser | null, nextToken: string | null) => {
    setUser(nextUser);
    setToken(nextToken);
    if (!nextToken) setPortal(null);
  }, []);

  const logout = useCallback(async () => {
    await signOut(auth).catch(() => null);
    setFirebaseUser(null);
    setUser(null);
    setToken(null);
    setPortal(null);
  }, []);

  return (
    <AcademyContext.Provider
      value={{
        catalog,
        loadingCatalog,
        authReady,
        firebaseUser,
        user,
        token,
        portal,
        refreshCatalog,
        refreshPortal,
        setSession,
        signInWithGoogle,
        logout,
        apiRequest,
      }}
    >
      {children}
    </AcademyContext.Provider>
  );
}

export function useAcademy() {
  const ctx = useContext(AcademyContext);
  if (!ctx) throw new Error("useAcademy must be used inside AcademyProvider");
  return ctx;
}
