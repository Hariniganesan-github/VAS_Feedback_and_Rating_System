import React, { useState, useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import {
  getLocal,
  AuthContext,
  USERS_KEY,
  ADMINS_KEY,
} from "../App";

export default function Login() {
  const [role, setRole] = useState(null); // 'user' or 'admin'
  const [formUser, setFormUser] = useState({ email: "", password: "" });
  const [formAdmin, setFormAdmin] = useState({ username: "", password: "" });
  const { setAuth } = useContext(AuthContext);
  const navigate = useNavigate();

  // ✅ USER LOGIN FUNCTION
  const handleUserLogin = async (e) => {
  e.preventDefault();
  const { email, password } = formUser;

  if (!email || !password) {
    return alert("Please fill email and password/Invalid Credentials!!");
  }

  try {
    const response = await fetch("http://localhost:8082/api/users/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, password }),
    });

    const result = await response.text();

    // 🛑 Check if the response mentions "pending approval"
    if (result.toLowerCase().includes("pending approval")) {
      alert("Your account is pending approval by admin.");
      return; // Prevent navigation
    }

    // 🔐 Check for invalid credentials or other failures
    if (!response.ok || result.toLowerCase().includes("invalid")) {
      return alert("Login failed: " + result);
    }

    // ✅ Success: Save token and navigate
    localStorage.setItem("token", result);
    alert("Login successful");
    setAuth({ role: "user", email, token: result });
    navigate("/user");

  } catch (err) {
    alert("Error: " + err.message);
  }
};


  // ✅ ADMIN LOGIN FUNCTION
  const handleAdminLogin = async (e) => {
    e.preventDefault();
    const { username, password } = formAdmin;

    if (!username || !password) {
      return alert("Please fill username and password.");
    }

    try {
      const response = await fetch("http://localhost:8078/api/admin/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ username, password }),
      });

      if (!response.ok) {
        const errorText = await response.text();
        return alert(errorText || "Invalid admin credentials.");
      }

      setAuth({ role: "admin", username });
      navigate("/admin");
    } catch (err) {
      alert("Error: " + err.message);
    }
  };

  // ✅ SECURE API TEST FUNCTION (JWT protected endpoint)
  const callSecureApi = async () => {
    const token = localStorage.getItem("token");
    if (!token) {
      alert("You need to login first!");
      return;
    }

    try {
      const response = await fetch("http://localhost:8082/api/users/secure", {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        const error = await response.text();
        alert("Error: " + error);
        return;
      }

      const result = await response.text();
      alert(result); // Should say: "Access granted for: <email>"
    } catch (err) {
      alert("Error: " + err.message);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.overlay}></div>
      <div style={styles.card}>
        <div style={styles.inner}>
          {!role ? (
            <>
              <h2 style={styles.title}>Login As</h2>
              <div style={styles.buttonRow}>
                <button onClick={() => setRole("user")} style={styles.transparentBtn}>
                  User
                </button>
                <button onClick={() => setRole("admin")} style={styles.transparentBtn}>
                  Admin
                </button>
              </div>
              <div style={{ marginTop: "20px", textAlign: "center" }}>
                <Link to="/" style={styles.linkText}>
                  ← Return to Home
                </Link>
              </div>
            </>
          ) : role === "user" ? (
            <div>
              <h3 style={styles.title}>User Login</h3>
              <form onSubmit={handleUserLogin}>
                <input
                  className="form-control"
                  style={styles.input}
                  placeholder="Email"
                  value={formUser.email}
                  onChange={e => setFormUser({ ...formUser, email: e.target.value })}
                />
                <input
                  className="form-control"
                  style={styles.input}
                  type="password"
                  placeholder="Password"
                  value={formUser.password}
                  onChange={e => setFormUser({ ...formUser, password: e.target.value })}
                />
                <div style={styles.buttonRow}>
                  <button style={styles.transparentBtn} type="submit">
                    Login
                  </button>
                  <button type="button" style={styles.transparentBtn} onClick={() => setRole(null)}>
                    Back
                  </button>
                </div>
              </form>

        

              <div style={{ marginTop: "20px", textAlign: "center" }}>
                <Link to="/signup" style={styles.linkText}>
                  Don't have an account? Signup
                </Link>
              </div>
            </div>
          ) : (
            <div>
              <h3 style={styles.title}>Admin Login</h3>
              <form onSubmit={handleAdminLogin}>
                <input
                  className="form-control"
                  style={styles.input}
                  placeholder="Username"
                  value={formAdmin.username}
                  onChange={e => setFormAdmin({ ...formAdmin, username: e.target.value })}
                />
                <input
                  className="form-control"
                  style={styles.input}
                  type="password"
                  placeholder="Password"
                  value={formAdmin.password}
                  onChange={e => setFormAdmin({ ...formAdmin, password: e.target.value })}
                />
                <div style={styles.buttonRow}>
                  <button style={styles.transparentBtn} type="submit">
                    Login
                  </button>
                  <button type="button" style={styles.transparentBtn} onClick={() => setRole(null)}>
                    Back
                  </button>
                </div>
              </form>
              <div style={{ marginTop: "20px", textAlign: "center" }}>
                <Link to="/signup" style={styles.linkText}>
                  Don't have an account? Signup
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// --- Styles ---
const styles = {
  page: {
    minHeight: "100vh",
    backgroundImage: `url("https://scontent-maa3-1.xx.fbcdn.net/v/t39.30808-6/385264179_692881652874606_5493931851083003975_n.png?_nc_cat=101&ccb=1-7&_nc_sid=6ee11a&_nc_ohc=cjqE_XDHGFcQ7kNvwF0wPRj&_nc_oc=Admz8Jbt3FQDbNqxSco4wcSuOp-05l0NgjWYmWsgSLj8KSEqzJ-k9ICmsgWGGdDWGjc&_nc_zt=23&_nc_ht=scontent-maa3-1.xx&_nc_gid=VxxfWCxkQ2u-7OCzdSXBIg&oh=00_AfUIBa4CGBU_II0DdREAJti3WX9qhhQHdls_867BHID7rg&oe=68B62E67")`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    position: "relative",
    fontFamily: "'Segoe UI', sans-serif",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "20px",
  },
  overlay: {
    position: "absolute",
    top: 0,
    left: 0,
    height: "100%",
    width: "100%",
    backgroundColor: "rgba(0, 0, 0, 0.6)",
    zIndex: 0,
  },
  card: {
    position: "relative",
    zIndex: 1,
    backgroundColor: "rgba(255, 255, 255, 0.08)",
    backdropFilter: "blur(10px)",
    borderRadius: "20px",
    padding: "40px",
    width: "400px",
    color: "#fff",
    textAlign: "center",
    boxShadow: "0 15px 30px rgba(0,0,0,0.3)",
  },
  inner: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  },
  title: {
    fontSize: "24px",
    fontWeight: "600",
    marginBottom: "20px",
  },
  input: {
    width: "100%",
    padding: "12px",
    marginBottom: "12px",
    borderRadius: "10px",
    border: "1px solid #ccc",
    fontSize: "14px",
  },
  buttonRow: {
    display: "flex",
    gap: "10px",
    marginTop: "15px",
    justifyContent: "center",
    flexWrap: "wrap",
  },
  transparentBtn: {
    backgroundColor: "transparent",
    border: "1.5px solid #ffffff",
    color: "#ffffff",
    padding: "10px 20px",
    fontSize: "14px",
    borderRadius: "8px",
    cursor: "pointer",
    transition: "all 0.3s ease",
  },
  linkText: {
    color: "#FFD13F",
    textDecoration: "none",
    fontSize: "14px",
  },
};

