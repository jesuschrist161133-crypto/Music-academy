import "dotenv/config";
import crypto from "crypto";
import fs from "fs";
import path from "path";
import express from "express";
import Stripe from "stripe";
import { fileURLToPath } from "url";
import { createServer as createViteServer } from "vite";
import firebaseConfig from "./firebase-applet-config.json";
import { PERIODS_DATA, COMPOSERS_DATA } from "./src/data/catalog-people-eras.ts";
import { THEORY_DATA, INSTRUMENTS_DATA } from "./src/data/catalog-theory-inst.ts";
import {
  WORKS_DATA,
  COURSES_DATA,
  DICTIONARY_DATA,
  SHEET_MUSIC_DATA,
  LISTENING_ROOM_DATA,
  PRODUCTS_DATA,
  ARTICLES_DATA,
} from "./src/data/catalog-works-academy.ts";
import { renderDigitalEditionHtml } from "./src/data/digital-editions.ts";
import type {
  Article,
  AuthUser,
  Composer,
  ContactMessage,
  Course,
  DictionaryTerm,
  DigitalProduct,
  GreatWork,
  Instrument,
  ListeningEntry,
  MusicalPeriod,
  ProductOrder,
  QuizAttempt,
  SheetMusicItem,
  SiteSettings,
  TheoryModule,
} from "./src/data/types.ts";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = path.resolve(__dirname, "data");
const DB_FILE = path.resolve(DATA_DIR, "academy-db.json");
const SESSION_SECRET = process.env.SESSION_SECRET || crypto.randomBytes(32).toString("hex");
const TARGET_LOCALE = "pt-BR";
const BOOTSTRAP_ADMIN_EMAIL = "jesuschrist161133@gmail.com";
const SUPPORTED_CURRENCIES = new Set(["BRL", "USD", "EUR"]);

interface StoredUser extends AuthUser {
  passwordHash: string;
  stripeCustomerId?: string;
  stripeSubscriptionId?: string;
}

interface EnrollmentRecord {
  userId: string;
  courseId: string;
  enrolledAt: string;
}

interface LessonProgressRecord {
  userId: string;
  courseSlug: string;
  lessonId: string;
  completedAt: string;
}

interface SavedArticleRecord {
  userId: string;
  articleId: string;
}

interface FavoriteComposerRecord {
  userId: string;
  composerId: string;
}

interface NewsletterSubscriber {
  id: string;
  email: string;
  interests: string[];
  consentAccepted: boolean;
  unsubscribeToken: string;
  active: boolean;
  createdAt: string;
}

interface AcademyDatabase {
  locale?: string;
  periods: MusicalPeriod[];
  composers: Composer[];
  theory: TheoryModule[];
  instruments: Instrument[];
  works: GreatWork[];
  courses: Course[];
  dictionary: DictionaryTerm[];
  scores: SheetMusicItem[];
  listening: ListeningEntry[];
  products: DigitalProduct[];
  articles: Article[];
  settings: SiteSettings;
  users: StoredUser[];
  enrollments: EnrollmentRecord[];
  lessonProgress: LessonProgressRecord[];
  quizAttempts: QuizAttempt[];
  savedArticles: SavedArticleRecord[];
  favoriteComposers: FavoriteComposerRecord[];
  orders: ProductOrder[];
  subscribers: NewsletterSubscriber[];
  contactMessages?: ContactMessage[];
  brlPricingSeeded?: boolean;
}

function createInitialDb(): AcademyDatabase {
  return {
    locale: TARGET_LOCALE,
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
    users: [],
    enrollments: [],
    lessonProgress: [],
    quizAttempts: [],
    savedArticles: [],
    favoriteComposers: [],
    orders: [],
    subscribers: [],
    contactMessages: [],
    brlPricingSeeded: true,
  };
}

function loadDb(): AcademyDatabase {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  if (!fs.existsSync(DB_FILE)) {
    const initial = createInitialDb();
    fs.writeFileSync(DB_FILE, JSON.stringify(initial, null, 2), "utf8");
    return initial;
  }
  try {
    const raw = fs.readFileSync(DB_FILE, "utf8");
    const parsed = JSON.parse(raw) as AcademyDatabase;
    if (parsed.locale !== TARGET_LOCALE) {
      const migrated: AcademyDatabase = {
        ...parsed,
        locale: TARGET_LOCALE,
        periods: PERIODS_DATA,
        composers: COMPOSERS_DATA,
        theory: THEORY_DATA,
        instruments: INSTRUMENTS_DATA,
        works: WORKS_DATA,
        courses: COURSES_DATA,
        dictionary: DICTIONARY_DATA,
        scores: SHEET_MUSIC_DATA,
        listening: LISTENING_ROOM_DATA,
        products: PRODUCTS_DATA,
        articles: ARTICLES_DATA,
        contactMessages: parsed.contactMessages || [],
      };
      fs.writeFileSync(DB_FILE, JSON.stringify(migrated, null, 2), "utf8");
      return migrated;
    }
    let seedUpdated = false;
    const existingComposerSlugs = new Set((parsed.composers || []).map((c) => c.slug));
    for (const seedComposer of COMPOSERS_DATA) {
      if (!existingComposerSlugs.has(seedComposer.slug)) {
        parsed.composers.push(seedComposer);
        seedUpdated = true;
      }
    }
    const existingWorkSlugs = new Set((parsed.works || []).map((w) => w.slug));
    for (const seedWork of WORKS_DATA) {
      if (!existingWorkSlugs.has(seedWork.slug)) {
        parsed.works.push(seedWork);
        seedUpdated = true;
      }
    }
    const existingScoreSlugs = new Set((parsed.scores || []).map((s) => s.slug));
    for (const seedScore of SHEET_MUSIC_DATA) {
      if (!existingScoreSlugs.has(seedScore.slug)) {
        parsed.scores.push(seedScore);
        seedUpdated = true;
      }
    }
    const existingListeningSlugs = new Set((parsed.listening || []).map((l) => l.slug));
    for (const seedListen of LISTENING_ROOM_DATA) {
      if (!existingListeningSlugs.has(seedListen.slug)) {
        parsed.listening.push(seedListen);
        seedUpdated = true;
      }
    }
    if (parsed.settings && parsed.settings.premiumMonthlyPriceCents == null) {
      parsed.settings.premiumMonthlyPriceCents = 3990;
      parsed.settings.currency = "BRL";
      seedUpdated = true;
    }
    if (parsed.settings && parsed.settings.premiumAnnualPriceCents == null) {
      parsed.settings.premiumAnnualPriceCents = 34900;
      seedUpdated = true;
    }
    if (!parsed.brlPricingSeeded) {
      if (parsed.settings && parsed.settings.currency === "USD" && parsed.settings.premiumMonthlyPriceCents === 3990) {
        parsed.settings.currency = "BRL";
      }
      if (Array.isArray(parsed.products)) {
        const seedProductMap = new Map(PRODUCTS_DATA.map((p) => [p.id, p]));
        for (const prod of parsed.products) {
          const seedP = seedProductMap.get(prod.id);
          if (seedP && (prod.priceCents == null || (prod.currency === "USD" && prod.priceCents === seedP.priceCents))) {
            prod.priceCents = seedP.priceCents;
            prod.currency = "BRL";
          }
        }
      }
      parsed.brlPricingSeeded = true;
      seedUpdated = true;
    }
    if (!parsed.contactMessages) {
      parsed.contactMessages = [];
      seedUpdated = true;
    }
    if (seedUpdated) {
      fs.writeFileSync(DB_FILE, JSON.stringify(parsed, null, 2), "utf8");
    }
    return parsed;
  } catch {
    const initial = createInitialDb();
    fs.writeFileSync(DB_FILE, JSON.stringify(initial, null, 2), "utf8");
    return initial;
  }
}

