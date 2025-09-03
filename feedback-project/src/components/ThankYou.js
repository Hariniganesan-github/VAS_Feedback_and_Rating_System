import React, { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../App";

export default function ThankYou() {
  const { auth, setAuth } = useContext(AuthContext);
  const navigate = useNavigate();
  const logout = () => { setAuth(null); navigate("/"); };

  return (
    <div style={styles.page}>
      <div style={styles.overlay}></div>

      <div style={{ ...styles.center, flexDirection: 'column', gap: 12, position: "relative", zIndex: 1, color: "#fff" }}>
      {/* <img 
          src="https://images.unsplash.com/photo-1526948128573-703ee1aeb6fa?q=80&w=800&auto=format&fit=crop" 
          alt="thanks" 
          style={{ width: 160, borderRadius: 12, marginBottom: 10 }} 
        /> */}
        <h3>Thanks for the feedback!</h3>
        <p className="small-muted" style={{ color: "#ccc" }}>Your feedback was successfully submitted.</p>

        <div style={{ display: 'flex', gap: 10 }}>
          <Link to="/">
            <button style={styles.transparentBtn}>Return to Home</button>
          </Link>
          {auth?.role === "user" && (
            <Link to="/user">
              <button style={styles.transparentBtn}>Back to User Panel</button>
            </Link>
          )}
          <button style={styles.transparentBtn} onClick={logout}>Logout</button>
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    backgroundImage: `url("https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQp0kZ5dKTsVPTjueQWx6p6j4azS7ui5LHmq0LRHje4gk1os61Ewcmh03o&s=10")`,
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
  center: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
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
  }
};
