// // src/pages/Profile.jsx
// import { useState, useRef } from 'react';
// import { useAuth } from '../context/AuthContext';
// import { useNavigate } from 'react-router-dom';
// import {
//   Camera,
//   Mail,
//   User,
//   Globe,
//   Tag,
//   Lock,
//   LogOut,
// } from 'lucide-react';
// import { toast } from 'react-toastify';

// const Profile = () => {
//   const { user, updateUserProfile, updateProfileImage, requestPasswordReset, logoutUser } = useAuth();
//   const navigate = useNavigate();
//   const fileInputRef = useRef(null);

//   const [formData, setFormData] = useState({
//     username: user?.username || '',
//     language: user?.language || 'English',
//     preferences: (user?.preferences || []).join(', '),
//   });

//   const [profileImage, setProfileImage] = useState(user?.profileImage || null);
//   const [isUploading, setIsUploading] = useState(false);
//   const [showResetModal, setShowResetModal] = useState(false);
//   const [resetEmail, setResetEmail] = useState(user?.email || '');

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       await updateUserProfile({
//         username: formData.username,
//         language: formData.language,
//         preferences: formData.preferences
//           .split(',')
//           .map(p => p.trim())
//           .filter(Boolean),
//       });
//       toast.success('Profile updated successfully!');
//     } catch (err) {
//       toast.error('Failed to update profile');
//     }
//   };

//   const handleImageChange = async (e) => {
//     const file = e.target.files[0];
//     if (!file) return;

//     if (!file.type.startsWith('image/')) {
//       toast.error('Please upload a valid image');
//       return;
//     }

//     setIsUploading(true);
//     const reader = new FileReader();
//     reader.onloadend = () => {
//       setProfileImage(reader.result);
//     };
//     reader.readAsDataURL(file);

//     try {
//       await updateProfileImage(file);
//       toast.success('Profile image updated!');
//     } catch (err) {
//       toast.error('Failed to upload image');
//       setProfileImage(user?.profileImage || null);
//     } finally {
//       setIsUploading(false);
//     }
//   };

//   const handleResetPassword = async () => {
//     if (!resetEmail) {
//       toast.error('Email is required');
//       return;
//     }
//     try {
//       await requestPasswordReset(resetEmail);
//       toast.success('Password reset link sent to your email!');
//       setShowResetModal(false);
//     } catch (err) {
//       toast.error('Failed to send reset link');
//     }
//   };

//   const handleLogout = () => {
//     if (window.confirm('Are you sure you want to logout?')) {
//       logoutUser();
//       // toast.success('Logged out successfully');
//       navigate('/signin', { replace: true });
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gray-50">
//       <div className="max-w-4xl mx-auto p-6">
//         <h1 className="text-3xl font-bold text-gray-900 mb-8">My Profile</h1>

//         <div className="grid md:grid-cols-3 gap-6">
//           {/* Left: Avatar & Info */}
//           <div className="md:col-span-1">
//             <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 text-center">
//               <div className="relative inline-block">
//                 <div className="w-32 h-32 mx-auto mb-4 rounded-full overflow-hidden bg-gray-100 border-4 border-gray-300">
//                   {profileImage ? (
//                     <img
//                       src={profileImage}
//                       alt="Profile"
//                       className="w-full h-full object-cover"
//                     />
//                   ) : (
//                     <div className="flex items-center justify-center h-full">
//                       <User className="w-16 h-16 text-gray-400" />
//                     </div>
//                   )}
//                 </div>

//                 <button
//                   onClick={() => fileInputRef.current?.click()}
//                   disabled={isUploading}
//                   className="absolute bottom-0 right-0 bg-green-600 text-white p-3 rounded-full shadow-lg hover:bg-green-700 transition transform hover:scale-110 disabled:opacity-50"
//                   title="Change profile picture"
//                 >
//                   <Camera size={18} />
//                 </button>

//                 <input
//                   ref={fileInputRef}
//                   type="file"
//                   accept="image/*"
//                   onChange={handleImageChange}
//                   className="hidden"
//                 />
//               </div>

//               <h2 className="text-2xl font-bold text-gray-900 mt-4">
//                 {user?.username || 'User'}
//               </h2>
//               <p className="text-sm text-gray-600 flex items-center justify-center gap-1 mt-2">
//                 <Mail size={16} /> {user?.email}
//               </p>
//             </div>
//           </div>

//           {/* Right: Forms */}
//           <div className="md:col-span-2 space-y-6">
//             {/* Edit Profile Form */}
//             <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
//               <h3 className="text-xl font-semibold text-gray-900 mb-6 flex items-center gap-2">
//                 <User size={20} /> Edit Profile
//               </h3>

//               <form onSubmit={handleSubmit} className="space-y-5">
//                 <div>
//                   <label className="block text-sm font-medium text-gray-700 mb-1">
//                     Username
//                   </label>
//                   <input
//                     name="username"
//                     type="text"
//                     value={formData.username}
//                     onChange={handleChange}
//                     className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition"
//                     placeholder="Enter your username"
//                   />
//                 </div>

//                 <div>
//                   <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-1">
//                     <Globe size={16} /> Language
//                   </label>
//                   <select
//                     name="language"
//                     value={formData.language}
//                     onChange={handleChange}
//                     className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition"
//                   >
//                     <option value="English">English</option>
//                     <option value="Hindi">हिंदी</option>
//                   </select>
//                 </div>

//                 <div>
//                   <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-1">
//                     <Tag size={16} /> Preferences
//                   </label>
//                   <input
//                     name="preferences"
//                     type="text"
//                     value={formData.preferences}
//                     onChange={handleChange}
//                     placeholder="e.g. Bhajan, Kirtan, Folk, Classical"
//                     className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition"
//                   />
//                   <p className="text-xs text-gray-500 mt-1">
//                     Separate with commas
//                   </p>
//                 </div>

//                 <div className="flex gap-3 pt-4">
//                   <button
//                     type="submit"
//                     className="flex-1 bg-green-600 text-white py-3 rounded-lg font-medium hover:bg-green-700 transition shadow-sm"
//                   >
//                     Save Changes
//                   </button>
//                   <button
//                     type="button"
//                     onClick={() => setShowResetModal(true)}
//                     className="flex-1 bg-gray-100 text-gray-700 py-3 rounded-lg font-medium hover:bg-gray-200 transition flex items-center justify-center gap-2"
//                   >
//                     <Lock size={18} /> Reset Password
//                   </button>
//                 </div>
//               </form>
//             </div>

//             {/* Danger Zone: Logout */}
//             <div className="bg-red-50 border border-red-200 rounded-xl p-6">
//               <h3 className="text-lg font-semibold text-red-800 mb-3 flex items-center gap-2">
//                 <LogOut size={20} /> Danger Zone
//               </h3>
//               <p className="text-sm text-red-700 mb-4">
//                 Once you log out, you'll need to sign in again to access your account.
//               </p>
//               <button
//                 onClick={handleLogout}
//                 className="w-full bg-red-600 text-white py-3 rounded-lg font-medium hover:bg-red-700 transition shadow-sm flex items-center justify-center gap-2"
//               >
//                 <LogOut size={18} />
//                 Logout from Account
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Reset Password Modal */}
//       {showResetModal && (
//         <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
//           <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 animate-in fade-in zoom-in">
//             <h3 className="text-2xl font-bold text-gray-900 mb-4">Reset Password</h3>
//             <p className="text-sm text-gray-600 mb-6">
//               We'll send a password reset link to your email.
//             </p>

//             <input
//               type="email"
//               value={resetEmail}
//               onChange={(e) => setResetEmail(e.target.value)}
//               className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none mb-6 text-gray-900"
//               placeholder="your@email.com"
//             />

//             <div className="flex gap-3">
//               <button
//                 onClick={handleResetPassword}
//                 className="flex-1 bg-green-600 text-white py-3 rounded-lg font-medium hover:bg-green-700 transition"
//               >
//                 Send Reset Link
//               </button>
//               <button
//                 onClick={() => setShowResetModal(false)}
//                 className="flex-1 bg-gray-200 text-gray-800 py-3 rounded-lg font-medium hover:bg-gray-300 transition"
//               >
//                 Cancel
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default Profile;


// src/pages/Profile.jsx
import { useState, useRef } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import {
  Camera, Mail, User, Globe, Tag, Lock, LogOut, Calendar, Users,
} from 'lucide-react';
import { toast } from 'react-toastify';

const GENDERS = [
  { value: 'M', label: 'Male' },
  { value: 'F', label: 'Female' },
  { value: 'O', label: 'Other' },
];

const Profile = () => {
  const {
    user,
    updateUserProfile,
    updateProfileImage,
    requestPasswordReset,
    logoutUser,
  } = useAuth();
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  const [formData, setFormData] = useState({
    username: user?.username || '',
    language: user?.language || 'English',
    preferences: (user?.preferences || []).join(', '),
    age: user?.age ?? '',
    gender: user?.gender ?? '',
  });

  const [profileImage, setProfileImage] = useState(user?.profileImage || null);
  const [isUploading, setIsUploading] = useState(false);
  const [showResetModal, setShowResetModal] = useState(false);
  const [resetEmail, setResetEmail] = useState(user?.email || '');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await updateUserProfile({
        username: formData.username,
        language: formData.language,
        preferences: formData.preferences
          .split(',')
          .map((p) => p.trim())
          .filter(Boolean),
        age: Number(formData.age) || undefined,
        gender: formData.gender || undefined,
      });
      // toast.success('Profile updated successfully!');
    } catch (err) {
      toast.error('Failed to update profile');
    }
  };

  const handleImageChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      toast.error('Please upload a valid image');
      return;
    }

    setIsUploading(true);
    const preview = URL.createObjectURL(file);
    setProfileImage(preview);

    try {
      const data = await updateProfileImage(file);
      setProfileImage(data.profileImage); // final URL from server
      toast.success('Profile picture updated!');
    } catch (err) {
      toast.error('Failed to upload image');
      setProfileImage(user?.profileImage || null);
    } finally {
      setIsUploading(false);
    }
  };

  const handleResetPassword = async () => {
    if (!resetEmail) {
      toast.error('Email is required');
      return;
    }
    try {
      await requestPasswordReset(resetEmail);
      toast.success('Password reset link sent to your email!');
      setShowResetModal(false);
    } catch (err) {
      toast.error('Failed to send reset link');
    }
  };

  const handleLogout = () => {
    if (window.confirm('Are you sure you want to logout?')) {
      logoutUser();
      navigate('/signin', { replace: true });
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto p-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">My Profile</h1>

        <div className="grid md:grid-cols-3 gap-6">
          {/* LEFT – Avatar & Info */}
          <div className="md:col-span-1">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 text-center">
              <div className="relative inline-block">
                <div className="w-32 h-32 mx-auto mb-4 rounded-full overflow-hidden bg-gray-100 border-4 border-gray-300">
                  {profileImage ? (
                    <img src={profileImage} alt="Profile" className="w-full h-full object-cover" />
                  ) : (
                    <div className="flex items-center justify-center h-full">
                      <User className="w-16 h-16 text-gray-400" />
                    </div>
                  )}
                </div>

                <button
                  onClick={() => fileInputRef.current?.click()}
                  disabled={isUploading}
                  className="absolute bottom-0 right-0 bg-green-600 text-white p-3 rounded-full shadow-lg hover:bg-green-700 transition transform hover:scale-110 disabled:opacity-50"
                  title="Change profile picture"
                >
                  <Camera size={18} />
                </button>

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="hidden"
                />
              </div>

              <h2 className="text-2xl font-bold text-gray-900 mt-4">{user?.username || 'User'}</h2>
              <p className="text-sm text-gray-600 flex items-center justify-center gap-1 mt-2">
                <Mail size={16} /> {user?.email}
              </p>

              {/* READ-ONLY AGE & GENDER */}
              <div className="mt-4 space-y-2 text-sm text-gray-600">
                <p className="flex items-center justify-center gap-1">
                  <Calendar size={16} /> Age: <strong>{user?.age ?? '-'}</strong>
                </p>
                <p className="flex items-center justify-center gap-1">
                  <Users size={16} /> Gender: <strong>{user?.gender ?? '-'}</strong>
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT – Forms */}
          <div className="md:col-span-2 space-y-6">
            {/* Edit Profile Form */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-6 flex items-center gap-2">
                <User size={20} /> Edit Profile
              </h3>

              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Username */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Username</label>
                  <input name="username" type="text" value={formData.username} onChange={handleChange}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition"
                    placeholder="Enter your username" />
                </div>

                {/* Language */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-1">
                    <Globe size={16} /> Language
                  </label>
                  <select name="language" value={formData.language} onChange={handleChange}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition">
                    <option value="English">English</option>
                    <option value="Hindi">हिंदी</option>
                  </select>
                </div>

                {/* Age */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-1">
                    <Calendar size={16} /> Age
                  </label>
                  <input name="age" type="number" min="1" max="120" value={formData.age} onChange={handleChange}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition"
                    placeholder="Your age" />
                </div>

                {/* Gender */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-1">
                    <Users size={16} /> Gender
                  </label>
                  <select name="gender" value={formData.gender} onChange={handleChange}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition">
                    <option value="">Select gender</option>
                    {GENDERS.map(g => (
                      <option key={g.value} value={g.value}>{g.label}</option>
                    ))}
                  </select>
                </div>

                {/* Preferences */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-1">
                    <Tag size={16} /> Preferences
                  </label>
                  <input name="preferences" type="text" value={formData.preferences} onChange={handleChange}
                    placeholder="e.g. Bhajan, Kirtan, Folk, Classical"
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition" />
                  <p className="text-xs text-gray-500 mt-1">Separate with commas</p>
                </div>

                <div className="flex gap-3 pt-4">
                  <button type="submit"
                    className="flex-1 bg-green-600 text-white py-3 rounded-lg font-medium hover:bg-green-700 transition shadow-sm">
                    Save Changes
                  </button>
                  <button type="button" onClick={() => setShowResetModal(true)}
                    className="flex-1 bg-gray-100 text-gray-700 py-3 rounded-lg font-medium hover:bg-gray-200 transition flex items-center justify-center gap-2">
                    <Lock size={18} /> Reset Password
                  </button>
                </div>
              </form>
            </div>

            {/* Danger Zone */}
            <div className="bg-red-50 border border-red-200 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-red-800 mb-3 flex items-center gap-2">
                <LogOut size={20} /> Danger Zone
              </h3>
              <p className="text-sm text-red-700 mb-4">
                Once you log out, you'll need to sign in again.
              </p>
              <button onClick={handleLogout}
                className="w-full bg-red-600 text-white py-3 rounded-lg font-medium hover:bg-red-700 transition shadow-sm flex items-center justify-center gap-2">
                <LogOut size={18} /> Logout from Account
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Reset Password Modal */}
      {showResetModal && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 animate-in fade-in zoom-in">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Reset Password</h3>
            <p className="text-sm text-gray-600 mb-6">
              We'll send a password reset link to your email.
            </p>

            <input type="email" value={resetEmail} onChange={(e) => setResetEmail(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none mb-6 text-gray-900"
              placeholder="your@email.com" />

            <div className="flex gap-3">
              <button onClick={handleResetPassword}
                className="flex-1 bg-green-600 text-white py-3 rounded-lg font-medium hover:bg-green-700 transition">
                Send Reset Link
              </button>
              <button onClick={() => setShowResetModal(false)}
                className="flex-1 bg-gray-200 text-gray-800 py-3 rounded-lg font-medium hover:bg-gray-300 transition">
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Profile;