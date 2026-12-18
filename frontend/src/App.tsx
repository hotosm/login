import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
} from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { LanguageProvider } from './contexts/LanguageContext';
import AccountLayout from './layouts/AccountLayout';
import AcceptInvitePage from './pages/AcceptInvitePage';
import AdminPage from './pages/AdminPage';
import LinkLearnWorldsPage from './pages/LinkLearnWorldsPage';
import LoginPage from './pages/LoginPage';
import ManageOrganizationsPage from './pages/ManageOrganizationsPage';
import NotificationsPage from './pages/NotificationsPage';
import OrganizationDetailPage from './pages/OrganizationDetailPage';
import OrganizationsPage from './pages/OrganizationsPage';
import ProfilePage from './pages/ProfilePage';
import TeamDetailPage from './pages/TeamDetailPage';
import TeamsPage from './pages/TeamsPage';
import VerifiedUsersPage from './pages/VerifiedUsersPage';

// Old paths keep working, query string included (?q=, ?review=...)
function RedirectKeepingQuery({ to }: { to: string }) {
  const { search } = useLocation();
  return <Navigate to={`${to}${search}`} replace />;
}

function App() {
  return (
    <LanguageProvider>
      <AuthProvider>
        <BrowserRouter basename="/app">
          <Routes>
            {/* Root path serves the login page (outside the account chrome) */}
            <Route path="/" element={<LoginPage />} />

            {/* Claim an existing LearnWorlds account before the LMS makes a
                new one. Outside the account chrome: it is a stop on the way
                to learn.hotosm.org, not a section of the site. */}
            <Route path="/link/learnworlds" element={<LinkLearnWorldsPage />} />

            {/* Account section: shared sidebar + top chrome via AccountLayout */}
            <Route element={<AccountLayout />}>
              <Route path="/profile" element={<ProfilePage />} />
              <Route path="/organizations" element={<OrganizationsPage />} />
              <Route path="/org/:slug" element={<OrganizationDetailPage />} />
              <Route path="/teams" element={<TeamsPage />} />
              <Route path="/teams/:id" element={<TeamDetailPage />} />
              <Route path="/notifications" element={<NotificationsPage />} />
              {/* Organization moderation (admin / account manager only) */}
              <Route
                path="/manage/organizations"
                element={<ManageOrganizationsPage />}
              />
              {/* Verified users list (admin / account manager only) */}
              <Route
                path="/manage/verified-users"
                element={<VerifiedUsersPage />}
              />
              <Route
                path="/orgs-to-approve"
                element={<RedirectKeepingQuery to="/manage/organizations" />}
              />
              <Route
                path="/verified-users"
                element={<RedirectKeepingQuery to="/manage/verified-users" />}
              />
              {/* Accepts an organization invitation from ?token= */}
              <Route path="/invite" element={<AcceptInvitePage />} />
            </Route>

            {/* Admin page keeps its own full-width chrome */}
            <Route path="/admin" element={<AdminPage />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </LanguageProvider>
  );
}

export default App;
