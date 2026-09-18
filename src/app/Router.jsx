import { BrowserRouter, Route, Routes } from "react-router-dom";
import ProtectedRoute from "./ProtectedRoute";
import TicketsPage from "../pages/TicketsPage";
import AppLayout from "./AppLayout";
import AuthPage from "../pages/AuthPage";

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

          {/* Protected routes */}
          <Route element={<ProtectedRoute />}>
            <Route element={<AppLayout />}>
              <Route path="tickets" element={<TicketsPage />}></Route>
            </Route>
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  );
};

export default Router;
