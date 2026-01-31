import React, { useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  FileText, 
  PlusCircle, 
  LogOut, 
  Menu, 
  X,
  Sparkles,
  User
} from 'lucide-react';

const AdminLayout = () => {
  // const { user, logout } = useAuth();
  
  // Mock user data (remove this when you have backend API)
  const user = {
    name: 'Admin User',
    email: 'admin@example.com'
  };
  
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const handleLogout = () => {
    // logout();
    // Mock logout - just navigate to login
    navigate('/login');
  };

  const navItems = [
    {
      to: '/admin/dashboard',
      icon: LayoutDashboard,
      label: 'Dashboard',
      end: true
    },
    {
      to: '/admin/create-blog',
      icon: PlusCircle,
      label: 'Create Blog'
    },
    {
      to: '/admin/manage-blogs',
      icon: FileText,
      label: 'Manage Blogs'
    }
  ];

  return (
    <div className="min-h-screen bg-dark-50">
      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 z-40 h-screen bg-dark-900 text-white transition-transform ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        } w-64`}
      >
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="flex items-center gap-3 p-6 border-b border-dark-700">
            <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-dark-900" />
            </div>
            <div>
              <h2 className="font-display font-bold text-xl">Blog Admin</h2>
              <p className="text-xs text-dark-400">AI Powered</p>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                    isActive
                      ? 'bg-white text-dark-900 shadow-lg'
                      : 'text-dark-300 hover:bg-dark-800 hover:text-white'
                  }`
                }
              >
                <item.icon className="w-5 h-5" />
                <span className="font-medium">{item.label}</span>
              </NavLink>
            ))}
          </nav>

          {/* User info */}
          <div className="p-4 border-t border-dark-700">
            <div className="flex items-center gap-3 mb-3 px-4 py-3 bg-dark-800 rounded-lg">
              <div className="w-10 h-10 bg-dark-700 rounded-full flex items-center justify-center">
                <User className="w-5 h-5 text-dark-300" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium text-sm truncate">{user?.name}</p>
                <p className="text-xs text-dark-400 truncate">{user?.email}</p>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-3 px-4 py-3 text-red-400 hover:bg-red-500/10 rounded-lg transition-all"
            >
              <LogOut className="w-5 h-5" />
              <span className="font-medium">Logout</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <div className={`${sidebarOpen ? 'ml-64' : 'ml-0'} transition-all`}>
        {/* Top bar */}
        <header className="bg-white border-b border-dark-100 sticky top-0 z-30">
          <div className="flex items-center justify-between px-6 py-4">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2 hover:bg-dark-50 rounded-lg transition-colors"
            >
              {sidebarOpen ? (
                <X className="w-6 h-6 text-dark-600" />
              ) : (
                <Menu className="w-6 h-6 text-dark-600" />
              )}
            </button>
            
            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="text-sm font-medium text-dark-800">Welcome back,</p>
                <p className="text-lg font-display font-semibold text-dark-900">{user?.name}</p>
              </div>
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="p-6">
          <Outlet />
        </main>
      </div>

      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  );
};

export default AdminLayout;