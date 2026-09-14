import { BrowserRouter, Route, Routes } from "react-router-dom";
import LoginPage from "../pages/LoginPage";
import ProtectedRoute from "./ProtectedRoute";
import TicketsPage from "../pages/TicketsPage";
import SignupPage from "../pages/SignupPage";
import AppLayout from "./AppLayout";

const Router = () => {
  return (
    <>
      <BrowserRouter>
        <Routes>
          {/* Public routes */}
          <Route to="/singup" element={<SignupPage />}></Route>
          <Route to="/login" element={<LoginPage />}></Route>

          {/* Protected routes */}
          <Route element={<ProtectedRoute />}>
            <Route element={<AppLayout />}>
              <Route to="tickets" element={<TicketsPage />}></Route>
            </Route>
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  );
};

export default Router;
