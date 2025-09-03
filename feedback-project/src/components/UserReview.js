import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { AuthContext, FEEDBACKS_KEY, getLocal } from "../App";

export default function UserReview() {
  const { auth } = useContext(AuthContext);

  if (!auth || auth.role !== "user") {
    return (
      <div style={styles.unauthContainer}>
        <h4 style={styles.unauthTitle}>Unauthorized</h4>
        <p style={styles.unauthSubtitle}>Please login as a user first.</p>
        <Link to="/login">
          <button style={styles.transparentBtn}>Login</button>
        </Link>
      </div>
    );
  }

  // Fetch all feedbacks
  const allFeedbacks = getLocal(FEEDBACKS_KEY) || [];

  // Filter only current user’s feedback
  const userFeedbacks = allFeedbacks.filter(
    (fb) => fb.username?.trim() === auth.username?.trim()
  );

  return (
    <div style={styles.page}>
      {/* Overlay */}
      <div style={styles.overlay}></div>

      {/* Content */}
      <div style={styles.container}>
        <h2 style={styles.title}>My Submitted Feedback</h2>

        {userFeedbacks.length === 0 ? (
          <p style={styles.subtitle}>You haven’t submitted any feedback yet.</p>
        ) : (
          <div style={styles.feedbackList}>
            {userFeedbacks.map((fb) => (
              <div key={fb.feedbackid} style={styles.card}>
                <p><strong>Email:</strong> {fb.email}</p>
                <p><strong>Phone:</strong> {fb.phone_number}</p>
                <p><strong>Location:</strong> {fb.location}</p>
                <p><strong>User Type:</strong> {fb.usertype}</p>
                <p><strong>Bandwidth:</strong> {fb.bandwidth}</p>
                <p><strong>Communication:</strong> {fb.communication}</p>
                <p><strong>Network:</strong> {fb.network}</p>
                <p><strong>Service Provider Care:</strong> {fb.service_provider_care}</p>
                <p><strong>Overall Satisfaction:</strong> {fb.overall_satisfaction}</p>
                <p><strong>Comments:</strong> {fb.comments}</p>
                <p><strong>Status:</strong> {fb.status}</p>
              </div>
            ))}
          </div>
        )}

        <div style={styles.centerBtnWrapper}>
          <Link to="/user">
            <button style={styles.transparentBtn}>Back to User Home</button>
          </Link>
        </div>
      </div>
    </div>
  );
}

// --- STYLES (copied from UserHome for consistency) ---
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
    maxWidth: "900px",
    width: "100%",
    color: "#fff",
    backgroundColor: "rgba(255, 255, 255, 0.1)",
    backdropFilter: "blur(10px)",
    borderRadius: "16px",
    padding: "30px",
    boxShadow: "0 20px 40px rgba(0,0,0,0.3)",
    textAlign: "center",
    maxHeight: "90vh",
    overflowY: "auto",
  },
  title: {
    fontSize: "28px",
    fontWeight: "700",
    color: "#fff",
    marginBottom: "20px",
  },
  subtitle: {
    fontSize: "16px",
    fontWeight: "400",
    color: "#ccc",
    marginBottom: "20px",
  },
  feedbackList: {
    textAlign: "left",
  },
  card: {
    backgroundColor: "rgba(255, 255, 255, 0.15)",
    borderRadius: "12px",
    padding: "20px",
    marginBottom: "15px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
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
  centerBtnWrapper: {
    display: "flex",
    justifyContent: "center",
    marginTop: "20px",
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

