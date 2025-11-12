// src/components/layout/Layout.jsx
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Sidebar from './Sidebar';
import GlobalPlayer from "../song/GlobalPlayer";

export default function Layout() {
  return (
    <div className="flex h-screen bg-gray-50 text-gray-900">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Navbar />
        <main className="flex-1 overflow-y-auto p-6 bg-white">
          <Outlet />
        </main>
        <GlobalPlayer /> {/* ← ALWAYS VISIBLE */}
      </div>
    </div>
  );
}