import { Outlet, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./UserLayout.css";

const UserLayout = () => {
  const { user, logout, isAdmin } = useAuth();

  return (
    <div className="user-layout">
      <nav className="user-nav">
        <div className="nav-container">
          <Link to="/user" className="nav-logo">
            Cửa Hàng
          </Link>
          <div className="nav-actions">
            {isAdmin && (
              <Link to="/admin" className="btn btn-admin">
                Quản Trị
              </Link>
            )}
            <div className="user-info">
              <span>{user?.name}</span>
              <button onClick={logout} className="btn btn-danger btn-sm">
                Đăng Xuất
              </button>
            </div>
          </div>
        </div>
      </nav>
      <main className="user-content">
        <Outlet />
      </main>
      <footer className="user-footer">
        <p>© 2026 Product Store. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default UserLayout;
