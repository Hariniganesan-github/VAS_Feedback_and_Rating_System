import React, { useState, useMemo } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./components/Home";
import Login from "./components/Login";
import Signup from "./components/Signup";
import UserHome from "./components/UserHome";
import FeedbackForm from "./components/FeedbackForm";
import UserReview from "./components/UserReview";
import ThankYou from "./components/ThankYou";
import AdminHome from "./components/AdminHome";
import AdminFeedbacks from "./components/AdminFeedbacks";
import AdminReview from "./components/AdminReview";
import About from "./components/About";      // ✅ add About
import Contact from "./components/Contact";  // ✅ add Contact
import "./App.css";

/* localStorage keys */
export const USERS_KEY = "app_users";
export const ADMINS_KEY = "app_admins";
export const FEEDBACKS_KEY = "app_feedbacks";

/* helpers to read/write localStorage */
export function getLocal(key) {
  try { return JSON.parse(localStorage.getItem(key) || "[]"); }
  catch { return []; }
}
export function setLocal(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

/* Auth context */
export const AuthContext = React.createContext(null);

function AppShell() {
  const [auth, setAuth] = useState(null);

  // memoize context value
  const ctx = useMemo(() => ({ auth, setAuth }), [auth]);

  return (
    <AuthContext.Provider value={ctx}>
      <div className="app-shell">
        <div className="panel">
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />       {/* ✅ new route */}
              <Route path="/contact" element={<Contact />} />   {/* ✅ new route */}

              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />

              {/* User routes */}
              <Route path="/user" element={<UserHome />} />
              <Route path="/user/feedback" element={<FeedbackForm />} />
              <Route path="/user/review" element={<UserReview />} />
              <Route path="/thank-you" element={<ThankYou />} />

              {/* Admin routes */}
              <Route path="/admin" element={<AdminHome />} />
              <Route path="/admin/feedbacks" element={<AdminFeedbacks />} />
              <Route path="/admin/review" element={<AdminReview />} />
            </Routes>
          </BrowserRouter>
        </div>
      </div>
    </AuthContext.Provider>
  );
}

export default function App() {
  return <AppShell />;
}
