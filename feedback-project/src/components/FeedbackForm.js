import React, { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext, FEEDBACKS_KEY, getLocal, setLocal } from "../App";

function getFeedbacks() {
  return getLocal(FEEDBACKS_KEY);
}
function setFeedbacks(list) {
  setLocal(FEEDBACKS_KEY, list);
}

export default function FeedbackForm() {
  const { auth, setAuth } = useContext(AuthContext);
  const navigate = useNavigate();

  const allUsers = getLocal("users") || [];
  const loggedInUser = allUsers.find(
    (u) => u.email === auth?.email && u.password === auth?.password
  );

  const [form, setForm] = useState({
    username: loggedInUser?.username || "",
    email: loggedInUser?.email || "",
    phoneNumber: "",
    location: "",
    usertype: "Prepaid",
    bandwidth: 5,
    communication: 5,
    network: 5,
    service_provider_care: 5,
    overall_satisfaction: 5,
    comments: ""
  });

  const onChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();

    if (!form.comments.trim()) {
      return alert("Please enter comments.");
    }

    const payload = {
      username: form.username,
      email: form.email,
      phoneNumber: form.phoneNumber,
      usertype: form.usertype.toLowerCase(),
      location: form.location,
      serviceProviderCare: Number(form.service_provider_care),
      network: Number(form.network),
      bandwidth: Number(form.bandwidth),
      communication: Number(form.communication),
      overallSatisfaction: Number(form.overall_satisfaction),
      comments: form.comments.trim()
    };

    try {
      const response = await fetch("http://localhost:8079/api/feedbacks/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(payload)
      });

      const message = await response.text();

      // ✅ Handle backend validation message
      if (
        message.toLowerCase().includes("must have an account older than 6 months") ||
        message.toLowerCase().includes("failed") ||
        message.toLowerCase().includes("error")
      ) {
        alert(message); // Show error from backend
        return; // Don’t navigate
      }

      alert(message || "Feedback submitted successfully.");

      // Store feedback locally too
const newFeedback = {
  feedbackid: Date.now(), // unique ID for local use
  username: form.username,
  email: form.email,
  phoneNumber: form.phoneNumber,
  usertype: form.usertype.toLowerCase(),
  location: form.location,
  service_provider_care: Number(form.service_provider_care),
  network: Number(form.network),
  bandwidth: Number(form.bandwidth),
  communication: Number(form.communication),
  overall_satisfaction: Number(form.overall_satisfaction),
  comments: form.comments.trim(),
  status: "Submitted"
};

const existingFeedbacks = getLocal(FEEDBACKS_KEY) || [];
const updatedFeedbacks = [...existingFeedbacks, newFeedback];
setLocal(FEEDBACKS_KEY, updatedFeedbacks);

      navigate("/thank-you");
    } catch (err) {
      alert("Error: " + err.message);
    }
  };

  const logout = () => {
    setAuth(null);
    navigate("/");
  };

  if (!auth || auth.role !== "user") {
    return (
      <div style={{ textAlign: "center", marginTop: "50px" }}>
        <h4>Unauthorized</h4>
        <p style={{ color: "#777" }}>Please login as a user first.</p>
        <div>
          <Link to="/login">
            <button
              style={{
                margin: "5px",
                padding: "8px 16px",
                borderRadius: "6px",
                background: "#2575fc",
                color: "#fff",
                border: "none"
              }}
            >
              Login
            </button>
          </Link>
          <Link to="/">
            <button
              style={{
                margin: "5px",
                padding: "8px 16px",
                borderRadius: "6px",
                border: "1px solid #ccc"
              }}
            >
              Return Home
            </button>
          </Link>
        </div>
      </div>
    );
  }

  const RatingGroup = ({ name, label }) => (
    <div style={{ marginBottom: "20px" }}>
      <label style={{ fontWeight: "600", marginBottom: "8px", display: "block" }}>{label}</label>
      <div style={{ display: "flex", gap: "20px" }}>
        {[5, 4, 3, 2, 1].map((val) => (
          <label
            key={val}
            style={{ display: "flex", flexDirection: "column", alignItems: "center" }}
          >
            <input
              type="radio"
              name={name}
              value={val}
              checked={String(form[name]) === String(val)}
              onChange={onChange}
            />
            {val}
          </label>
        ))}
      </div>
    </div>
  );

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundImage: `url("https://scontent-maa3-1.xx.fbcdn.net/v/t39.30808-6/385264179_692881652874606_5493931851083003975_n.png?_nc_cat=101&ccb=1-7&_nc_sid=6ee11a&_nc_ohc=cjqE_XDHGFcQ7kNvwF0wPRj&_nc_oc=Admz8Jbt3FQDbNqxSco4wcSuOp-05l0NgjWYmWsgSLj8KSEqzJ-k9ICmsgWGGdDWGjc&_nc_zt=23&_nc_ht=scontent-maa3-1.xx&_nc_gid=VxxfWCxkQ2u-7OCzdSXBIg&oh=00_AfUIBa4CGBU_II0DdREAJti3WX9qhhQHdls_867BHID7rg&oe=68B62E67")`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        position: "relative",
        fontFamily: "'Segoe UI', sans-serif",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "20px"
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          height: "100%",
          width: "100%",
          backgroundColor: "rgba(0, 0, 0, 0.6)",
          zIndex: 0
        }}
      ></div>

      <div
        style={{
          position: "relative",
          zIndex: 1,
          background: "#fff",
          borderRadius: "12px",
          boxShadow: "0 8px 24px rgba(0,0,0,0.15)",
          maxWidth: "800px",
          width: "100%",
          padding: "30px 40px"
        }}
      >
        <div style={{ marginBottom: "20px" }}>
          <h2 style={{ marginBottom: "10px", color: "#333" }}>Customer Feedback Survey</h2>
          <p style={{ color: "#555" }}>
            Get direct input from customers and gauge their satisfaction with your products and
            services.
          </p>
        </div>

        <form onSubmit={submit}>
          {/* Username */}
          <div style={{ marginBottom: "20px" }}>
            <label style={{ fontWeight: "600", marginBottom: "6px", display: "block" }}>
              Username
            </label>
            <input
              type="text"
              name="username"
              value={form.username}
              onChange={onChange}
              required
              style={{
                width: "100%",
                padding: "10px",
                borderRadius: "8px",
                border: "1px solid #ddd"
              }}
            />
          </div>

          {/* Email */}
          <div style={{ marginBottom: "20px" }}>
            <label style={{ fontWeight: "600", marginBottom: "6px", display: "block" }}>
              Email
            </label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={onChange}
              required
              style={{
                width: "100%",
                padding: "10px",
                borderRadius: "8px",
                border: "1px solid #ddd"
              }}
            />
          </div>

          {/* Phone Number */}
          <div style={{ marginBottom: "20px" }}>
            <label style={{ fontWeight: "600", marginBottom: "6px", display: "block" }}>
              Phone Number
            </label>
            <input
              type="tel"
              name="phoneNumber"
              value={form.phoneNumber}
              onChange={onChange}
              style={{
                width: "100%",
                padding: "10px",
                borderRadius: "8px",
                border: "1px solid #ddd"
              }}
            />
          </div>

          {/* Location */}
          <div style={{ marginBottom: "20px" }}>
            <label style={{ fontWeight: "600", marginBottom: "6px", display: "block" }}>
              Location
            </label>
            <input
              type="text"
              name="location"
              value={form.location}
              onChange={onChange}
              style={{
                width: "100%",
                padding: "10px",
                borderRadius: "8px",
                border: "1px solid #ddd"
              }}
            />
          </div>

          {/* Usertype */}
          <div style={{ marginBottom: "20px" }}>
            <label style={{ fontWeight: "600", marginBottom: "6px", display: "block" }}>
              Usertype
            </label>
            <select
              name="usertype"
              value={form.usertype}
              onChange={onChange}
              style={{
                width: "100%",
                padding: "10px",
                borderRadius: "8px",
                border: "1px solid #ddd"
              }}
            >
              <option>Prepaid</option>
              <option>Postpaid</option>
            </select>
          </div>

          <div
            style={{
              marginBottom: "20px",
              padding: "10px",
              background: "#f9f9f9",
              borderRadius: "8px",
              fontSize: "14px",
              color: "#444"
            }}
          >
            <strong>Rating Scale:</strong> 5 = Strongly Agree, 4 = Agree, 3 = Neutral, 2 = Disagree,
            1 = Strongly Disagree
          </div>

          <RatingGroup name="bandwidth" label="Bandwidth Quality" />
          <RatingGroup name="communication" label="Communication Quality" />
          <RatingGroup name="network" label="Network Strength" />
          <RatingGroup name="service_provider_care" label="Service Provider Care" />
          <RatingGroup name="overall_satisfaction" label="Overall Satisfaction" />

          <div style={{ marginBottom: "20px" }}>
            <label style={{ fontWeight: "600", marginBottom: "6px", display: "block" }}>
              Comments
            </label>
            <textarea
              rows="4"
              name="comments"
              value={form.comments}
              onChange={onChange}
              placeholder="Tell us about your experience..."
              required
              style={{
                width: "100%",
                padding: "10px",
                borderRadius: "8px",
                border: "1px solid #ddd"
              }}
            ></textarea>
          </div>

          <div style={{ display: "flex", justifyContent: "space-between", marginTop: "25px" }}>
            <Link to="/user">
              <button
                type="button"
                style={{
                  padding: "10px 18px",
                  borderRadius: "8px",
                  border: "1px solid #ccc",
                  cursor: "pointer"
                }}
              >
                Back
              </button>
            </Link>
            <button
              type="submit"
              style={{
                padding: "10px 18px",
                borderRadius: "8px",
                background: "linear-gradient(90deg,#6a11cb,#2575fc)",
                color: "#fff",
                border: "none",
                cursor: "pointer",
                fontWeight: "600"
              }}
            >
              Submit Feedback
            </button>
            <button
              type="button"
              onClick={logout}
              style={{
                padding: "10px 18px",
                borderRadius: "8px",
                border: "1px solid #ccc",
                background: "#f9f9f9",
                cursor: "pointer"
              }}
            >
              Logout
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

