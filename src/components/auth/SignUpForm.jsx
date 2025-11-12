// src/components/auth/SignUpForm.jsx
import { useState, useMemo, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Mail,
  Lock,
  User,
  Calendar,
  ChevronDown,
  Check,
  X,
} from "lucide-react";
import DatePicker from "react-datepicker";
import { useAuth } from "../../context/AuthContext";
import { toast } from "react-toastify";
import AuthLayout from "../layout/AuthLayout";
import { PasswordToggle } from "./PasswordToggle";

import "react-datepicker/dist/react-datepicker.css";

export default function SignUpForm() {
  const { registerUser, sendOtp, setPendingOtp, language } = useAuth();
  const navigate = useNavigate();

  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [focusedField, setFocusedField] = useState("");
  const [showGenderDropdown, setShowGenderDropdown] = useState(false);
  const [otpSent, setOtpSent] = useState(false);

  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    confirm_password: "",
    dob: null,
    gender: "",
  });

  const age = useMemo(() => {
    if (!form.dob) return null;
    const birthDate = new Date(form.dob);
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const m = today.getMonth() - birthDate.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) age--;
    return age >= 15 && age <= 60 ? age : null;
  }, [form.dob]);

  const isPasswordStrong = form.password.length >= 8;
  const passwordsMatch =
    form.password && form.password === form.confirm_password;
  const isFormValid =
    form.username &&
    form.email &&
    form.password &&
    form.dob &&
    form.gender &&
    isPasswordStrong &&
    passwordsMatch &&
    age !== null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleDateChange = (date) => {
    setForm((prev) => ({ ...prev, dob: date }));
  };


