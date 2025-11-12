// src/components/auth/OtpVerifyScreen.jsx
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { toast } from "react-toastify";
import AuthLayout from "../layout/AuthLayout";
import { Mail, RefreshCw, CheckCircle } from "lucide-react";

export default function OtpVerifyScreen() {
  const { pendingOtp, verifyOtpLogin, setPendingOtp, sendOtp, language } =
    useAuth();
  const navigate = useNavigate();

  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);
  const [focusedIndex, setFocusedIndex] = useState(0);

  // Auto-focus first input
  useEffect(() => {
    const firstInput = document.getElementById("otp-0");
    firstInput?.focus();
  }, []);

  if (!pendingOtp?.userId || !pendingOtp?.email) {
    console.log("Redirecting – pendingOtp:", pendingOtp);
    navigate("/signin", { replace: true });
    return null;
  }

  const handleChange = (value, index) => {
    if (!/^\d*$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value.slice(-1); // Only last digit
    setOtp(newOtp);

    // Auto-move to next
    if (value && index < 5) {
      document.getElementById(`otp-${index + 1}`)?.focus();
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      document.getElementById(`otp-${index - 1}`)?.focus();
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const paste = e.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, 6);
    const newOtp = paste
      .split("")
      .concat(Array(6).fill("").slice(paste.length));
    setOtp(newOtp.slice(0, 6));
    const nextFocus = Math.min(paste.length, 5);
    document.getElementById(`otp-${nextFocus}`)?.focus();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const code = otp.join("");
    if (code.length !== 6) {
      toast.error(
        language === "Hindi"
          ? "कृपया 6 अंक का OTP डालें"
          : "Please enter 6-digit OTP"
      );
      return;
    }

    setLoading(true);
    try {
      await verifyOtpLogin(pendingOtp.userId, code);
      toast.success(
        <div className="flex items-center gap-2">
          <CheckCircle className="w-5 h-5 text-green-500" />
          {language === "Hindi" ? "सत्यापित! स्वागत है!" : "Verified! Welcome!"}
        </div>
      );
      setPendingOtp(null);
      navigate("/home", { replace: true });
    } catch (err) {
      toast.error(
        err.message || (language === "Hindi" ? "OTP गलत" : "Invalid OTP")
      );
      setOtp(["", "", "", "", "", ""]); // Clear on error
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    setResending(true);
    try {
      await sendOtp(pendingOtp.email);
      toast.success(
        language === "Hindi"
          ? "नया OTP भेजा गया! कृपया चेक करें।"
          : "New OTP sent! Please check your email."
      );
      setOtp(["", "", "", "", "", ""]);
      document.getElementById("otp-0")?.focus();
    } catch (err) {
      toast.error(
        err.message ||
          (language === "Hindi"
            ? "OTP भेजने में त्रुटि"
            : "Failed to resend OTP")
      );
    } finally {
      setResending(false);
    }
  };

  const t = {
    title: language === "Hindi" ? "OTP सत्यापन" : "Verify Your Email",
    subtitle:
      language === "Hindi"
        ? `हमने 6 अंकों का कोड भेजा है:`
        : `We've sent a 6-digit code to:`,
    resend: language === "Hindi" ? "OTP दोबारा भेजें" : "Resend OTP",
    verifying: language === "Hindi" ? "सत्यापित हो रहा..." : "Verifying...",
    verify: language === "Hindi" ? "सत्यापित करें" : "Verify & Continue",
  };

  return (
    <AuthLayout title={t.title} subtitle={t.subtitle}>
      <div className="space-y-8">
        {/* Email Display */}
        <div className="flex items-center justify-center gap-2 text-sm text-gray-400 dark:text-gray-500">
          <Mail className="w-4 h-4" />
          <span className="font-medium text-green-500 dark:text-green-400">
            {pendingOtp.email}
          </span>
        </div>

        {/* OTP Input Grid */}
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="flex justify-center gap-3">
            {otp.map((digit, idx) => (
              <input
                key={idx}
                id={`otp-${idx}`}
                type="text"
                inputMode="numeric"
                value={digit}
                onChange={(e) => handleChange(e.target.value, idx)}
                onKeyDown={(e) => handleKeyDown(e, idx)}
                onFocus={() => setFocusedIndex(idx)}
                onPaste={idx === 0 ? handlePaste : undefined}
                className={`w-14 h-14 text-2xl font-bold text-center rounded-xl border-2 transition-all
                  ${
                    focusedIndex === idx
                      ? "border-green-500 ring-4 ring-green-500/20 shadow-lg"
                      : digit
                      ? "border-green-500 bg-green-500/5 dark:bg-green-500/10"
                      : "border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800"
                  }
                  focus:outline-none focus:ring-4 focus:ring-green-500/20
                  text-gray-900 dark:text-white placeholder-gray-400
                `}
                maxLength={1}
                autoComplete="off"
                required
              />
            ))}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading || otp.join("").length !== 6}
            className="w-full py-4 px-6 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-semibold text-lg rounded-xl
                       hover:from-green-600 hover:to-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed
                       transition-all duration-200 shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <RefreshCw className="w-5 h-5 animate-spin" />
                {t.verifying}
              </>
            ) : (
              t.verify
            )}
          </button>
        </form>

        {/* Resend Option */}
        <div className="text-center">
          <button
            onClick={handleResend}
            disabled={resending}
            className="text-sm text-gray-500 dark:text-gray-400 hover:text-green-500 dark:hover:text-green-400 
                       font-medium transition-colors flex items-center gap-1 mx-auto"
          >
            <RefreshCw
              className={`w-4 h-4 ${resending ? "animate-spin" : ""}`}
            />
            {resending
              ? language === "Hindi"
                ? "भेज रहा है..."
                : "Sending..."
              : t.resend}
          </button>
        </div>

        {/* Help Text */}
        <p className="text-center text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
          {language === "Hindi"
            ? "स्पैम/जंक फ़ोल्डर भी चेक करें। कोड 10 मिनट तक वैध है।"
            : "Check spam/junk folder too. Code is valid for 10 minutes."}
        </p>
      </div>
    </AuthLayout>
  );
}
