import { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useAuthStore } from './store/authStore';
import { ToastContainer } from './components/ui/Toast';
import { ProtectedRoute } from './components/layout/ProtectedRoute';
import { SiteLayout } from './components/site/SiteLayout';
// Public website pages are code-split so marketing visitors do not download the app.
const Home = lazy(() => import('./pages/site/Home').then((m) => ({ default: m.Home })));
const About = lazy(() => import('./pages/site/About').then((m) => ({ default: m.About })));
const Services = lazy(() => import('./pages/site/Services').then((m) => ({ default: m.Services })));
const ServiceDetail = lazy(() => import('./pages/site/Services').then((m) => ({ default: m.ServiceDetail })));
const Work = lazy(() => import('./pages/site/Work').then((m) => ({ default: m.Work })));
const WorkDetail = lazy(() => import('./pages/site/Work').then((m) => ({ default: m.WorkDetail })));
const Insights = lazy(() => import('./pages/site/Insights').then((m) => ({ default: m.Insights })));
const InsightDetail = lazy(() => import('./pages/site/Insights').then((m) => ({ default: m.InsightDetail })));
const Contact = lazy(() => import('./pages/site/Contact').then((m) => ({ default: m.Contact })));
const Privacy = lazy(() => import('./pages/site/Legal').then((m) => ({ default: m.Privacy })));
const Terms = lazy(() => import('./pages/site/Legal').then((m) => ({ default: m.Terms })));
import { Login } from './pages/Login';
import { Register } from './pages/Register';
import { Onboarding } from './pages/Onboarding';
import { Dashboard } from './pages/Dashboard';
import { RoadmapPage } from './pages/RoadmapPage';
import { ProgressPage } from './pages/ProgressPage';
import { ProfilePage } from './pages/ProfilePage';
import { ExamRescueSetup } from './pages/ExamRescueSetup';
import { ExamSessionTerminal } from './pages/ExamSessionTerminal';
import { FinalRevisionSheet } from './pages/FinalRevisionSheet';
import { QuickRevisionPage } from './pages/QuickRevisionPage';
import { InterviewPracticePage } from './pages/InterviewPracticePage';
import { SquadPage } from './pages/SquadPage';
import { NotFound } from './pages/NotFound';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

export default function App() {
  const initAuth = useAuthStore((s) => s.initAuth);

  useEffect(() => {
    initAuth();
  }, [initAuth]);

  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Suspense fallback={null}>
        <Routes>
          {/* Public marketing website (zelo.co.in) */}
          <Route element={<SiteLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/services/:slug" element={<ServiceDetail />} />
            <Route path="/work" element={<Work />} />
            <Route path="/work/:slug" element={<WorkDetail />} />
            <Route path="/insights" element={<Insights />} />
            <Route path="/insights/:slug" element={<InsightDetail />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/terms" element={<Terms />} />
          </Route>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Protected Routes */}
          <Route
            path="/onboarding"
            element={
              <ProtectedRoute>
                <Onboarding />
              </ProtectedRoute>
            }
          />
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/roadmap"
            element={
              <ProtectedRoute>
                <RoadmapPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/progress"
            element={
              <ProtectedRoute>
                <ProgressPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <ProfilePage />
              </ProtectedRoute>
            }
          />

          {/* Skill Path Surfaces Routes */}
          <Route
            path="/skill-path/quick-revision"
            element={
              <ProtectedRoute>
                <QuickRevisionPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/skill-path/interview-practice"
            element={
              <ProtectedRoute>
                <InterviewPracticePage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/skill-path/interview-practice/:sessionId"
            element={
              <ProtectedRoute>
                <InterviewPracticePage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/squad"
            element={
              <ProtectedRoute>
                <SquadPage />
              </ProtectedRoute>
            }
          />

          {/* Exam Rescue Routes */}
          <Route
            path="/exam-rescue"
            element={
              <ProtectedRoute>
                <ExamRescueSetup />
              </ProtectedRoute>
            }
          />
          <Route
            path="/exam-rescue/session/:sessionId"
            element={
              <ProtectedRoute>
                <ExamSessionTerminal />
              </ProtectedRoute>
            }
          />
          <Route
            path="/exam-rescue/session/:sessionId/revision"
            element={
              <ProtectedRoute>
                <FinalRevisionSheet />
              </ProtectedRoute>
            }
          />

          {/* 404 Catch All */}
          <Route path="/404" element={<NotFound />} />
          <Route path="*" element={<Navigate to="/404" replace />} />
        </Routes>
        </Suspense>

        <ToastContainer />
      </BrowserRouter>
    </QueryClientProvider>
  );
}
