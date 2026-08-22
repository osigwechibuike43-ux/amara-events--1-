import { Navigate, Route, Routes } from "react-router-dom";
import { AdminDashboardHome } from "./admin/AdminDashboardHome";
import { AdminInquiries } from "./admin/AdminInquiries";
import { AdminLayout } from "./admin/AdminLayout";
import { AdminLegalPages } from "./admin/AdminLegalPages";
import { AdminLogin } from "./admin/AdminLogin";
import { AdminResourceRoute } from "./admin/AdminResourceRoute";
import { AdminSettings } from "./admin/AdminSettings";
import { HomePage } from "./pages/HomePage";
import { LegalPage } from "./pages/LegalPage";

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route
        path="/privacy-policy"
        element={<LegalPage slug="privacy-policy" />}
      />
      <Route
        path="/terms-of-service"
        element={<LegalPage slug="terms-of-service" />}
      />

      <Route path="/admin/login" element={<AdminLogin />} />
      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<AdminDashboardHome />} />
        <Route path="inquiries" element={<AdminInquiries />} />
        <Route path="settings" element={<AdminSettings />} />
        <Route path="legal" element={<AdminLegalPages />} />
        <Route path=":resource" element={<AdminResourceRoute />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