// src/components/auth/SignUpForm.jsx
const handleSubmit = async (e) => {
  e.preventDefault();
  if (!isFormValid) return;

  setLoading(true);
  try {
    await registerUser({
      username: form.username,
      email: form.email.trim().toLowerCase(),
      password: form.password,
      age,
      gender: form.gender,
    });

    // ---- OTP flow ----
    const otpRes = await sendOtp(form.email.trim().toLowerCase()); // <-- now returns {user_id,…}
    setPendingOtp({
      userId: otpRes.user_id,          // <-- note the underscore!
      email: form.email.trim().toLowerCase(),
    });

    // navigate **after** state is set (setTimeout is a hack, better use a flag)
    setOtpSent(true);
  } catch (err) {
    // errors from register or sendOtp land here
    toast.error(err.message || "Registration failed");
  } finally {
    setLoading(false);
  }
};
useEffect(() => {
  if (otpSent) {
    navigate("/otp", { replace: true });
  }
}, [otpSent, navigate]);

  const t = {
    title: language === "Hindi" ? "नया खाता बनाएं" : "Create Your Account",
    subtitle:
      language === "Hindi"
        ? "प्रज्ञा गीत परिवार में आपका स्वागत है"
        : "Welcome to Pragya Geet Family",
    username: language === "Hindi" ? "उपयोगकर्ता नाम" : "Username",
    email: language === "Hindi" ? "ईमेल" : "Email",
    password: language === "Hindi" ? "पासवर्ड" : "Password",
    confirm_password:
      language === "Hindi" ? "पासवर्ड पुष्टि करें" : "Confirm Password",
    dob: language === "Hindi" ? "जन्म तिथि" : "Date of Birth",
    age_hint: language === "Hindi" ? "आयु: {age} वर्ष" : "Age: {age} years",
    gender: language === "Hindi" ? "लिंग" : "Gender",
    gender_male: language === "Hindi" ? "पुरुष" : "Male",
    gender_female: language === "Hindi" ? "महिला" : "Female",
    gender_other: language === "Hindi" ? "अन्य" : "Other",
    select_gender: language === "Hindi" ? "लिंग चुनें" : "Select Gender",
    create_account: language === "Hindi" ? "खाता बनाएं" : "Create Account",
    creating:
      language === "Hindi" ? "खाता बना रहे हैं..." : "Creating Account...",
    already_have_account:
      language === "Hindi" ? "पहले से खाता है?" : "Already have an account?",
    login: language === "Hindi" ? "लॉगिन करें" : "Log in",
    password_hint:
      language === "Hindi" ? "कम से कम 8 अक्षर" : "At least 8 characters",
  };

  const genderOptions = [
    { value: "M", label: t.gender_male },
    { value: "F", label: t.gender_female },
    { value: "O", label: t.gender_other },
  ];

  return (
    <AuthLayout
      title={t.title}
      subtitle={t.subtitle}
      className="max-w-2xl w-full"
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Username */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            {t.username}
          </label>
          <div className="relative">
            <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              name="username"
              value={form.username}
              onChange={handleChange}
              onFocus={() => setFocusedField("username")}
              onBlur={() => setFocusedField("")}
              placeholder="johndoe"
              required
              autoComplete="username"
              className={`
                w-full pl-10 pr-4 py-3 bg-white dark:bg-gray-800 border rounded-xl text-gray-900 dark:text-white placeholder-gray-400
                focus:outline-none focus:ring-4 focus:ring-green-500/20 focus:border-green-500 transition-all duration-200
                ${
                  focusedField === "username"
                    ? "ring-4 ring-green-500/20 border-green-500"
                    : "border-gray-300 dark:border-gray-600"
                }
              `}
            />
          </div>
        </div>

        {/* Email */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            {t.email}
          </label>
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              onFocus={() => setFocusedField("email")}
              onBlur={() => setFocusedField("")}
              placeholder="you@example.com"
              required
              autoComplete="email"
              className={`
                w-full pl-10 pr-4 py-3 bg-white dark:bg-gray-800 border rounded-xl text-gray-900 dark:text-white placeholder-gray-400
                focus:outline-none focus:ring-4 focus:ring-green-500/20 focus:border-green-500 transition-all duration-200
                ${
                  focusedField === "email"
                    ? "ring-4 ring-green-500/20 border-green-500"
                    : "border-gray-300 dark:border-gray-600"
                }
              `}
            />
          </div>
        </div>

        {/* Password + Confirm Password */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Password */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              {t.password}
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type={showPass ? "text" : "password"}
                name="password"
                value={form.password}
                onChange={handleChange}
                onFocus={() => setFocusedField("password")}
                onBlur={() => setFocusedField("")}
                placeholder="••••••••"
                required
                autoComplete="new-password"
                className={`
                  w-full pl-10 pr-12 py-3 bg-white dark:bg-gray-800 border rounded-xl text-gray-900 dark:text-white placeholder-gray-400
                  focus:outline-none focus:ring-4 focus:ring-green-500/20 focus:border-green-500 transition-all duration-200
                  ${
                    focusedField === "password"
                      ? "ring-4 ring-green-500/20 border-green-500"
                      : "border-gray-300 dark:border-gray-600"
                  }
                `}
              />
              <PasswordToggle onToggle={setShowPass} />
            </div>
            <div className="mt-1 flex items-center gap-1 text-xs">
              {isPasswordStrong ? (
                <Check className="w-4 h-4 text-green-500" />
              ) : (
                <X className="w-4 h-4 text-gray-400" />
              )}
              <span
                className={
                  isPasswordStrong ? "text-green-500" : "text-gray-400"
                }
              >
                {t.password_hint}
              </span>
            </div>
          </div>

          {/* Confirm Password */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              {t.confirm_password}
            </label>
            <input
              type="password"
              name="confirm_password"
              value={form.confirm_password}
              onChange={handleChange}
              onFocus={() => setFocusedField("confirm_password")}
              onBlur={() => setFocusedField("")}
              placeholder="••••••••"
              required
              autoComplete="new-password"
              className={`
                w-full px-4 py-3 bg-white dark:bg-gray-800 border rounded-xl text-gray-900 dark:text-white placeholder-gray-400
                focus:outline-none focus:ring-4 focus:ring-green-500/20 focus:border-green-500 transition-all duration-200
                ${
                  focusedField === "confirm_password"
                    ? "ring-4 ring-green-500/20 border-green-500"
                    : "border-gray-300 dark:border-gray-600"
                }
              `}
            />
            {form.confirm_password && (
              <div className="mt-1 flex items-center gap-1 text-xs">
                {passwordsMatch ? (
                  <Check className="w-4 h-4 text-green-500" />
                ) : (
                  <X className="w-4 h-4 text-red-500" />
                )}
                <span
                  className={passwordsMatch ? "text-green-500" : "text-red-500"}
                >
                  {passwordsMatch
                    ? language === "Hindi"
                      ? "पासवर्ड मेल खाते हैं"
                      : "Passwords match"
                    : language === "Hindi"
                    ? "पासवर्ड मेल नहीं खाते"
                    : "Passwords do not match"}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* DOB + Gender */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Date of Birth */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              {t.dob}
            </label>
            <div className="relative">
              <DatePicker
                selected={form.dob}
                onChange={handleDateChange}
                maxDate={new Date()}
                showYearDropdown
                scrollableYearDropdown
                yearDropdownItemNumber={50}
                placeholderText="Select date"
                className={`
                  w-full pl-10 pr-4 py-3 bg-white dark:bg-gray-800 border rounded-xl text-gray-900 dark:text-white placeholder-gray-400
                  focus:outline-none focus:ring-4 focus:ring-green-500/20 focus:border-green-500 transition-all duration-200 cursor-pointer
                  ${
                    focusedField === "dob"
                      ? "ring-4 ring-green-500/20 border-green-500"
                      : "border-gray-300 dark:border-gray-600"
                  }
                `}
                wrapperClassName="w-full"
                onFocus={() => setFocusedField("dob")}
                onBlur={() => setFocusedField("")}
                required
              />
              <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
            </div>
            {age !== null && (
              <p className="mt-1 text-xs text-green-500 font-medium flex items-center gap-1">
                <Check className="w-4 h-4" />
                {t.age_hint.replace("{age}", age)}
              </p>
            )}
            {form.dob && age === null && (
              <p className="mt-1 text-xs text-red-500 flex items-center gap-1">
                <X className="w-4 h-4" />
                {language === "Hindi"
                  ? "आयु 15 से 60 वर्ष के बीच होनी चाहिए"
                  : "Age must be between 15 and 60"}
              </p>
            )}
          </div>

          {/* Gender Dropdown */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              {t.gender}
            </label>
            <div className="relative">
              <button
                type="button"
                onClick={() => setShowGenderDropdown(!showGenderDropdown)}
                className={`
                  w-full px-4 py-3 bg-white dark:bg-gray-800 border rounded-xl text-left text-gray-900 dark:text-white flex items-center justify-between
                  focus:outline-none focus:ring-4 focus:ring-green-500/20 focus:border-green-500 transition-all duration-200
                  ${
                    focusedField === "gender"
                      ? "ring-4 ring-green-500/20 border-green-500"
                      : "border-gray-300 dark:border-gray-600"
                  }
                `}
                onFocus={() => setFocusedField("gender")}
                onBlur={() => setTimeout(() => setFocusedField(""), 200)}
              >
                <span>
                  {form.gender
                    ? genderOptions.find((o) => o.value === form.gender)?.label
                    : t.select_gender}
                </span>
                <ChevronDown
                  className={`w-5 h-5 text-gray-400 transition-transform ${
                    showGenderDropdown ? "rotate-180" : ""
                  }`}
                />
              </button>

              {showGenderDropdown && (
                <div className="absolute top-full left-0 right-0 mt-1 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-xl shadow-xl z-10 overflow-hidden">
                  {genderOptions.map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => {
                        setForm((prev) => ({ ...prev, gender: opt.value }));
                        setShowGenderDropdown(false);
                      }}
                      className="w-full px-4 py-3 text-left text-gray-900 dark:text-white hover:bg-green-50 dark:hover:bg-green-900/20 transition-colors"
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading || !isFormValid}
          className="w-full py-4 px-6 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-bold text-lg rounded-xl
                     hover:from-green-600 hover:to-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed
                     transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
        >
          {loading ? (
            <>
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              {t.creating}
            </>
          ) : (
            t.create_account
          )}
        </button>
      </form>

      {/* Login Link */}
      <p className="mt-8 text-center text-sm text-gray-600 dark:text-gray-300">
        {t.already_have_account}{" "}
        <Link
          to="/signin"
          className="font-bold text-green-600 dark:text-green-400 hover:underline transition-all"
        >
          {t.login}
        </Link>
      </p>
    </AuthLayout>
  );
}
