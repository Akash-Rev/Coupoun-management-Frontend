import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "./context/AuthContext";
import MainLayout from "./layouts/MainLayout";
import Login from "./pages/login";
import Signup from "./pages/singup";
import Coupon from "./pages/Coupon";
import AdminCoupons from "./pages/AdminCoupons";

const AuthRedirect = () => {
  const { user } = useAuth();

  if (!user) return <Navigate to="/login" replace />;
  return <Navigate to={user.role === "admin" ? "/admin" : "/claim"} replace />;
};

const ProtectedRoute = ({ children, role }) => {
  const { user } = useAuth();

  if (!user || (role && user.role !== role)) return <AuthRedirect />;
  return children;
};

const GuestRoute = ({ children }) => {
  
  const { user } = useAuth();
  return user ? <AuthRedirect /> : children;
};

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<GuestRoute><Login /></GuestRoute>} />
        <Route path="/signup" element={<GuestRoute><Signup /></GuestRoute>} />

        <Route element={<MainLayout />}>
          <Route path="/claim" element={<ProtectedRoute><Coupon /></ProtectedRoute>} />
          <Route path="/admin" element={<ProtectedRoute role="admin"><AdminCoupons /></ProtectedRoute>} />
        </Route>

        <Route path="*" element={<AuthRedirect />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
