import React, { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../App";

export default function UserHome() {
  const { auth, setAuth } = useContext(AuthContext);
  const navigate = useNavigate();

  if (!auth || auth.role !== "user") {
    return (
      <div style={styles.unauthContainer}>
        <h4 style={styles.unauthTitle}>Unauthorized</h4>
        <p style={styles.unauthSubtitle}>Please login as a user.</p>
        <div style={styles.btnGroup}>
          <Link to="/login">
            <button style={styles.transparentBtn}>Login</button>
          </Link>
          <Link to="/">
            <button style={styles.transparentBtn}>Return Home</button>
          </Link>
        </div>
      </div>
    );
  }

  const logout = () => {
    setAuth(null);
    navigate("/");
  };

  // New handler for Feedback button click
  const handleFeedbackClick = async () => {
  const token = localStorage.getItem("token");
  if (!token) {
    alert("Token missing. Please log in again.");
    return;
  }

  try {
    const response = await fetch("http://localhost:8082/api/users/secure", {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    console.log("Response status:", response.status); // Check response
    const text = await response.text();

    if (!response.ok) {
      alert("Access denied: " + text);
    } else {
      alert("Access granted: Navigating to feedback form.");
      navigate("/user/feedback");
    }
  } catch (err) {
    alert("Network error: " + err.message);
  }
};

  const testSecureApi = async () => {
  const token = localStorage.getItem("token");
  if (!token) {
    alert("Token missing. Please log in again.");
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
      const text = await response.text();
      alert("Access denied: " + text);
    } else {
      alert("Access granted: Your token is valid.");
    }
  } catch (err) {
    alert("Network error: " + err.message);
  }
};


  return (
    <div style={styles.page}>
      <div style={styles.overlay}></div>

      <div style={styles.container}>
        <div style={styles.header}>
          <div><strong>Email:</strong> {auth.email}</div> 
          <div style={styles.btnGroup}>
            <Link to="/">
              <button style={styles.transparentBtn}>Return Home</button>
            </Link>
            <button onClick={logout} style={styles.transparentBtn}>Logout</button>
          </div>
        </div>

        <div style={styles.card}>
          <h2 style={styles.title}>Welcome to User Dashboard</h2>
          <p style={styles.subtitle}>Click the buttons below to continue.</p>

          <div style={styles.centerBtnWrapper}>
            {/* Changed: feedback button now calls handler */}
            <button onClick={handleFeedbackClick} style={styles.transparentBtn}>
              Feedback
            </button>
          </div>

          <div style={styles.centerBtnWrapper}>
            <Link to="/user/review">
              <button style={styles.transparentBtn}>My Feedback</button>
            </Link>
          </div>

          
        </div>
      </div>
    </div>
  );
}

// STYLES unchanged...


// --- STYLES ---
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
  container: {
    position: "relative",
    zIndex: 1,
    maxWidth: "700px",
    width: "100%",
    color: "#fff",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "24px",
    flexWrap: "wrap",
    gap: "10px",
  },
  btnGroup: {
    display: "flex",
    gap: "10px",
    flexWrap: "wrap",
  },
  centerBtnWrapper: {
    display: "flex",
    justifyContent: "center",
    marginTop: "20px",
  },
  card: {
    backgroundColor: "rgba(255, 255, 255, 0.1)",
    backdropFilter: "blur(10px)",
    borderRadius: "16px",
    padding: "30px",
    boxShadow: "0 20px 40px rgba(0,0,0,0.3)",
    textAlign: "center",
  },
  title: {
    fontSize: "28px",
    fontWeight: "700",
    color: "#fff",
    marginBottom: "10px",
  },
  subtitle: {
    fontSize: "16px",
    fontWeight: "400",
    color: "#ccc",
    marginBottom: "20px",
  },
  transparentBtn: {
    backgroundColor: "transparent",
    border: "1.5px solid #ffffff",
    color: "#ffffff",
    padding: "10px 22px",
    fontSize: "15px",
    borderRadius: "8px",
    cursor: "pointer",
    transition: "all 0.3s ease",
  },
  unauthContainer: {
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fcebea",
    padding: "20px",
  },
  unauthTitle: {
    fontSize: "24px",
    color: "#c62828",
  },
  unauthSubtitle: {
    fontSize: "14px",
    color: "#666",
    marginBottom: "16px",
  },
};

