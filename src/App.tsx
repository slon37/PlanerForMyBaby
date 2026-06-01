import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider, useAuth } from './auth/AuthContext';
import { I18nProvider } from './i18n/I18nContext';
import { PlannerProvider } from './store/PlannerContext';
import { Layout } from './components/layout/Layout';
import { LanguageSync } from './components/LanguageSync';
import { Login } from './pages/Login';
import { Dashboard } from './pages/Dashboard';
import { Islamic } from './pages/Islamic';
import { College } from './pages/College';
import { IELTS } from './pages/IELTS';
import { Daily } from './pages/Daily';
import { Habits } from './pages/Habits';
import { SelfCare } from './pages/SelfCare';
import { Health } from './pages/Health';
import { Mood } from './pages/Mood';
import { Notes } from './pages/Notes';
import { Goals } from './pages/Goals';
import { CalendarPage } from './pages/CalendarPage';
import { Organizer } from './pages/Organizer';
import { Finance } from './pages/Finance';
import { Motivation } from './pages/Motivation';
import { WeeklyReview } from './pages/WeeklyReview';
import { MonthlyReview } from './pages/MonthlyReview';
import { Settings } from './pages/Settings';

function AuthenticatedApp() {
  return (
    <PlannerProvider>
      <LanguageSync />
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Dashboard />} />
            <Route path="islamic" element={<Islamic />} />
            <Route path="college" element={<College />} />
            <Route path="ielts" element={<IELTS />} />
            <Route path="daily" element={<Daily />} />
            <Route path="habits" element={<Habits />} />
            <Route path="self-care" element={<SelfCare />} />
            <Route path="health" element={<Health />} />
            <Route path="mood" element={<Mood />} />
            <Route path="notes" element={<Notes />} />
            <Route path="goals" element={<Goals />} />
            <Route path="calendar" element={<CalendarPage />} />
            <Route path="organizer" element={<Organizer />} />
            <Route path="finance" element={<Finance />} />
            <Route path="motivation" element={<Motivation />} />
            <Route path="weekly-review" element={<WeeklyReview />} />
            <Route path="monthly-review" element={<MonthlyReview />} />
            <Route path="settings" element={<Settings />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </PlannerProvider>
  );
}

function AppRoutes() {
  const { isAuthenticated } = useAuth();
  if (!isAuthenticated) return <Login />;
  return <AuthenticatedApp />;
}

function App() {
  return (
    <AuthProvider>
      <I18nProvider>
        <AppRoutes />
      </I18nProvider>
    </AuthProvider>
  );
}

export default App;
