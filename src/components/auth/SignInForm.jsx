import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, Check, X, Smartphone } from 'lucide-react'; // ← Fixed: Added Smartphone
import { useAuth } from '../../context/AuthContext';
import { toast } from 'react-toastify';
import AuthLayout from '../layout/AuthLayout';
import { PasswordToggle } from './PasswordToggle';
import { GoogleButton } from './GoogleButton';

export default function SignInForm() {
  const { loginUser, googleSignIn, sendOtp, setPendingOtp, language } = useAuth();
  const navigate = useNavigate();

  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [focusedField, setFocusedField] = useState('');
  const [form, setForm] = useState({ email: '', password: '' });

  const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email);
  const isPasswordFilled = form.password.length > 0;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isEmailValid || !isPasswordFilled) return;

    setLoading(true);
    try {
      await loginUser({ email: form.email.trim().toLowerCase(), password: form.password, language });
      // toast.success(
      //   <div className="flex items-center gap-2">
      //     <Check className="w-5 h-5 text-green-500" />
      //     {language === 'Hindi' ? 'लॉगिन सफल!' : 'Login successful!'}
      //   </div>
      // );
      navigate('/home', { replace: true });
    } catch (err) {
      toast.error(err.message || (language === 'Hindi' ? 'लॉगिन विफल' : 'Login failed'));
    } finally {
      setLoading(false);
    }
  };

  const requestOtp = async () => {
    if (!isEmailValid) {
      toast.error(language === 'Hindi' ? 'कृपया वैध ईमेल डालें' : 'Please enter a valid email');
      return;
    }

    try {
      const res = await sendOtp(form.email.trim().toLowerCase());
      setPendingOtp({ userId: res.user_id, email: form.email.trim().toLowerCase() });
      navigate('/otp', { replace: true });
    } catch (err) {
      toast.error(err.message || (language === 'Hindi' ? 'OTP भेजने में त्रुटि' : 'Failed to send OTP'));
    }
  };

  const t = {
    title: language === 'Hindi' ? 'लॉगिन करें' : 'Welcome Back',
    subtitle: language === 'Hindi' ? 'अपने खाते में प्रवेश करें' : 'Sign in to continue',
    email: language === 'Hindi' ? 'ईमेल' : 'Email',
    password: language === 'Hindi' ? 'पासवर्ड' : 'Password',
    signin: language === 'Hindi' ? 'लॉगिन' : 'Sign In',
    signing: language === 'Hindi' ? 'लॉगिन हो रहा है...' : 'Signing In...',
    no_account: language === 'Hindi' ? 'खाता नहीं है?' : "Don't have an account?",
    signup: language === 'Hindi' ? 'साइन अप' : 'Sign Up',
    otp_login: language === 'Hindi' ? 'OTP से लॉगिन' : 'Login with OTP',
  };

  return (
    <AuthLayout title={t.title} subtitle={t.subtitle} className="max-w-2xl w-full">
      <div className="space-y-8">
        {/* Google Sign-In */}
        <GoogleButton
          onSuccess={(cred) =>
            googleSignIn(cred)
              .then(() => navigate('/home', { replace: true }))
              .catch((err) => toast.error(err.message))
          }
        />

        <div className="flex items-center">
          <div className="flex-1 h-px bg-gray-300 dark:bg-gray-600"></div>
          <span className="px-4 text-sm font-medium text-gray-500 dark:text-gray-400">OR</span>
          <div className="flex-1 h-px bg-gray-300 dark:bg-gray-600"></div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Two-column: Email + Password */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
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
                  onFocus={() => setFocusedField('email')}
                  onBlur={() => setFocusedField('')}
                  placeholder="you@example.com"
                  required
                  autoComplete="email"
                  className={`w-full pl-10 pr-4 py-3 bg-white dark:bg-gray-800 border rounded-xl text-gray-900 dark:text-white placeholder-gray-400
                    focus:outline-none focus:ring-4 focus:ring-green-500/20 focus:border-green-500 transition-all duration-200
                    ${focusedField === 'email' ? 'ring-4 ring-green-500/20 border-green-500' : 'border-gray-300 dark:border-gray-600'}
                  `}
                />
              </div>
              {form.email && !isEmailValid && (
                <p className="mt-1 text-xs text-red-500 flex items-center gap-1">
                  <X className="w-4 h-4" />
                  {language === 'Hindi' ? 'अमान्य ईमेल' : 'Invalid email'}
                </p>
              )}
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                {t.password}
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type={showPass ? 'text' : 'password'}
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  onFocus={() => setFocusedField('password')}
                  onBlur={() => setFocusedField('')}
                  placeholder="••••••••"
                  required
                  autoComplete="current-password"
                  className={`w-full pl-10 pr-12 py-3 bg-white dark:bg-gray-800 border rounded-xl text-gray-900 dark:text-white placeholder-gray-400
                    focus:outline-none focus:ring-4 focus:ring-green-500/20 focus:border-green-500 transition-all duration-200
                    ${focusedField === 'password' ? 'ring-4 ring-green-500/20 border-green-500' : 'border-gray-300 dark:border-gray-600'}
                  `}
                />
                <PasswordToggle onToggle={setShowPass} />
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading || !isEmailValid || !isPasswordFilled}
            className="w-full py-4 px-6 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-bold text-lg rounded-xl
                       hover:from-green-600 hover:to-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed
                       transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                {t.signing}
              </>
            ) : (
              t.signin
            )}
          </button>
        </form>

        {/* OTP Login */}
        {/* <button
          type="button"
          onClick={requestOtp}
          disabled={loading || !isEmailValid}
          className="w-full py-3 px-6 border-2 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 font-medium rounded-xl
                     hover:border-green-500 hover:text-green-600 dark:hover:text-green-400 transition-all duration-200
                     flex items-center justify-center gap-2 disabled:opacity-50"
        >
          <Smartphone className="w-5 h-5" />
          {t.otp_login}
        </button> */}

        {/* Sign Up Link */}
        <p className="text-center text-sm text-gray-600 dark:text-gray-300">
          {t.no_account}{' '}
          <Link
            to="/signup"
            className="font-bold text-green-600 dark:text-green-400 hover:underline transition-all"
          >
            {t.signup}
          </Link>
        </p>
      </div>
    </AuthLayout>
  );
}