import HomePage from "./pages/HomePage";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import RoleLoginPage from "./pages/RoleLoginPage";
import AdminPage from "./pages/AdminPage";
import GramSevakPage from "./pages/GramSevakPage";
import NoticesPage from "./pages/NoticesPage";
import PhotosPage from "./pages/PhotosPage";
import { getAuthSession } from "./services/authSession";
import type { AppRole } from "./services/authSession";

function ProtectedRolePage({ role }: { role: AppRole }) {
  const session = getAuthSession();
  if (!session) return <Navigate to={role === "ADMIN" ? "/admin/login" : "/gramsevak/login"} replace />;
  if (session.role !== role) return <Navigate to={session.role === "ADMIN" ? "/admin" : "/gram-sevak"} replace />;
  return role === "ADMIN" ? <AdminPage session={session} /> : <GramSevakPage session={session} />;
}

function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/notices" element={<NoticesPage />} />
        <Route path="/photos" element={<PhotosPage />} />
        <Route path="/admin/login" element={<RoleLoginPage role="ADMIN" />} />
        <Route path="/admin" element={<ProtectedRolePage role="ADMIN" />} />
        <Route path="/gram-sevak/login" element={<RoleLoginPage role="GRAM_SEVAK" />} />
        <Route path="/gramsevak/login" element={<RoleLoginPage role="GRAM_SEVAK" />} />
        <Route path="/gram-sevak" element={<ProtectedRolePage role="GRAM_SEVAK" />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
