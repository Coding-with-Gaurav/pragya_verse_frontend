import React, { createContext, useContext, useState, useEffect } from "react";
import {
  register,
  login,
  googleLogin,
  requestOtp,
  verifyOtp,
  updateProfile,
  // ---- NEW IMPORTS ----
  uploadProfileImage,
  requestPasswordReset,
} from "../services/authService";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [language, setLanguage] = useState("English");
  const [pendingOtp, setPendingOtp] = useState(null);
  const [loading, setLoading] = useState(true);
  const [userId, setUserId] = useState(null);
  const navigate = useNavigate();

  // Load user & language from localStorage on mount
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    const storedLanguage = localStorage.getItem("language");

    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
        setLanguage(storedLanguage || "English");
      } catch (error) {
        console.error("Error parsing stored user:", error);
        localStorage.removeItem("user");
      }
    }

    setLoading(false);
  }, []);

  // Persist user & language whenever they change
  useEffect(() => {
    if (user) {
      localStorage.setItem("user", JSON.stringify(user));
      localStorage.setItem("language", language);
    } else {
      localStorage.removeItem("user");
    }
  }, [user, language]);

  // ---- AUTH FUNCTIONS ----
  const registerUser = async (data) => {
    const res = await register(data);
    toast.success("Account created! Please sign in.");
    return res;
  };

  const loginUser = async (data) => {
    const res = await login(data);
    setUser(res.user);
    setLanguage(res.user.language);
    localStorage.setItem("token", res.token);
  };

  const googleSignIn = async (idToken) => {
    const res = await googleLogin(idToken, language);
    setUser(res.user);
    setLanguage(res.user.language);
    localStorage.setItem("token", res.token);
    toast.success("Google login success!");
  };

  const sendOtp = async (email) => {
    try {
      const res = await requestOtp(email, language); // <-- this returns {message, user_id}
      setUserId(res.user_id); // keep if you need it elsewhere
      toast.info("OTP sent to your email!");
      return res; // <-- RETURN THE RESPONSE!
    } catch (err) {
      const msg =
        err.response?.data?.error || err.message || "Failed to send OTP";
      toast.error(msg);
      throw err; // <-- re-throw so caller can handle
    }
  };

  const verifyOtpLogin = async (userId, otp) => {
    if (!userId) {
      toast.error("User ID missing");
      return;
    }

    try {
      const res = await verifyOtp(userId, otp, language);
      setUser(res.user);
      localStorage.setItem("token", res.token);
      toast.success("Login successful!");
      setPendingOtp(null);
      navigate("/home", { replace: true });
    } catch (err) {
      toast.error(err.response?.data?.error || "Invalid or expired OTP");
    }
  };
  const updateUserProfile = async (updates) => {
    const res = await updateProfile(user.user_id, updates, language);
    setUser((prev) => ({ ...prev, ...updates }));
    toast.success("Profile updated!");
  };

  // ---- NEW: Upload Profile Image ----
  const updateProfileImage = async (file) => {
    if (!user?.user_id) throw new Error("User not authenticated");

    const data = await uploadProfileImage(file, user.user_id, language);
    const newImageUrl = data.profileImage;

    setUser((prev) => ({ ...prev, profileImage: newImageUrl }));
    toast.success("Profile picture updated!");
    return data;
  };

  // ---- NEW: Request Password Reset ----
  const requestPasswordReset = async (email) => {
    const res = await requestPasswordReset(email, language);
    toast.success("Reset link sent! Check your email.");
    return res;
  };

  const logoutUser = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        language,
        setLanguage,
        registerUser,
        loginUser,
        googleSignIn,
        sendOtp,
        verifyOtpLogin,
        updateUserProfile,
        // ---- EXPOSE NEW FUNCTIONS ----
        updateProfileImage,
        requestPasswordReset,
        logoutUser,
        pendingOtp,
        setPendingOtp,
        loading,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
