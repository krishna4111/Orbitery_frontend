import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import ProtectedRoute from "./ProtectedRoute";
import TicketsPage from "../pages/TicketsPage";
import AppLayout from "./AppLayout";
import AuthPage from "../pages/AuthPage";
import TeamPage from "../pages/TeamPage";
import ClientPage from "../pages/ClientPage";
import Dashboard from "../pages/Dashboard";
import TeamInviteAcceptPage from "../pages/TeamInviteAcceptPage";
import TicketDetailPage from "../pages/TicketDetailPage";

const Router = () => {
  return (
    <>
      <BrowserRouter>
        <Routes>
          {/* Public routes */}
          <Route path="auth">
            <Route path="signup" element={<AuthPage mode={"signup"} />}></Route>
            <Route path="login" element={<AuthPage mode={"login"} />}></Route>
          </Route>

          <Route path="invite/accept" element={<TeamInviteAcceptPage />} />

          {/* Protected routes */}
          <Route element={<ProtectedRoute />}>
            <Route element={<AppLayout />}>
              <Route index element={<Navigate to="/tickets" replace />} />
              <Route path="tickets">
                <Route index element={<TicketsPage />} />
                <Route path=":ticketId" element={<TicketDetailPage />} />
              </Route>
              <Route path="teams" element={<TeamPage />} />
              <Route path="clients" element={<ClientPage />} />
              <Route path="dashboards" element={<Dashboard />} />
            </Route>
          </Route>
          <Route path="*" element={<Navigate to="/tickets" replace />} />
        </Routes>
      </BrowserRouter>
    </>
  );
};

export default Router;
