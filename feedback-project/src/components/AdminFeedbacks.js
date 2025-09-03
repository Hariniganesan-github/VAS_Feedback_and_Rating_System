import React, { useContext, useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext, FEEDBACKS_KEY, getLocal } from "../App";

export default function AdminFeedbacks() {
  const { auth, setAuth } = useContext(AuthContext);
  const navigate = useNavigate();

  // ✅ Always call hooks at top-level
  const list = useMemo(() => getLocal(FEEDBACKS_KEY), []);

  if (!auth || auth.role !== "admin") {
    return (
      <div style={styles.page}>
        <h4>Unauthorized</h4>
        <p className="small-muted">Please login as admin first.</p>
        <div style={{ display: "flex", gap: 10 }}>
          <Link to="/login">
            <button style={styles.primaryBtn}>Login</button>
          </Link>
          <Link to="/">
            <button style={styles.secondaryBtn}>Return Home</button>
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
      <div style={styles.header}>
        <h4>All User Feedbacks</h4>
        <div style={{ display: "flex", gap: 8 }}>
          <Link to="/admin">
            <button style={styles.secondaryBtn}>Back to Admin Panel</button>
          </Link>
          <Link to="/">
            <button style={styles.secondaryBtn}>Return Home</button>
          </Link>
          <button style={styles.dangerBtn} onClick={logout}>
            Logout
          </button>
        </div>
      </div>

      {list.length === 0 ? (
        <p className="small-muted">No feedback submitted yet.</p>
      ) : (
        <div style={styles.tableCard}>
          <div style={{ overflowX: "auto" }}>
            <table style={styles.table}>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Location</th>
                  <th>Usertype</th>
                  <th>Bandwidth</th>
                  <th>Communication</th>
                  <th>Network</th>
                  <th>Service Care</th>
                  <th>Overall</th>
                  <th>Comments</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {list.map((f) => (
                  <tr key={f.feedbackid}>
                    <td>{f.username}</td>
                    <td>{f.email}</td>
                    <td>{f.phone_number}</td>
                    <td>{f.location}</td>
                    <td>{f.usertype}</td>
                    <td>{f.bandwidth}</td>
                    <td>{f.communication}</td>
                    <td>{f.network}</td>
                    <td>{f.service_provider_care}</td>
                    <td>{f.overall_satisfaction}</td>
                    <td>{f.comments}</td>
                    <td>{f.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

const styles = {
  page: {
    backgroundColor: "#121212",
    minHeight: "100vh",
    padding: "20px",
    color: "#fff",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "20px",
  },
  primaryBtn: {
    backgroundColor: "#007bff",
    color: "#fff",
    border: "none",
    padding: "8px 16px",
    borderRadius: "6px",
    cursor: "pointer",
  },
  secondaryBtn: {
    backgroundColor: "transparent",
    color: "#fff",
    border: "1px solid #fff",
    padding: "8px 16px",
    borderRadius: "6px",
    cursor: "pointer",
  },
  dangerBtn: {
    backgroundColor: "#dc3545",
    color: "#fff",
    border: "none",
    padding: "8px 16px",
    borderRadius: "6px",
    cursor: "pointer",
  },
  tableCard: {
    backgroundColor: "rgba(255,255,255,0.05)",
    marginTop: "20px",
    padding: "15px",
    borderRadius: "12px",
    boxShadow: "0 2px 6px rgba(0,0,0,0.5)",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    borderRadius: "10px",
    overflow: "hidden",
  },
};

// Inline styles for table headers and cells
const tableStyles = document.createElement("style");
tableStyles.innerHTML = `
  table th {
    padding: 12px;
    background-color: rgba(255,255,255,0.1);
    text-align: left;
    font-weight: 600;
  }
  table td {
    padding: 12px;
    border-bottom: 1px solid rgba(255,255,255,0.2);
  }
  table tr:nth-child(even) {
    background-color: rgba(255,255,255,0.05);
  }
`;
document.head.appendChild(tableStyles);

