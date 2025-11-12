// // src/components/layout/Sidebar.jsx
// import { Link, useLocation } from 'react-router-dom';
// import { Home, List, BarChart2, User } from 'lucide-react';

// const Sidebar = () => {
//   const location = useLocation();

//   const links = [
//     { path: '/home', label: 'Home', icon: Home },
//     { path: '/playlist', label: 'Playlists', icon: List },
//     { path: '/analytics', label: 'Analytics', icon: BarChart2 },
//     { path: '/profile', label: 'Profile', icon: User },
//   ];

//   return (
//     <aside className="w-64 bg-white h-screen p-6 border-r border-gray-200 hidden md:flex flex-col">
//       <h2 className="text-xl font-bold text-gray-900 mb-8">Menu</h2>
//       <ul className="space-y-1">
//         {links.map(({ path, label, icon: Icon }) => (
//           <li key={path}>
//             <Link
//               to={path}
//               className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all ${
//                 location.pathname === path
//                   ? 'bg-green-50 text-green-700 shadow-sm'
//                   : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
//               }`}
//             >
//               <Icon size={20} />
//               {label}
//             </Link>
//           </li>
//         ))}
//       </ul>
//     </aside>
//   );
// };

// export default Sidebar;


// src/components/layout/Sidebar.jsx
import { Link, useLocation } from 'react-router-dom';
import { Home, List, Search, FolderOpen, BarChart2, User } from 'lucide-react';

const Sidebar = () => {
  const location = useLocation();

  const links = [
    { path: '/home', label: 'Home', icon: Home },
    { path: '/categories', label: 'Categories', icon: FolderOpen },
    { path: '/playlist', label: 'Playlists', icon: List },
    { path: '/analytics', label: 'Analytics', icon: BarChart2 },
    { path: '/profile', label: 'Profile', icon: User },
  ];

  return (
    <aside className="w-64 bg-white h-screen p-6 border-r border-gray-200 hidden md:flex flex-col">
      <h2 className="text-2xl font-bold text-gray-900 mb-10 tracking-tight">
        Pragya Geet
      </h2>
      <ul className="space-y-1 flex-1">
        {links.map(({ path, label, icon: Icon }) => (
          <li key={path}>
            <Link
              to={path}
              className={`flex items-center gap-3 px-4 py-3.5 rounded-xl text-sm font-medium transition-all duration-200 group ${
                location.pathname === path
                  ? 'bg-gradient-to-r from-green-500 to-emerald-600 text-white shadow-lg shadow-green-500/20'
                  : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
              }`}
            >
              <Icon 
                size={20} 
                className={`${
                  location.pathname === path 
                    ? 'text-white' 
                    : 'text-gray-500 group-hover:text-gray-700'
                } transition-colors`}
              />
              <span className="font-medium">{label}</span>
            </Link>
          </li>
        ))}
      </ul>

      {/* Optional: Footer */}
      <div className="mt-auto pt-8 border-t border-gray-200">
        <p className="text-xs text-gray-400 text-center">
          © 2025 Pragya Geet
        </p>
      </div>
    </aside>
  );
};

export default Sidebar;