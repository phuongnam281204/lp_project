import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import "./Login.css";

const Register = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [role, setRole] = useState<"admin" | "user">("user");
  const [error, setError] = useState("");
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (password !== confirmPassword) {
      setError("Mật khẩu không khớp");
      return;
    }

    if (password.length < 6) {
      setError("Mật khẩu phải có ít nhất 6 ký tự");
      return;
    }

    const success = register(name, email, password, role);

    if (success) {
      if (role === "admin") {
        navigate("/admin");
      } else {
        navigate("/user");
      }
    } else {
      setError("Email đã tồn tại");
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1>Đăng Ký</h1>
        <p className="auth-subtitle">Tạo tài khoản mới để bắt đầu.</p>

        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Họ và Tên</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Nhập họ tên của bạn"
              required
            />
          </div>

          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Nhập email của bạn"
              required
            />
          </div>

          <div className="form-group">
            <label>Mật khẩu</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Nhập mật khẩu"
              required
            />
          </div>

          <div className="form-group">
            <label>Xác nhận Mật khẩu</label>
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Nhập lại mật khẩu"
              required
            />
          </div>

          <div className="form-group">
            <label>Loại Tài Khoản</label>
            <div className="role-selector">
              <div
                className={`role-option ${role === "user" ? "active" : ""}`}
                onClick={() => setRole("user")}
              >
                <h4>Người Dùng</h4>
                <p>Xem và duyệt sản phẩm</p>
              </div>
              <div
                className={`role-option ${role === "admin" ? "active" : ""}`}
                onClick={() => setRole("admin")}
              >
                <h4>Quản Trị Viên</h4>
                <p>Quản lý người dùng & sản phẩm</p>
              </div>
            </div>
          </div>

          <button type="submit" className="btn btn-primary btn-full">
            Đăng Ký
          </button>
        </form>

        <div className="auth-footer">
          <p>
            Đã có tài khoản? <Link to="/login">Đăng nhập tại đây</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