let db: AcademyDatabase = loadDb();

function saveDb() {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  const tmpFile = `${DB_FILE}.tmp`;
  fs.writeFileSync(tmpFile, JSON.stringify(db, null, 2), "utf8");
  fs.renameSync(tmpFile, DB_FILE);
}

function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${derived}`;
}

function verifyPassword(password: string, stored: string): boolean {
  const [salt, hash] = stored.split(":");
  if (!salt || !hash) return false;
  const derived = crypto.scryptSync(password, salt, 64).toString("hex");
  const a = Buffer.from(hash, "hex");
  const b = Buffer.from(derived, "hex");
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

function signToken(payload: { userId: string; role: string }): string {
  const data = Buffer.from(
    JSON.stringify({ ...payload, exp: Date.now() + 1000 * 60 * 60 * 24 * 7 })
  ).toString("base64url");
  const sig = crypto.createHmac("sha256", SESSION_SECRET).update(data).digest("base64url");
  return `${data}.${sig}`;
}

function verifyToken(token: string): { userId: string; role: string } | null {
  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const [data, sig] = parts;
  const expected = crypto.createHmac("sha256", SESSION_SECRET).update(data).digest("base64url");
  if (sig.length !== expected.length) return null;
  if (!crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected))) return null;
  try {
    const parsed = JSON.parse(Buffer.from(data, "base64url").toString("utf8"));
    if (typeof parsed.exp !== "number" || parsed.exp < Date.now()) return null;
    return { userId: String(parsed.userId), role: String(parsed.role) };
  } catch {
    return null;
  }
}

function sanitizeUser(u: StoredUser): AuthUser {
  return {
    id: u.id,
    name: u.name,
    email: u.email,
    role: u.role,
    subscriptionTier: u.subscriptionTier,
    subscriptionStatus: u.subscriptionStatus,
    createdAt: u.createdAt,
  };
}

interface CachedCerts {
  certs: Record<string, string>;
  expiresAt: number;
}

let googleCertsCache: CachedCerts | null = null;

async function getGooglePublicCerts(): Promise<Record<string, string>> {
  if (googleCertsCache && Date.now() < googleCertsCache.expiresAt) {
    return googleCertsCache.certs;
  }
  const resp = await fetch(
    "https://www.googleapis.com/robot/v1/metadata/x509/securetoken@system.gserviceaccount.com"
  );
  if (!resp.ok) {
    throw new Error("Não foi possível obter certificados públicos do Firebase.");
  }
  const cacheHeader = resp.headers.get("cache-control") || "";
  const maxAgeMatch = /max-age=(\d+)/.exec(cacheHeader);
  const maxAgeSec = maxAgeMatch ? Number(maxAgeMatch[1]) : 3600;
  const certs = (await resp.json()) as Record<string, string>;
  googleCertsCache = {
    certs,
    expiresAt: Date.now() + maxAgeSec * 1000,
  };
  return certs;
}

interface VerifiedFirebaseClaims {
  sub: string;
  email: string;
  emailVerified: boolean;
  name: string;
}

async function verifyFirebaseIdToken(idToken: string): Promise<VerifiedFirebaseClaims | null> {
  const parts = idToken.split(".");
  if (parts.length !== 3) return null;
  const [encodedHeader, encodedPayload, encodedSig] = parts;

  try {
    const header = JSON.parse(Buffer.from(encodedHeader, "base64url").toString("utf8")) as {
      alg?: string;
      kid?: string;
    };
    if (header.alg !== "RS256" || !header.kid) return null;

    const certs = await getGooglePublicCerts();
    const cert = certs[header.kid];
    if (!cert) return null;

    const verifier = crypto.createVerify("RSA-SHA256");
    verifier.update(`${encodedHeader}.${encodedPayload}`);
    verifier.end();
    const signatureValid = verifier.verify(cert, Buffer.from(encodedSig, "base64url"));
    if (!signatureValid) return null;

    const payload = JSON.parse(Buffer.from(encodedPayload, "base64url").toString("utf8")) as {
      aud?: string;
      iss?: string;
      sub?: string;
      exp?: number;
      iat?: number;
      email?: string;
      email_verified?: boolean;
      name?: string;
    };

    const projectId = firebaseConfig.projectId;
    const nowSec = Math.floor(Date.now() / 1000);
    if (payload.aud !== projectId) return null;
    if (payload.iss !== `https://securetoken.google.com/${projectId}`) return null;
    if (!payload.sub || typeof payload.sub !== "string") return null;
    if (typeof payload.exp !== "number" || payload.exp <= nowSec) return null;
    if (typeof payload.iat !== "number" || payload.iat > nowSec + 300) return null;

    return {
      sub: payload.sub,
      email: String(payload.email || "").trim().toLowerCase(),
      emailVerified: Boolean(payload.email_verified),
      name: String(payload.name || payload.email || "Estudante").trim(),
    };
  } catch {
    return null;
  }
}

