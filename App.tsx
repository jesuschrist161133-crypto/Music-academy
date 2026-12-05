import { useEffect } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { AcademyProvider } from "./lib/academy-context.tsx";
import { Layout } from "./components/Layout.tsx";
import { HomePage } from "./pages/HomePage.tsx";
import { ComposersListPage, ComposerDetailPage } from "./pages/ComposersPage.tsx";
import { HistoryPage } from "./pages/HistoryPage.tsx";
import { TheoryListPage, TheoryDetailPage } from "./pages/TheoryPage.tsx";
import { InstrumentsListPage, InstrumentDetailPage } from "./pages/InstrumentsPage.tsx";
import { WorksListPage, WorkDetailPage } from "./pages/WorksPage.tsx";
import { CoursesListPage, CourseDetailPage } from "./pages/CoursesPage.tsx";
import { InteractivePage } from "./pages/InteractivePage.tsx";
import { DictionaryPage } from "./pages/DictionaryPage.tsx";
import { ScoresPage } from "./pages/ScoresPage.tsx";
import { ListeningRoomPage } from "./pages/ListeningRoomPage.tsx";
import { MembershipPage } from "./pages/MembershipPage.tsx";
import { StoreListPage, ProductDetailPage } from "./pages/StorePage.tsx";
import { ArticlesListPage, ArticleDetailPage } from "./pages/ArticlesPage.tsx";
import { SearchPage } from "./pages/SearchPage.tsx";
import { LoginPage, DashboardPage, UnsubscribePage } from "./pages/AuthPages.tsx";
import { AdminPage } from "./pages/AdminPage.tsx";
import { AboutPage, ContactPage, PrivacyPage, TermsPage } from "./pages/InstitutionalPages.tsx";
import { ErrorBoundary } from "./components/ErrorBoundary.tsx";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <AcademyProvider>
          <ScrollToTop />
          <Layout>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/composers" element={<ComposersListPage />} />
              <Route path="/composers/:slug" element={<ComposerDetailPage />} />
              <Route path="/history" element={<HistoryPage />} />
              <Route path="/theory" element={<TheoryListPage />} />
              <Route path="/theory/:slug" element={<TheoryDetailPage />} />
              <Route path="/instruments" element={<InstrumentsListPage />} />
              <Route path="/instruments/:slug" element={<InstrumentDetailPage />} />
              <Route path="/works" element={<WorksListPage />} />
              <Route path="/works/:slug" element={<WorkDetailPage />} />
              <Route path="/courses" element={<CoursesListPage />} />
              <Route path="/courses/:slug" element={<CourseDetailPage />} />
              <Route path="/interactive" element={<InteractivePage />} />
              <Route path="/dictionary" element={<DictionaryPage />} />
              <Route path="/scores" element={<ScoresPage />} />
              <Route path="/listening-room" element={<ListeningRoomPage />} />
              <Route path="/membership" element={<MembershipPage />} />
              <Route path="/store" element={<StoreListPage />} />
              <Route path="/store/:slug" element={<ProductDetailPage />} />
              <Route path="/articles" element={<ArticlesListPage />} />
              <Route path="/articles/:slug" element={<ArticleDetailPage />} />
              <Route path="/search" element={<SearchPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/dashboard" element={<DashboardPage />} />
              <Route path="/admin" element={<AdminPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/privacy" element={<PrivacyPage />} />
              <Route path="/terms" element={<TermsPage />} />
              <Route path="/unsubscribe" element={<UnsubscribePage />} />
              <Route path="*" element={<HomePage />} />
            </Routes>
          </Layout>
        </AcademyProvider>
      </BrowserRouter>
    </ErrorBoundary>
  );
}
