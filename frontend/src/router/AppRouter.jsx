import { Routes, Route, Navigate, useLocation, Link } from "react-router-dom";
import { useAuth } from "../features/auth/AuthContext";
import DashboardLayout from "../layouts/DashboardLayout";
import AuthPage from "../features/auth/AuthPage";
import DashboardPage from "../features/dashboard/DashboardPage";
import ProjectsPage from "../features/projects/ProjectsPage";
import ProjectDetailsPage from "../features/projects/ProjectDetailsPage";
import MessagesPage from "../features/messages/MessagesPage";
import ProfilePage from "../features/profile/ProfilePage";
import AdminPage from "../features/admin/AdminPage";
import { Loading } from "../components/ui/State";
function PrivateLayout() {
  const { user } = useAuth();
  const location = useLocation();
  return user ? (
    <DashboardLayout />
  ) : (
    <Navigate
      to="/login"
      state={{ from: location.pathname + location.search }}
      replace
    />
  );
}
export default function AppRouter() {
  const { loading } = useAuth();
  if (loading)
    return (
      <div className="initial-loading">
        <Loading />
      </div>
    );
  return (
    <Routes>
      <Route path="/login" element={<AuthPage key="login" />} />
      <Route
        path="/register"
        element={<AuthPage key="register" mode="register" />}
      />
      <Route element={<PrivateLayout />}>
        <Route index element={<DashboardPage />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/projects/:id" element={<ProjectDetailsPage />} />
        <Route path="/messages" element={<MessagesPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/admin" element={<AdminPage />} />
        <Route
          path="*"
          element={
            <div className="empty-state">
              <h1>Page introuvable</h1>
              <Link className="button primary" to="/">
                Revenir à mon espace
              </Link>
            </div>
          }
        />
      </Route>
    </Routes>
  );
}