async function resolveAuthUser(req: express.Request): Promise<StoredUser | null> {
  const auth = req.headers.authorization;
  if (!auth || !auth.startsWith("Bearer ")) return null;
  const token = auth.slice(7).trim();
  if (!token) return null;

  const verifiedLocal = verifyToken(token);
  if (verifiedLocal) {
    return db.users.find((u) => u.id === verifiedLocal.userId) || null;
  }

  const fbClaims = await verifyFirebaseIdToken(token);
  if (!fbClaims) return null;

  const isBootstrapAdmin = fbClaims.emailVerified && fbClaims.email === BOOTSTRAP_ADMIN_EMAIL;
  let user = db.users.find(
    (u) => u.id === fbClaims.sub || (fbClaims.email && u.email.toLowerCase() === fbClaims.email)
  );

  if (!user) {
    user = {
      id: fbClaims.sub,
      name: fbClaims.name || "Estudante",
      email: fbClaims.email || `${fbClaims.sub}@firebase.local`,
      passwordHash: "",
      role: isBootstrapAdmin ? "ADMIN" : "STUDENT",
      subscriptionTier: isBootstrapAdmin ? "PREMIUM" : "FREE",
      subscriptionStatus: isBootstrapAdmin ? "ACTIVE" : "INACTIVE",
      createdAt: new Date().toISOString(),
    };
    db.users.push(user);
    saveDb();
  } else if (isBootstrapAdmin && user.role !== "ADMIN") {
    user.role = "ADMIN";
    user.subscriptionTier = "PREMIUM";
    user.subscriptionStatus = "ACTIVE";
    saveDb();
  }

  return user;
}

function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function escapeXml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

