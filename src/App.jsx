// // src/App.jsx
// import { Routes, Route, useNavigate, useLocation } from 'react-router-dom';
// import { useEffect } from 'react';
// import SignUpForm from './components/auth/SignUpForm';
// import SignInForm from './components/auth/SignInForm';
// import Home from './pages/Home';
// import Profile from './pages/Profile';
// import Playlist from './pages/Playlist';
// import Analytics from './pages/Analytics';
// import { useAuth } from './context/AuthContext';
// import OtpVerifyScreen from './components/auth/otpVerifyScreen';

// export default function App() {
//   const { user, loading } = useAuth();
//   const navigate = useNavigate();
//   const location = useLocation();

//   // Redirect authenticated users away from auth pages
//   useEffect(() => {
//     if (!loading && user && ['/', '/signin', '/signup'].includes(location.pathname)) {
//       const publicPaths = ['/', '/signin', '/signup'];
//       if (publicPaths.includes(location.pathname)) {
//         navigate('/home', { replace: true });
//       }
//     }
//   }, [user, loading, location.pathname, navigate]);

//   // Loading state
//   if (loading) {
//     return (
//       <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 flex items-center justify-center">
//         <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-green-500"></div>
//       </div>
//     );
//   }

//   return (
//     <Routes>
//       {/* Root shows Sign In by default */}
//       <Route path="/" element={<SignInForm />} />

//       {/* Optional: separate pages for direct links */}
//       <Route path="/signin" element={<SignInForm />} />
//       <Route path="/signup" element={<SignUpForm />} />

//       {/* Protected Routes */}
//       <Route path="/home" element={<Home />} />
//       <Route path="/profile" element={<Profile />} />
//       <Route path="/playlist" element={<Playlist />} />
//       <Route path="/analytics" element={<Analytics />} />
//       <Route
//   path="/otp"
//   element={
//     <OtpVerifyScreen
//       userId={useAuth().pendingOtp?.userId}
//       email={useAuth().pendingOtp?.email}
//       onSuccess={() => {
//         // clear the pending state
//         useAuth().setPendingOtp(null);
//       }}
//     />
//     }
// />
//     </Routes>
//   );
// }



// src/App.jsx (Updated - Add Layout to protected routes)
import { Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import SignUpForm from './components/auth/SignUpForm';
import SignInForm from './components/auth/SignInForm';
import Home from './pages/Home';
import Profile from './pages/Profile';
import Playlist from './pages/Playlist';
import Analytics from './pages/Analytics';
import { useAuth } from './context/AuthContext';
import Layout from './components/layout/Layout'; 
import OtpVerifyScreen from './components/auth/otpVerifyScreen'; 
import Categories from './pages/Categories';


export default function App() {
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // Redirect authenticated users away from auth pages
  useEffect(() => {
    if (!loading && user) {
      const publicPaths = ['/', '/signin', '/signup'];
      if (publicPaths.includes(location.pathname)) {
        navigate('/home', { replace: true });
      }
    }
  }, [user, loading, location.pathname, navigate]);

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-green-500"></div>
      </div>
    );
  }

  return (
    <Routes>
      {/* Root shows Sign In by default */}
      <Route path="/" element={<SignInForm />} />

      {/* Optional: separate pages for direct links */}
      <Route path="/signin" element={<SignInForm />} />
      <Route path="/signup" element={<SignUpForm />} />

      {/* OTP Verification */}
      <Route path="/otp" element={<OtpVerifyScreen />} />

      {/* Protected Routes with Layout */}
      <Route element={<Layout />}>
        <Route path="/home" element={<Home />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/playlist" element={<Playlist />} />
        <Route path="/analytics" element={<Analytics />} />
        <Route path="/categories" element={<Categories />} />
      </Route>
    </Routes>
  );
}