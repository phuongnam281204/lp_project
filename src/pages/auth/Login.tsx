import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import "./Login.css";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    const success = login(email, password);

    if (success) {
      // Check role and redirect accordingly
      const user = JSON.parse(localStorage.getItem("user") || "{}");
      if (user.role === "admin") {
        navigate("/admin");
      } else {
        navigate("/user");
      }
    } else {
      setError("Email hoặc mật khẩu không đúng");
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1>Đăng Nhập</h1>
        <p className="auth-subtitle">
          Chào mừng bạn quay lại! Vui lòng đăng nhập để tiếp tục.
        </p>

        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleSubmit}>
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

          <button type="submit" className="btn btn-primary btn-full">
            Đăng Nhập
          </button>
        </form>

        <div className="auth-footer">
          <p>
            Chưa có tài khoản? <Link to="/register">Đăng ký tại đây</Link>
          </p>
        </div>

        <div className="demo-credentials">
          <p>
            <strong>Tài khoản Demo:</strong>
          </p>
          <p>Quản trị viên: admin@admin.com / admin123</p>
          <p>Người dùng: user@user.com / user123</p>
        </div>
      </div>
    </div>
  );
};

export default Login;