async function startServer() {
  const app = express();

  // Webhook Stripe (Requer corpo bruto antes do express.json())
  app.post("/api/stripe/webhook", express.raw({ type: "application/json" }), (req, res) => {
    const secret = process.env.STRIPE_SECRET_KEY;
    const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
    if (!secret || !webhookSecret) {
      return res.status(503).json({ error: "STRIPE_SECRET_KEY ou STRIPE_WEBHOOK_SECRET não configurados." });
    }

    const sig = req.headers["stripe-signature"];
    if (!sig || typeof sig !== "string") {
      return res.status(400).json({ error: "Cabeçalho stripe-signature ausente." });
    }

    let event: Stripe.Event;
    try {
      const stripe = new Stripe(secret);
      event = stripe.webhooks.constructEvent(req.body as Buffer, sig, webhookSecret);
    } catch {
      return res.status(400).json({ error: "Assinatura de webhook Stripe inválida." });
    }

    if (event.type === "checkout.session.completed") {
      const session = event.data.object as Stripe.Checkout.Session;
      const metaUserId = session.metadata?.userId;
      const customerEmail = (session.customer_email || session.customer_details?.email || "").toLowerCase();
      const targetUser = db.users.find(
        (u) => (metaUserId && u.id === metaUserId) || (customerEmail && u.email.toLowerCase() === customerEmail)
      );

      if (session.metadata?.kind === "subscription" && targetUser) {
        targetUser.subscriptionTier = "PREMIUM";
        targetUser.subscriptionStatus = "ACTIVE";
        if (typeof session.customer === "string") targetUser.stripeCustomerId = session.customer;
        if (typeof session.subscription === "string") targetUser.stripeSubscriptionId = session.subscription;
        saveDb();
      } else if (session.metadata?.productId) {
        const order = db.orders.find(
          (o) =>
            o.stripeSessionId === session.id ||
            (targetUser && o.userId === targetUser.id && o.productId === session.metadata?.productId)
        );
        if (order) {
          order.status = "PAID";
          order.stripeSessionId = session.id;
          saveDb();
        }
      }
    } else if (event.type === "customer.subscription.updated") {
      const sub = event.data.object as Stripe.Subscription;
      const customerId = typeof sub.customer === "string" ? sub.customer : "";
      const targetUser = db.users.find((u) => u.stripeSubscriptionId === sub.id || u.stripeCustomerId === customerId);
      if (targetUser) {
        const active = sub.status === "active" || sub.status === "trialing";
        targetUser.subscriptionTier = active ? "PREMIUM" : "FREE";
        targetUser.subscriptionStatus = active ? "ACTIVE" : sub.status === "canceled" ? "CANCELED" : "INACTIVE";
        saveDb();
      }
    } else if (event.type === "customer.subscription.deleted") {
      const sub = event.data.object as Stripe.Subscription;
      const customerId = typeof sub.customer === "string" ? sub.customer : "";
      const targetUser = db.users.find((u) => u.stripeSubscriptionId === sub.id || u.stripeCustomerId === customerId);
      if (targetUser) {
        targetUser.subscriptionTier = "FREE";
        targetUser.subscriptionStatus = "CANCELED";
        saveDb();
      }
    }

    return res.json({ received: true });
  });

  app.use(express.json({ limit: "2mb" }));

  // Catálogo Público
  app.get("/api/catalog", (_req, res) => {
    res.json({
      periods: db.periods,
      composers: db.composers,
      theory: db.theory,
      instruments: db.instruments,
      works: db.works,
      courses: db.courses,
      dictionary: db.dictionary,
      scores: db.scores,
      listening: db.listening,
      products: db.products.filter((p) => p.active),
      articles: db.articles.filter((a) => a.published),
      settings: db.settings,
    });
  });

  // Pesquisa Global nos 8 domínios
  app.get("/api/search", (req, res) => {
    const q = String(req.query.q || "").trim().toLowerCase();
    if (!q) {
      return res.json({
        composers: [],
        works: [],
        instruments: [],
        terms: [],
        courses: [],
        articles: [],
        scores: [],
        products: [],
      });
    }
    res.json({
      composers: db.composers
        .filter((c) => c.name.toLowerCase().includes(q) || c.biography.toLowerCase().includes(q) || c.nationality.toLowerCase().includes(q))
        .slice(0, 8),
      works: db.works
        .filter((w) => w.title.toLowerCase().includes(q) || w.form.toLowerCase().includes(q) || w.musicalAnalysis.toLowerCase().includes(q))
        .slice(0, 8),
      instruments: db.instruments
        .filter((i) => i.name.toLowerCase().includes(q) || i.family.toLowerCase().includes(q) || i.history.toLowerCase().includes(q))
        .slice(0, 8),
      terms: db.dictionary
        .filter((d) => d.term.toLowerCase().includes(q) || d.definition.toLowerCase().includes(q) || d.category.toLowerCase().includes(q))
        .slice(0, 8),
      courses: db.courses
        .filter((c) => c.title.toLowerCase().includes(q) || c.category.toLowerCase().includes(q) || c.description.toLowerCase().includes(q))
        .slice(0, 8),
      articles: db.articles
        .filter((a) => a.published && (a.title.toLowerCase().includes(q) || a.excerpt.toLowerCase().includes(q) || a.tags.some((t) => t.toLowerCase().includes(q))))
        .slice(0, 8),
      scores: db.scores
        .filter((s) => s.title.toLowerCase().includes(q) || s.instrument.toLowerCase().includes(q) || s.form.toLowerCase().includes(q))
        .slice(0, 8),
      products: db.products
        .filter((p) => p.active && (p.title.toLowerCase().includes(q) || p.category.toLowerCase().includes(q) || p.description.toLowerCase().includes(q)))
        .slice(0, 8),
    });
  });

  // Autenticação e Reivindicação Inicial do Administrador
  app.get("/api/auth/session", async (req, res) => {
    const user = await resolveAuthUser(req);
    res.json({ user: user ? sanitizeUser(user) : null });
  });

  app.get("/api/auth/admin-status", (_req, res) => {
    const envConfigured = Boolean(process.env.ADMIN_PASSCODE && process.env.ADMIN_PASSCODE.trim().length > 0);
    const claimed = db.users.some((u) => u.role === "ADMIN");
    res.json({
      envPasscodeConfigured: envConfigured,
      adminClaimed: claimed,
      requiresInitialClaim: !envConfigured && !claimed,
    });
  });

  app.post("/api/auth/register", (req, res) => {
    const { name, email, password } = req.body || {};
    const cleanEmail = String(email || "").trim().toLowerCase();
    const cleanName = String(name || "").trim();
    const pass = String(password || "");

    if (!cleanName || !cleanEmail.includes("@") || pass.length < 8) {
      return res.status(400).json({ error: "Nome, e-mail válido e senha (mínimo 8 caracteres) são obrigatórios." });
    }
    if (db.users.some((u) => u.email === cleanEmail)) {
      return res.status(409).json({ error: "Já existe uma conta cadastrada com este e-mail." });
    }

    const user: StoredUser = {
      id: `usr_${crypto.randomUUID()}`,
      name: cleanName,
      email: cleanEmail,
      passwordHash: hashPassword(pass),
      role: "STUDENT",
      subscriptionTier: "FREE",
      subscriptionStatus: "INACTIVE",
      createdAt: new Date().toISOString(),
    };
    db.users.push(user);
    saveDb();
    const token = signToken({ userId: user.id, role: user.role });
    res.json({ user: sanitizeUser(user), token });
  });

  app.post("/api/auth/login", (req, res) => {
    const { email, password } = req.body || {};
    const cleanEmail = String(email || "").trim().toLowerCase();
    const pass = String(password || "");
    if (!cleanEmail || !pass) {
      return res.status(400).json({ error: "E-mail e senha são obrigatórios." });
    }
    const user = db.users.find((u) => u.email === cleanEmail);
    if (!user || !verifyPassword(pass, user.passwordHash)) {
      return res.status(401).json({ error: "E-mail ou senha inválidos." });
    }
    const token = signToken({ userId: user.id, role: user.role });
    res.json({ user: sanitizeUser(user), token });
  });

  app.post("/api/auth/claim-admin", (req, res) => {
    const envPass = (process.env.ADMIN_PASSCODE || "").trim();
    const { mode, name, email, password, passcode } = req.body || {};

    if (mode === "env_passcode") {
      if (!envPass) {
        return res.status(400).json({ error: "O segredo ADMIN_PASSCODE não está configurado no servidor." });
      }
      const supplied = String(passcode || "");
      const a = Buffer.from(supplied);
      const b = Buffer.from(envPass);
      if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
        return res.status(401).json({ error: "Código de acesso administrativo inválido." });
      }
      let admin = db.users.find((u) => u.role === "ADMIN");
      if (!admin) {
        admin = {
          id: `usr_admin_${crypto.randomUUID()}`,
          name: "Diretor da Academia",
          email: "director@classicalmusicacademy.org",
          passwordHash: hashPassword(crypto.randomBytes(24).toString("hex")),
          role: "ADMIN",
          subscriptionTier: "PREMIUM",
          subscriptionStatus: "ACTIVE",
          createdAt: new Date().toISOString(),
        };
        db.users.push(admin);
        saveDb();
      }
      const token = signToken({ userId: admin.id, role: admin.role });
      return res.json({ user: sanitizeUser(admin), token });
    }

    if (envPass) {
      return res.status(403).json({ error: "A reivindicação inicial fica desativada quando ADMIN_PASSCODE está ativo." });
    }
    if (db.users.some((u) => u.role === "ADMIN")) {
      return res.status(409).json({ error: "A conta de administrador já foi configurada. Faça login normalmente." });
    }
    const cleanEmail = String(email || "").trim().toLowerCase();
    const cleanName = String(name || "Diretor da Academia").trim();
    const pass = String(password || "");
    if (!cleanEmail.includes("@") || pass.length < 8) {
      return res.status(400).json({ error: "E-mail válido e senha com 8+ caracteres são obrigatórios." });
    }
    const existing = db.users.find((u) => u.email === cleanEmail);
    let admin: StoredUser;
    if (existing) {
      existing.role = "ADMIN";
      existing.subscriptionTier = "PREMIUM";
      existing.subscriptionStatus = "ACTIVE";
      existing.passwordHash = hashPassword(pass);
      admin = existing;
    } else {
      admin = {
        id: `usr_admin_${crypto.randomUUID()}`,
        name: cleanName,
        email: cleanEmail,
        passwordHash: hashPassword(pass),
        role: "ADMIN",
        subscriptionTier: "PREMIUM",
        subscriptionStatus: "ACTIVE",
        createdAt: new Date().toISOString(),
      };
      db.users.push(admin);
    }
    saveDb();
    const token = signToken({ userId: admin.id, role: admin.role });
    res.json({ user: sanitizeUser(admin), token });
  });

  // Portal do Estudante
  app.get("/api/student/portal", async (req, res) => {
    const user = await resolveAuthUser(req);
    if (!user) return res.status(401).json({ error: "Autenticação necessária." });

    const favoriteComposerIds = db.favoriteComposers
      .filter((f) => f.userId === user.id)
      .map((f) => f.composerId);
    const savedArticleIds = db.savedArticles
      .filter((s) => s.userId === user.id)
      .map((s) => s.articleId);
    const enrolledCourseIds = db.enrollments
      .filter((e) => e.userId === user.id)
      .map((e) => e.courseId);
    const completedLessons = db.lessonProgress
      .filter((l) => l.userId === user.id)
      .map((l) => ({ courseSlug: l.courseSlug, lessonId: l.lessonId, completedAt: l.completedAt }));
    const quizAttempts = db.quizAttempts
      .filter((q) => q.userId === user.id)
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    const orders = db.orders
      .filter((o) => o.userId === user.id)
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt));

    res.json({
      user: sanitizeUser(user),
      favoriteComposerIds,
      savedArticleIds,
      enrolledCourseIds,
      completedLessons,
      quizAttempts,
      orders,
    });
  });

  app.post("/api/student/action", async (req, res) => {
    const user = await resolveAuthUser(req);
    if (!user) return res.status(401).json({ error: "Autenticação necessária." });

    const { action, composerId, articleId, courseId, courseSlug, lessonId, topic, score, total } = req.body || {};

    if (action === "toggle_favorite_composer" && composerId) {
      const idx = db.favoriteComposers.findIndex((f) => f.userId === user.id && f.composerId === composerId);
      if (idx >= 0) {
        db.favoriteComposers.splice(idx, 1);
        saveDb();
        return res.json({ favorited: false });
      }
      db.favoriteComposers.push({ userId: user.id, composerId: String(composerId) });
      saveDb();
      return res.json({ favorited: true });
    }

    if (action === "toggle_save_article" && articleId) {
      const idx = db.savedArticles.findIndex((s) => s.userId === user.id && s.articleId === articleId);
      if (idx >= 0) {
        db.savedArticles.splice(idx, 1);
        saveDb();
        return res.json({ saved: false });
      }
      db.savedArticles.push({ userId: user.id, articleId: String(articleId) });
      saveDb();
      return res.json({ saved: true });
    }

    if (action === "enroll_course" && courseId) {
      const exists = db.enrollments.some((e) => e.userId === user.id && e.courseId === courseId);
      if (!exists) {
        db.enrollments.push({ userId: user.id, courseId: String(courseId), enrolledAt: new Date().toISOString() });
        saveDb();
      }
      return res.json({ enrolled: true });
    }

    if (action === "complete_lesson" && courseSlug && lessonId) {
      const exists = db.lessonProgress.some(
        (l) => l.userId === user.id && l.courseSlug === courseSlug && l.lessonId === lessonId
      );
      if (!exists) {
        db.lessonProgress.push({
          userId: user.id,
          courseSlug: String(courseSlug),
          lessonId: String(lessonId),
          completedAt: new Date().toISOString(),
        });
        saveDb();
      }
      return res.json({ completed: true });
    }

    if (action === "record_quiz" && topic) {
      const attempt: QuizAttempt = {
        id: `quiz_${crypto.randomUUID()}`,
        userId: user.id,
        topic: String(topic),
        score: Number(score || 0),
        total: Number(total || 1),
        createdAt: new Date().toISOString(),
      };
      db.quizAttempts.push(attempt);
      saveDb();
      return res.json({ attempt });
    }

    return res.status(400).json({ error: "Ação estudantil não suportada." });
  });

  // Newsletter e Cancelamento
  app.post("/api/newsletter", async (req, res) => {
    const { email, interests = ["Artigos", "Compositores", "Cursos"], consentAccepted } = req.body || {};
    const cleanEmail = String(email || "").trim().toLowerCase();
    if (!cleanEmail.includes("@")) {
      return res.status(400).json({ error: "Por favor, informe um endereço de e-mail válido." });
    }
    if (!consentAccepted) {
      return res.status(400).json({ error: "O consentimento de privacidade é obrigatório para inscrição." });
    }

    const existing = db.subscribers.find((s) => s.email === cleanEmail);
    const token = existing?.unsubscribeToken || crypto.randomBytes(24).toString("hex");
    if (existing) {
      existing.active = true;
      existing.consentAccepted = true;
      existing.interests = Array.isArray(interests) ? interests.map(String) : ["Artigos"];
    } else {
      db.subscribers.push({
        id: `sub_${crypto.randomUUID()}`,
        email: cleanEmail,
        interests: Array.isArray(interests) ? interests.map(String) : ["Artigos"],
        consentAccepted: true,
        unsubscribeToken: token,
        active: true,
        createdAt: new Date().toISOString(),
      });
    }
    saveDb();

    if (process.env.RESEND_API_KEY && process.env.EMAIL_FROM) {
      const appUrl = process.env.APP_URL || "http://localhost:3000";
      await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: process.env.EMAIL_FROM,
          to: cleanEmail,
          subject: "Bem-vindo à CLASSICAL MUSIC ACADEMY",
          html: `<p>Bem-vindo à <strong>CLASSICAL MUSIC ACADEMY</strong>.</p><p>Você pode cancelar sua inscrição a qualquer momento em <a href="${appUrl}/unsubscribe?token=${token}">Cancelar inscrição</a>.</p>`,
        }),
      }).catch(() => null);
    }

    res.json({ ok: true, message: "Inscrição confirmada." });
  });

  app.delete("/api/newsletter", (req, res) => {
    const token = String(req.query.token || "").trim();
    if (!token) return res.status(400).json({ error: "Token de cancelamento ausente." });
    const sub = db.subscribers.find((s) => s.unsubscribeToken === token);
    if (!sub) return res.status(404).json({ error: "Token de cancelamento inválido." });
    sub.active = false;
    saveDb();
    res.json({ ok: true });
  });

  // Formulário de Contato Institucional
  app.post("/api/contact", async (req, res) => {
    const user = await resolveAuthUser(req);
    const { name, email, subject, message } = req.body || {};
    const cleanName = String(name || "").trim();
    const cleanEmail = String(email || "").trim().toLowerCase();
    const cleanSubject = String(subject || "").trim();
    const cleanMessage = String(message || "").trim();

    if (cleanName.length < 2 || !cleanEmail.includes("@") || cleanSubject.length < 2 || cleanMessage.length < 5) {
      return res.status(400).json({ error: "Preencha nome, e-mail válido, assunto e mensagem completa." });
    }

    const entry: ContactMessage = {
      id: `msg_${crypto.randomUUID()}`,
      userId: user?.id || null,
      name: cleanName.slice(0, 120),
      email: cleanEmail.slice(0, 200),
      subject: cleanSubject.slice(0, 120),
      message: cleanMessage.slice(0, 4000),
      status: "OPEN",
      createdAt: new Date().toISOString(),
    };
    db.contactMessages = db.contactMessages || [];
    db.contactMessages.unshift(entry);
    saveDb();

    if (process.env.RESEND_API_KEY && process.env.EMAIL_FROM) {
      await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: process.env.EMAIL_FROM,
          to: process.env.EMAIL_FROM,
          reply_to: cleanEmail,
          subject: `[Contato Academia] ${cleanSubject}`,
          html: `<p><strong>Remetente:</strong> ${escapeXml(cleanName)} (${escapeXml(cleanEmail)})</p><p>${escapeXml(cleanMessage)}</p>`,
        }),
      }).catch(() => null);
    }

    return res.json({ ok: true, message: "Mensagem recebida pela secretaria da academia." });
  });

  // Checkout Stripe
  app.post("/api/checkout", async (req, res) => {
    const user = await resolveAuthUser(req);
    if (!user) return res.status(401).json({ error: "Faça login antes de prosseguir para o pagamento." });

    const { mode, productId, billingCycle } = req.body || {};
    const origin = process.env.APP_URL || `${req.protocol}://${req.get("host")}`;

    if (!process.env.STRIPE_SECRET_KEY) {
      return res.status(503).json({
        error: "O processamento de pagamentos requer a variável STRIPE_SECRET_KEY configurada nos segredos do servidor.",
      });
    }

    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

    if (mode === "subscription") {
      const amountCents =
        billingCycle === "annual"
          ? db.settings.premiumAnnualPriceCents
          : db.settings.premiumMonthlyPriceCents;
      if (!amountCents || amountCents <= 0) {
        return res.status(400).json({ error: "Os valores da assinatura Premium ainda não foram configurados pelo administrador." });
      }
      const session = await stripe.checkout.sessions.create({
        mode: "subscription",
        customer_email: user.email,
        line_items: [
          {
            price_data: {
              currency: db.settings.currency.toLowerCase(),
              product_data: {
                name: `CLASSICAL MUSIC ACADEMY — Premium (${billingCycle === "annual" ? "Anual" : "Mensal"})`,
              },
              unit_amount: amountCents,
              recurring: { interval: billingCycle === "annual" ? "year" : "month" },
            },
            quantity: 1,
          },
        ],
        success_url: `${origin}/dashboard?checkout=success&session_id={CHECKOUT_SESSION_ID}`,
        cancel_url: `${origin}/membership?checkout=canceled`,
        metadata: { userId: user.id, kind: "subscription" },
      });
      return res.json({ url: session.url, sessionId: session.id });
    }

    if (mode === "product" && productId) {
      const product = db.products.find((p) => p.id === productId);
      if (!product || !product.priceCents || product.priceCents <= 0) {
        return res.status(400).json({ error: "O preço deste produto ainda não foi configurado pelo administrador." });
      }
      const session = await stripe.checkout.sessions.create({
        mode: "payment",
        customer_email: user.email,
        line_items: [
          {
            price_data: {
              currency: product.currency.toLowerCase(),
              product_data: { name: product.title },
              unit_amount: product.priceCents,
            },
            quantity: 1,
          },
        ],
        success_url: `${origin}/dashboard?order=success&session_id={CHECKOUT_SESSION_ID}`,
        cancel_url: `${origin}/store/${product.slug}`,
        metadata: { userId: user.id, productId: product.id },
      });
      db.orders.push({
        id: `ord_${crypto.randomUUID()}`,
        userId: user.id,
        productId: product.id,
        productTitle: product.title,
        productSlug: product.slug,
        amountCents: product.priceCents,
        currency: product.currency,
        status: "PENDING",
        stripeSessionId: session.id,
        createdAt: new Date().toISOString(),
      });
      saveDb();
      return res.json({ url: session.url, sessionId: session.id });
    }

    return res.status(400).json({ error: "Solicitação de pagamento inválida." });
  });

  // Verificação Server-Side Pós-Checkout
  app.get("/api/checkout/verify", async (req, res) => {
    const user = await resolveAuthUser(req);
    if (!user) return res.status(401).json({ error: "Autenticação necessária." });
    const sessionId = String(req.query.session_id || "").trim();
    if (!sessionId || !process.env.STRIPE_SECRET_KEY) {
      return res.status(400).json({ error: "Sessão de pagamento inválida ou Stripe não configurado." });
    }
    try {
      const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
      const session = await stripe.checkout.sessions.retrieve(sessionId);
      const belongs =
        session.metadata?.userId === user.id ||
        (session.customer_email || "").toLowerCase() === user.email.toLowerCase();
      if (!belongs) {
        return res.status(403).json({ error: "Esta sessão de pagamento pertence a outra conta." });
      }
      if (session.payment_status !== "paid") {
        return res.json({ verified: false, paymentStatus: session.payment_status });
      }
      if (session.metadata?.kind === "subscription") {
        user.subscriptionTier = "PREMIUM";
        user.subscriptionStatus = "ACTIVE";
        if (typeof session.customer === "string") user.stripeCustomerId = session.customer;
        if (typeof session.subscription === "string") user.stripeSubscriptionId = session.subscription;
        saveDb();
        return res.json({ verified: true, kind: "subscription", user: sanitizeUser(user) });
      }
      if (session.metadata?.productId) {
        const order = db.orders.find(
          (o) =>
            o.stripeSessionId === session.id ||
            (o.userId === user.id && o.productId === session.metadata?.productId)
        );
        if (order) {
          order.status = "PAID";
          order.stripeSessionId = session.id;
          saveDb();
          return res.json({ verified: true, kind: "product", order });
        }
      }
      return res.json({ verified: true });
    } catch {
      return res.status(500).json({ error: "Não foi possível verificar a sessão no Stripe." });
    }
  });

  // Entrega Direta de Materiais Digitais (Autorização Server-Side)
  app.get("/api/digital-download/:slug", async (req, res) => {
    const user = await resolveAuthUser(req);
    if (!user) return res.status(401).json({ error: "Autenticação necessária para baixar edições digitais." });

    const product = db.products.find((p) => p.slug === req.params.slug);
    if (!product) return res.status(404).json({ error: "Edição digital não encontrada." });

    const unlockedByPremium =
      product.isPremiumFree && user.subscriptionTier === "PREMIUM" && user.subscriptionStatus === "ACTIVE";
    const unlockedByOrder = db.orders.some(
      (o) => o.userId === user.id && o.productId === product.id && o.status === "PAID"
    );
    const unlocked = user.role === "ADMIN" || unlockedByPremium || unlockedByOrder;

    if (!unlocked) {
      return res.status(403).json({
        error: "Adquira esta edição digital ou ative a Assinatura Premium para fazer o download.",
      });
    }

    const html = renderDigitalEditionHtml(product);
    if (req.query.download === "1") {
      res.setHeader("Content-Disposition", `attachment; filename="${product.slug}.html"`);
    }
    res.type("text/html; charset=utf-8").send(html);
  });

  // Painel Administrativo
  app.get("/api/admin/overview", async (req, res) => {
    const user = await resolveAuthUser(req);
    if (!user || user.role !== "ADMIN") {
      return res.status(403).json({ error: "Permissões de administrador necessárias." });
    }
    res.json({
      users: db.users.map(sanitizeUser),
      articles: db.articles,
      courses: db.courses,
      composers: db.composers,
      works: db.works,
      products: db.products,
      subscribers: db.subscribers,
      contactMessages: db.contactMessages || [],
      settings: db.settings,
      orders: db.orders,
      stats: {
        totalUsers: db.users.length,
        premiumMembers: db.users.filter((u) => u.subscriptionTier === "PREMIUM").length,
        activeSubscribers: db.subscribers.filter((s) => s.active).length,
        publishedArticles: db.articles.filter((a) => a.published).length,
        totalCourses: db.courses.length,
        totalComposers: db.composers.length,
        totalWorks: db.works.length,
        totalOrders: db.orders.length,
      },
    });
  });

  app.post("/api/admin/manage", async (req, res) => {
    const user = await resolveAuthUser(req);
    if (!user || user.role !== "ADMIN") {
      return res.status(403).json({ error: "Permissões de administrador necessárias." });
    }
    const { entity, data } = req.body || {};

    if (entity === "article") {
      const slug = data.slug ? slugify(data.slug) : slugify(String(data.title || ""));
      if (!slug || !data.title || !data.content) {
        return res.status(400).json({ error: "Título, categoria e conteúdo são obrigatórios." });
      }
      const existing = db.articles.find((a) => a.slug === slug);
      const tags = Array.isArray(data.tags)
        ? data.tags
        : String(data.tags || "")
            .split(",")
            .map((t) => t.trim())
            .filter(Boolean);
      if (existing) {
        existing.title = String(data.title);
        existing.category = String(data.category || "História da Música");
        existing.excerpt = String(data.excerpt || "");
        existing.content = String(data.content);
        existing.tags = tags;
        existing.published = data.published ?? true;
        saveDb();
        return res.json({ record: existing });
      }
      const article: Article = {
        id: `art_${crypto.randomUUID()}`,
        slug,
        title: String(data.title),
        category: String(data.category || "História da Música"),
        tags,
        excerpt: String(data.excerpt || ""),
        content: String(data.content),
        relatedSlugs: [],
        published: data.published ?? true,
        featured: Boolean(data.featured),
        createdAt: new Date().toISOString(),
      };
      db.articles.unshift(article);
      saveDb();
      return res.json({ record: article });
    }

    if (entity === "composer") {
      const slug = slugify(String(data.name || ""));
      if (!slug || !data.name || !data.biography) {
        return res.status(400).json({ error: "Nome do compositor e biografia são obrigatórios." });
      }
      if (db.composers.some((c) => c.slug === slug)) {
        return res.status(409).json({ error: "Já existe um compositor cadastrado com este nome." });
      }
      const composer: Composer = {
        id: `comp_${crypto.randomUUID()}`,
        slug,
        name: String(data.name),
        birthYear: Number(data.birthYear || 1800),
        deathYear: data.deathYear ? Number(data.deathYear) : null,
        nationality: String(data.nationality || "Europeu"),
        periodSlug: String(data.periodSlug || "romantic"),
        featured: Boolean(data.featured),
        biography: String(data.biography),
        historicalContext: String(data.historicalContext || data.biography),
        musicalTraining: String(data.musicalTraining || "Formação em conservatório e orientação privada."),
        musicalLanguage: String(data.musicalLanguage || "Linguagem clássica expressiva."),
        majorCompositions: String(data.majorCompositions || "")
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
        keyMasterpieces: String(data.keyMasterpieces || "")
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
        curiosities: data.curiosity ? [String(data.curiosity)] : [],
        influence: String(data.influence || "Contribuição duradoura ao repertório erudito."),
        artisticLegacy: String(data.artisticLegacy || "Preservado no cânone internacional de concertos."),
        relatedSlugs: [],
        listeningGuides: [],
        bibliography: [],
      };
      db.composers.push(composer);
      saveDb();
      return res.json({ record: composer });
    }

    if (entity === "work") {
      const slug = slugify(String(data.title || ""));
      if (!slug || !data.title || !data.composerSlug) {
        return res.status(400).json({ error: "Título da obra e compositor são obrigatórios." });
      }
      const work: GreatWork = {
        slug,
        title: String(data.title),
        form: String(data.form || "Sinfonia"),
        composerSlug: String(data.composerSlug),
        yearComposed: String(data.yearComposed || "Documentado"),
        keySignature: String(data.keySignature || "Dó maior"),
        instrumentation: String(data.instrumentation || "Orquestra"),
        historicalCtx: String(data.historicalCtx || ""),
        structure: String(data.structure || ""),
        musicalAnalysis: String(data.musicalAnalysis || ""),
        importance: String(data.importance || ""),
        recordings: [],
        relatedTopics: [],
        featured: false,
      };
      db.works.push(work);
      saveDb();
      return res.json({ record: work });
    }

    if (entity === "course") {
      const slug = slugify(String(data.title || ""));
      if (!slug || !data.title || !data.description) {
        return res.status(400).json({ error: "Título e descrição do curso são obrigatórios." });
      }
      const course: Course = {
        id: `crs_${crypto.randomUUID()}`,
        slug,
        title: String(data.title),
        category: String(data.category || "Teoria Musical"),
        level: String(data.level || "Todos os Níveis"),
        description: String(data.description),
        objectives: String(data.objectives || "")
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
        isPremium: Boolean(data.isPremium),
        featured: false,
        modules: [
          {
            id: "m1",
            title: "Módulo 1: Fundamentos",
            lessons: [
              {
                id: "l1",
                title: String(data.firstLessonTitle || "Seminário de Abertura"),
                duration: "25 min",
                content: String(data.firstLessonContent || data.description),
                supplement: "Notas de Estudo da Academia",
              },
            ],
          },
        ],
        quizQuestions: [],
      };
      db.courses.push(course);
      saveDb();
      return res.json({ record: course });
    }

    if (entity === "product_price") {
      const prod = db.products.find((p) => p.id === data.id);
      if (!prod) return res.status(404).json({ error: "Produto não encontrado." });
      prod.priceCents =
        data.priceCents === null || data.priceCents === "" || Number.isNaN(Number(data.priceCents))
          ? null
          : Math.max(0, Math.round(Number(data.priceCents)));
      if (data.currency && SUPPORTED_CURRENCIES.has(String(data.currency).toUpperCase())) {
        prod.currency = String(data.currency).toUpperCase();
      }
      prod.active = data.active ?? true;
      prod.isPremiumFree = Boolean(data.isPremiumFree);
      saveDb();
      return res.json({ record: prod });
    }

    if (entity === "user_subscription") {
      const target = db.users.find((u) => u.id === data.userId);
      if (!target) return res.status(404).json({ error: "Usuário não encontrado." });
      target.subscriptionTier = data.subscriptionTier === "PREMIUM" ? "PREMIUM" : "FREE";
      target.subscriptionStatus =
        data.subscriptionStatus === "ACTIVE" || data.subscriptionStatus === "CANCELED"
          ? data.subscriptionStatus
          : "INACTIVE";
      if (data.role === "ADMIN" || data.role === "STUDENT") {
        target.role = data.role;
      }
      saveDb();
      return res.json({ record: sanitizeUser(target) });
    }

    if (entity === "settings") {
      const nextCurr = String(data.currency || "BRL").toUpperCase();
      const validCurr = SUPPORTED_CURRENCIES.has(nextCurr) ? nextCurr : "BRL";
      db.settings = {
        premiumMonthlyPriceCents:
          data.premiumMonthlyPriceCents === "" || data.premiumMonthlyPriceCents === null
            ? null
            : Math.max(0, Math.round(Number(data.premiumMonthlyPriceCents))),
        premiumAnnualPriceCents:
          data.premiumAnnualPriceCents === "" || data.premiumAnnualPriceCents === null
            ? null
            : Math.max(0, Math.round(Number(data.premiumAnnualPriceCents))),
        currency: validCurr,
        adsenseEnabled: Boolean(data.adsenseEnabled),
      };
      if (data.applyCurrencyToProducts) {
        db.products.forEach((p) => {
          p.currency = validCurr;
        });
      }
      saveDb();
      return res.json({ settings: db.settings });
    }

    if (entity === "contact_status") {
      const msg = (db.contactMessages || []).find((m) => m.id === data.id);
      if (!msg) return res.status(404).json({ error: "Mensagem não encontrada." });
      msg.status = data.status === "RESOLVED" ? "RESOLVED" : "OPEN";
      saveDb();
      return res.json({ record: msg });
    }

    return res.status(400).json({ error: "Entidade administrativa não suportada." });
  });

  // Sitemap XML e robots.txt dinâmicos
  app.get("/sitemap.xml", (req, res) => {
    const base = process.env.APP_URL || `${req.protocol}://${req.get("host")}`;
    const staticRoutes = [
      "",
      "/composers",
      "/history",
      "/theory",
      "/instruments",
      "/works",
      "/courses",
      "/interactive",
      "/dictionary",
      "/scores",
      "/listening-room",
      "/membership",
      "/store",
      "/articles",
      "/search",
      "/about",
      "/contact",
      "/privacy",
      "/terms",
    ];
    const urls = [
      ...staticRoutes.map((r) => `${base}${r}`),
      ...db.composers.map((c) => `${base}/composers/${c.slug}`),
      ...db.theory.map((t) => `${base}/theory/${t.slug}`),
      ...db.instruments.map((i) => `${base}/instruments/${i.slug}`),
      ...db.works.map((w) => `${base}/works/${w.slug}`),
      ...db.courses.map((c) => `${base}/courses/${c.slug}`),
      ...db.articles.filter((a) => a.published).map((a) => `${base}/articles/${a.slug}`),
      ...db.products.filter((p) => p.active).map((p) => `${base}/store/${p.slug}`),
    ];
    const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
      .map((u) => `  <url><loc>${escapeXml(u)}</loc></url>`)
      .join("\n")}\n</urlset>`;
    res.type("application/xml").send(xml);
  });

  app.get("/robots.txt", (req, res) => {
    const base = process.env.APP_URL || `${req.protocol}://${req.get("host")}`;
    res
      .type("text/plain")
      .send(`User-agent: *\nAllow: /\nDisallow: /admin\nDisallow: /dashboard\nDisallow: /api/\nSitemap: ${base}/sitemap.xml\n`);
  });

  // Vite em desenvolvimento ou dist/ em produção
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, "dist");
    app.use(express.static(distDir));
    app.get("*", (_req, res) => {
      res.sendFile(path.resolve(distDir, "index.html"));
    });
  }

  const port = Number(process.env.PORT || 3000);
  app.listen(port, "0.0.0.0", () => {
    console.log(`CLASSICAL MUSIC ACADEMY server listening on http://0.0.0.0:${port}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});
