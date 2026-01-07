import { Outlet, Link, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./AdminLayout.css";

const AdminLayout = () => {
  const location = useLocation();
  const { user, logout } = useAuth();

  return (
    <div className="admin-layout">
      <nav className="admin-nav">
        <div className="nav-container">
          <h1 className="nav-logo">Trang Quản Trị</h1>
          <div className="nav-links">
            <Link
              to="/admin/users"
              className={`nav-link ${
                location.pathname === "/admin/users" ? "active" : ""
              }`}
            >
              Người Dùng
            </Link>
            <Link
              to="/admin/products"
              className={`nav-link ${
                location.pathname === "/admin/products" ? "active" : ""
              }`}
            >
              Sản Phẩm
            </Link>
            <Link to="/user" className="nav-link user-view">
              Giao Diện Người Dùng
            </Link>
            <div className="user-info">
              <span>{user?.name}</span>
              <button onClick={logout} className="btn btn-danger btn-sm">
                Đăng Xuất
              </button>
            </div>
          </div>
        </div>
      </nav>
      <main className="admin-content">
        <Outlet />
      </main>
    </div>
  );
};

export default AdminLayout;
