import React, { useContext, useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../App";

export default function AdminHome() {
  const { auth, setAuth } = useContext(AuthContext);
  const navigate = useNavigate();

  const [showPending, setShowPending] = useState(false);
  const [pendingUsers, setPendingUsers] = useState([]);

  const fetchPendingUsers = async () => {
    try {
      const res = await fetch("http://localhost:8078/api/admin/pending-users");
      const data = await res.json();
      setPendingUsers(data);
    } catch (err) {
      alert("Error fetching pending users: " + err.message);
    }
  };

  const handleApprove = async (userid) => {
    try {
      const res = await fetch(`http://localhost:8078/api/admin/approve/${userid}`, {
        method: "PUT",
      });

      if (!res.ok) {
        const msg = await res.text();
        return alert("Approval failed: " + msg);
      }

      alert("User approved successfully");
      setPendingUsers((prev) => prev.filter((u) => u.userid !== userid));
    } catch (err) {
      alert("Error approving user: " + err.message);
    }
  };

  // === New handler for rejecting users ===
  const handleReject = async (userid) => {
    try {
      const res = await fetch(`http://localhost:8078/api/admin/reject/${userid}`, {
        method: "PUT",
      });

      if (!res.ok) {
        const msg = await res.text();
        return alert("Rejection failed: " + msg);
      }

      alert("User rejected successfully");
      setPendingUsers((prev) => prev.filter((u) => u.userid !== userid));
    } catch (err) {
      alert("Error rejecting user: " + err.message);
    }
  };

  useEffect(() => {
    if (showPending) {
      fetchPendingUsers();
    }
  }, [showPending]);

  if (!auth || auth.role !== "admin") {
    return (
      <div style={styles.unauthContainer}>
        <h4 style={styles.unauthTitle}>Unauthorized</h4>
        <p style={styles.unauthSubtitle}>Please login as an admin.</p>
        <div style={styles.btnGroup}>
          <Link to="/login">
            <button style={styles.accentBtn}>Login</button>
          </Link>
          <Link to="/">
            <button style={styles.linkBtn}>Return Home</button>
          </Link>
        </div>
      </div>
    );
  }

  const logout = () => {
    setAuth(null);
    navigate("/");
  };

  return (
    <div style={styles.page}>
      <div style={styles.overlay}></div>

      <div style={styles.container}>
        <div style={styles.header}>
          <div style={styles.adminText}>
            <strong>Admin:</strong> {auth.username}
          </div>
          <div style={styles.actionButtons}>
            <Link to="/">
              <button style={styles.linkBtn}>Return Home</button>
            </Link>
            <button onClick={logout} style={styles.logoutBtn}>
              Logout
            </button>
          </div>
        </div>

        <div style={styles.card}>
          <h2 style={styles.cardTitle}>Admin Panel</h2>
          <p style={styles.cardSubtitle}>
            View user feedback entries or review and change statuses.
          </p>

          <div style={styles.buttonRow}>
            <Link to="/admin/feedbacks">
              <button style={styles.transparentBtn}>Entered Feedback</button>
            </Link>
            <Link to="/admin/review">
              <button style={styles.transparentBtn}>Feedback Review</button>
            </Link>
            <button
              style={styles.transparentBtn}
              onClick={() => setShowPending(!showPending)}
            >
              {showPending ? "Hide Pending Users" : "Show Pending Users"}
            </button>
          </div>

          {/* Conditionally show pending users table */}
          {showPending && (
            <div style={{ marginTop: "30px", textAlign: "left" }}>
              <h3 style={{ color: "#fff" }}>Pending User Approvals</h3>
              {pendingUsers.length === 0 ? (
                <p style={{ color: "#ccc" }}>No pending users available.</p>
              ) : (
                <table style={styles.table}>
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Username</th>
                      <th>Email</th>
                      <th>Usertype</th>
                      <th>Location</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {pendingUsers.map((user) => (
                      <tr key={user.userid}>
                        <td>{user.userid}</td>
                        <td>{user.username}</td>
                        <td>{user.email}</td>
                        <td>{user.usertype}</td>
                        <td>{user.location}</td>
                        <td>
                          <button
                            onClick={() => handleApprove(user.userid)}
                            style={styles.approveBtn}
                          >
                            Approve ✅
                          </button>

                          {/* New Reject button added here */}
                          <button
                            onClick={() => handleReject(user.userid)}
                            style={styles.rejectBtn}
                          >
                            Reject ❌
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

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
  adminText: {
    fontSize: "16px",
    color: "#ddd",
  },
  actionButtons: {
    display: "flex",
    gap: "10px",
    flexWrap: "wrap",
  },
  card: {
    backgroundColor: "rgba(255, 255, 255, 0.1)",
    backdropFilter: "blur(10px)",
    borderRadius: "16px",
    padding: "30px",
    boxShadow: "0 20px 40px rgba(0,0,0,0.3)",
    textAlign: "center",
  },
  cardTitle: {
    fontSize: "28px",
    fontWeight: "700",
    color: "#fff",
    marginBottom: "10px",
  },
  cardSubtitle: {
    fontSize: "16px",
    fontWeight: "400",
    color: "#ccc",
    marginBottom: "20px",
  },
  buttonRow: {
    display: "flex",
    justifyContent: "center",
    gap: "15px",
    flexWrap: "wrap",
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
  accentBtn: {
    backgroundColor: "transparent",
    color: "#fff",
    padding: "10px 22px",
    fontSize: "15px",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
  },
  linkBtn: {
    backgroundColor: "transparent",
    color: "#ffffff",
    border: "1.5px solid #ffffff",
    padding: "10px 20px",
    fontSize: "14px",
    borderRadius: "6px",
    cursor: "pointer",
    transition: "all 0.3s ease",
  },
  logoutBtn: {
    backgroundColor: "transparent",
    color: "#ffffff",
    border: "1.5px solid #ffffff",
    padding: "10px 20px",
    fontSize: "14px",
    borderRadius: "6px",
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
  btnGroup: {
    display: "flex",
    gap: "10px",
    flexWrap: "wrap",
  },

  table: {
    width: "100%",
    marginTop: "15px",
    backgroundColor: "#222",
    borderCollapse: "collapse",
    color: "#fff",
  },
  approveBtn: {
    backgroundColor: "#28a745",
    color: "#fff",
    border: "none",
    padding: "6px 12px",
    borderRadius: "6px",
    cursor: "pointer",
  },

  // Added style for reject button
  rejectBtn: {
    backgroundColor: "#dc3545",
    color: "#fff",
    border: "none",
    padding: "6px 12px",
    borderRadius: "6px",
    cursor: "pointer",
    marginLeft: "10px",
  },
};

