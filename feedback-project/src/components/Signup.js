import React, { useState, useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import {
  getLocal,
  setLocal,
  USERS_KEY,
  ADMINS_KEY,
  AuthContext,
} from "../App";

export default function Signup() {
  const [role, setRole] = useState(null);
  const [formUser, setFormUser] = useState({
    username: "",
    email: "",
    password: "",
    location: "",
    phoneNumber: "",
    usertype: "Prepaid",
  });
  const [formAdmin, setFormAdmin] = useState({ username: "", password: "" });
  const { setAuth } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleUserSubmit = async (e) => {
    e.preventDefault();
    const { username, email, password, usertype, location, phoneNumber } = formUser;

    if (!username || !email || !password) {
      return alert("Please fill username, email, and password.");
    }

    try {
      const response = await fetch("http://localhost:8082/api/users/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ username, email, password, usertype, location, phoneNumber }),
      });

      if (!response.ok) {
        const errorText = await response.text();
        return alert(errorText || "Failed to signup.");
      }

      const result = await response.text();  // Use text() to get backend message
      alert(result);  // Show success message

      // Remove auto-login and navigation here to stay on signup page
      // setAuth({ role: "user", username });
      // navigate("/user");

      // Optional: clear form after success
      setFormUser({
        username: "",
        email: "",
        password: "",
        location: "",
        phoneNumber: "",
        usertype: "Prepaid",
      });

    } catch (err) {
      alert("Error: " + err.message);
    }
  };

  const handleAdminSubmit = async (e) => {
    e.preventDefault();
    const { username, password } = formAdmin;

    if (!username || !password) {
      return alert("Please fill username and password.");
    }

    try {
      const response = await fetch("http://localhost:8078/api/admin/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ username, password }),
      });

      if (!response.ok) {
        if (response.status === 409) {
          return alert("Admin username already exists.");
        } else {
          const error = await response.text();
          throw new Error(error || "Failed to signup.");
        }
      }

      let result;
      const contentType = response.headers.get("content-type");

      if (contentType && contentType.includes("application/json")) {
        result = await response.json();
      } else {
        result = await response.text();
      }

      alert(result); // show success message from backend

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
              <h2 style={styles.title}>Signup As</h2>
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
              <h3 style={styles.title}>User Signup</h3>
              <form onSubmit={handleUserSubmit}>
                <input
                  className="form-control"
                  style={styles.input}
                  placeholder="Username"
                  value={formUser.username}
                  onChange={(e) =>
                    setFormUser({ ...formUser, username: e.target.value })
                  }
                />
                <input
                  className="form-control"
                  style={styles.input}
                  placeholder="Email"
                  value={formUser.email}
                  onChange={(e) =>
                    setFormUser({ ...formUser, email: e.target.value })
                  }
                />
                <input
                  className="form-control"
                  style={styles.input}
                  type="password"
                  placeholder="Password"
                  value={formUser.password}
                  onChange={(e) =>
                    setFormUser({ ...formUser, password: e.target.value })
                  }
                />
                <input
                  className="form-control"
                  style={styles.input}
                  placeholder="Location"
                  value={formUser.location}
                  onChange={(e) =>
                    setFormUser({ ...formUser, location: e.target.value })
                  }
                />
                <input
                  className="form-control"
                  style={styles.input}
                  placeholder="Phone Number"
                  value={formUser.phoneNumber}
                  onChange={(e) =>
                    setFormUser({ ...formUser, phoneNumber: e.target.value })
                  }
                />
                <select
                  className="form-control"
                  style={styles.input}
                  value={formUser.usertype}
                  onChange={(e) =>
                    setFormUser({ ...formUser, usertype: e.target.value })
                  }
                >
                  <option>Prepaid</option>
                  <option>Postpaid</option>
                </select>
                <div style={styles.buttonRow}>
                  <button style={styles.transparentBtn} type="submit">
                    Create Account
                  </button>
                  <button
                    type="button"
                    style={styles.transparentBtn}
                    onClick={() => setRole(null)}
                  >
                    Back
                  </button>
                </div>
              </form>
            </div>
          ) : (
            <div>
              <h3 style={styles.title}>Admin Signup</h3>
              <form onSubmit={handleAdminSubmit}>
                <input
                  className="form-control"
                  style={styles.input}
                  placeholder="Username"
                  value={formAdmin.username}
                  onChange={(e) =>
                    setFormAdmin({ ...formAdmin, username: e.target.value })
                  }
                />
                <input
                  className="form-control"
                  style={styles.input}
                  type="password"
                  placeholder="Password"
                  value={formAdmin.password}
                  onChange={(e) =>
                    setFormAdmin({ ...formAdmin, password: e.target.value })
                  }
                />
                <div style={styles.buttonRow}>
                  <button style={styles.transparentBtn} type="submit">
                    Create Admin
                  </button>
                  <button
                    type="button"
                    style={styles.transparentBtn}
                    onClick={() => setRole(null)}
                  >
                    Back
                  </button>
                </div>
              </form>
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
    width: "450px",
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

