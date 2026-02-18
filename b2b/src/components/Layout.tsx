import { useState } from 'react';
import { useAuthStore } from '../store/authStore';
import {
  Home, User, Scan, Wallet, Gift, History, LogOut, Menu, X, Bell,
  Shield, Map, AlertTriangle, ClipboardList, Settings, Users, Trash2,
  BarChart3, FileText, Activity, Route, Camera, Clock
} from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  currentPage: string;
  onNavigate: (page: string) => void;
}

const roleMenus = {
  user: [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'scan', label: 'Scan Bin', icon: Scan },
    { id: 'wallet', label: 'Wallet', icon: Wallet },
    { id: 'rewards', label: 'Rewards', icon: Gift },
    { id: 'history', label: 'History', icon: History },
    { id: 'profile', label: 'Profile', icon: User },
  ],
  moderator: [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'verification', label: 'Verification', icon: Shield },
    { id: 'fraud', label: 'Fraud Monitor', icon: AlertTriangle },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'reports', label: 'Reports', icon: FileText },
  ],
  collector: [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'map', label: 'Map View', icon: Map },
    { id: 'tasks', label: 'Tasks', icon: ClipboardList },
    { id: 'routes', label: 'Routes', icon: Route },
    { id: 'alerts', label: 'Alerts', icon: Bell },
    { id: 'proof', label: 'Proof Upload', icon: Camera },
    { id: 'shift', label: 'Shift Panel', icon: Clock },
  ],
  admin: [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'users', label: 'Users', icon: Users },
    { id: 'bins', label: 'Bins', icon: Trash2 },
    { id: 'rewards', label: 'Rewards', icon: Gift },
    { id: 'credits', label: 'Credits', icon: Wallet },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'logs', label: 'Logs', icon: Activity },
    { id: 'settings', label: 'Settings', icon: Settings },
  ],
};

const roleColors = {
  user: 'from-emerald-500 to-green-600',
  moderator: 'from-blue-500 to-indigo-600',
  collector: 'from-orange-500 to-amber-600',
  admin: 'from-purple-500 to-violet-600',
};

const roleBgColors = {
  user: 'bg-emerald-500',
  moderator: 'bg-blue-500',
  collector: 'bg-orange-500',
  admin: 'bg-purple-500',
};

export function Layout({ children, currentPage, onNavigate }: LayoutProps) {
  const { user, logout } = useAuthStore();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);

  if (!user) return null;

  const menuItems = roleMenus[user.role];
  const gradientColor = roleColors[user.role];
  const bgColor = roleBgColors[user.role];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed top-0 left-0 h-full w-64 bg-white shadow-xl z-50 transform transition-transform duration-300 ease-in-out
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
        lg:translate-x-0
      `}>
        {/* Logo */}
        <div className={`h-16 bg-gradient-to-r ${gradientColor} flex items-center px-4`}>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-lg">
              <span className="text-lg font-bold text-emerald-600">B2B</span>
            </div>
            <div>
              <h1 className="text-white font-bold text-lg">Bin 2 Benefit</h1>
              <p className="text-white/80 text-xs capitalize">{user.role} Portal</p>
            </div>
          </div>
          <button 
            className="ml-auto lg:hidden text-white"
            onClick={() => setSidebarOpen(false)}
          >
            <X size={24} />
          </button>
        </div>

        {/* User Info */}
        <div className="p-4 border-b">
          <div className="flex items-center gap-3">
            <div className={`w-12 h-12 ${bgColor} rounded-full flex items-center justify-center text-white font-bold text-lg`}>
              {user.name.charAt(0)}
            </div>
            <div>
              <p className="font-semibold text-gray-800">{user.name}</p>
              <p className="text-sm text-gray-500">{user.email}</p>
            </div>
          </div>
          {user.role === 'user' && (
            <div className="mt-3 p-2 bg-emerald-50 rounded-lg">
              <p className="text-xs text-emerald-600">Available Credits</p>
              <p className="text-xl font-bold text-emerald-700">{user.credits.toLocaleString()} 🌿</p>
            </div>
          )}
        </div>

        {/* Navigation */}
        <nav className="p-4 space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  onNavigate(item.id);
                  setSidebarOpen(false);
                }}
                className={`
                  w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all
                  ${isActive 
                    ? `bg-gradient-to-r ${gradientColor} text-white shadow-lg` 
                    : 'text-gray-600 hover:bg-gray-100'
                  }
                `}
              >
                <Icon size={20} />
                <span className="font-medium">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Logout */}
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t">
          <button
            onClick={logout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-600 hover:bg-red-50 transition-all"
          >
            <LogOut size={20} />
            <span className="font-medium">Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="lg:ml-64">
        {/* Top Bar */}
        <header className="h-16 bg-white shadow-sm flex items-center justify-between px-4 sticky top-0 z-30">
          <button 
            className="lg:hidden p-2 hover:bg-gray-100 rounded-lg"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu size={24} />
          </button>

          <div className="hidden lg:block">
            <h2 className="text-xl font-bold text-gray-800 capitalize">{currentPage}</h2>
          </div>

          <div className="flex items-center gap-4">
            {/* Notifications */}
            <div className="relative">
              <button 
                className="p-2 hover:bg-gray-100 rounded-lg relative"
                onClick={() => setNotificationsOpen(!notificationsOpen)}
              >
                <Bell size={22} className="text-gray-600" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>
              
              {notificationsOpen && (
                <div className="absolute right-0 top-12 w-80 bg-white rounded-xl shadow-xl border p-4 z-50">
                  <h3 className="font-bold text-gray-800 mb-3">Notifications</h3>
                  <div className="space-y-3 max-h-64 overflow-y-auto">
                    <div className="p-3 bg-emerald-50 rounded-lg">
                      <p className="text-sm font-medium text-emerald-800">Credits Added! +25 🌿</p>
                      <p className="text-xs text-emerald-600">Plastic recycled at Central Park</p>
                    </div>
                    <div className="p-3 bg-blue-50 rounded-lg">
                      <p className="text-sm font-medium text-blue-800">New Badge Earned!</p>
                      <p className="text-xs text-blue-600">You're now an Eco Warrior 🏆</p>
                    </div>
                    <div className="p-3 bg-amber-50 rounded-lg">
                      <p className="text-sm font-medium text-amber-800">Bin Full Alert</p>
                      <p className="text-xs text-amber-600">EcoBin at Mall Plaza needs collection</p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Profile */}
            <div className={`w-10 h-10 ${bgColor} rounded-full flex items-center justify-center text-white font-bold`}>
              {user.name.charAt(0)}
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="p-4 md:p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
