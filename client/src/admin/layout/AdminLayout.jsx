import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { useTheme } from '../../context/ThemeContext';
import AdminSidebar from '../components/AdminSidebar';
import AdminNavbar from '../components/AdminNavbar';

const AdminLayout = () => {
  const { darkMode } = useTheme();
  // State to control sidebar visibility on mobile
  const [isSidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => setSidebarOpen(!isSidebarOpen);

  return (
    <div className={darkMode ? 'dark' : ''}>
      <div className="flex min-h-screen bg-gray-100 dark:bg-[#120B0D] transition-colors duration-300">
        
        {/* SIDEBAR: Hidden on mobile, shown via state, fixed width on desktop */}
        <div className={`
          fixed inset-y-0 left-0 z-50 transform lg:relative lg:translate-x-0 transition-transform duration-300 ease-in-out
          ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
          w-64 bg-white dark:bg-[#1A1113] border-r dark:border-gray-800
        `}>
          <AdminSidebar closeSidebar={() => setSidebarOpen(false)} />
        </div>

        {/* MOBILE OVERLAY: Dims the screen when sidebar is open */}
        {isSidebarOpen && (
          <div 
            className="fixed inset-0 z-40 bg-black/50 lg:hidden" 
            onClick={toggleSidebar}
          />
        )}

        {/* MAIN CONTENT AREA */}
        <div className="flex-1 flex flex-col min-w-0">
          {/* Pass toggleSidebar to Navbar so it can have a "Hamburger" icon */}
          <AdminNavbar onMenuClick={toggleSidebar} />
          
          <main className="p-4 md:p-6 overflow-y-auto">
            <div className="mx-auto max-w-7xl">
              <Outlet />
            </div>
          </main>
        </div>
      </div>
    </div>
  );
};

export default AdminLayout;