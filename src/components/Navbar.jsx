import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
  };

  return (
    <nav className="bg-white border-b border-gray-200 px-6 py-3 flex items-center justify-between">
      <Link to="/" className="text-lg font-bold text-blue-600">CouponApp</Link>

      <div className="flex items-center gap-4">
        {user ? (
          <>
            {user.role === "admin" && (
              <Link to="/admin" className="text-sm text-gray-600 hover:text-blue-600">
                Manage Coupons
              </Link>
            )}
            {user.role === "user" && (
              <Link to="/claim" className="text-sm text-gray-600 hover:text-blue-600">
                Claim Coupon
              </Link>
            )}
            <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full capitalize">
              {user.role}
            </span>
            <button
              onClick={handleLogout}
              className="text-sm text-red-500 hover:text-red-700 font-medium"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="text-sm text-gray-600 hover:text-blue-600">Login</Link>
            <Link to="/signup" className="text-sm bg-blue-600 text-white px-4 py-1.5 rounded-lg hover:bg-blue-700">
              Sign Up
            </Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
