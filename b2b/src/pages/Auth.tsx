import { useState } from 'react';
import { useAuthStore } from '../store/authStore';
import { UserRole } from '../types';
import { Recycle, User, Shield, Truck, Settings, Eye, EyeOff, Leaf, ArrowRight } from 'lucide-react';

interface AuthProps {
  onSuccess: () => void;
}

const roles: { id: UserRole; label: string; icon: typeof User; color: string; description: string }[] = [
  { id: 'user', label: 'Citizen', icon: User, color: 'emerald', description: 'Recycle waste & earn rewards' },
  { id: 'moderator', label: 'Moderator', icon: Shield, color: 'blue', description: 'Verify & monitor activities' },
  { id: 'collector', label: 'Collector', icon: Truck, color: 'orange', description: 'Collect waste from bins' },
  { id: 'admin', label: 'Admin', icon: Settings, color: 'purple', description: 'Manage entire system' },
];

const colorClasses: Record<string, { bg: string; border: string; text: string; gradient: string }> = {
  emerald: { bg: 'bg-emerald-50', border: 'border-emerald-500', text: 'text-emerald-600', gradient: 'from-emerald-500 to-green-600' },
  blue: { bg: 'bg-blue-50', border: 'border-blue-500', text: 'text-blue-600', gradient: 'from-blue-500 to-indigo-600' },
  orange: { bg: 'bg-orange-50', border: 'border-orange-500', text: 'text-orange-600', gradient: 'from-orange-500 to-amber-600' },
  purple: { bg: 'bg-purple-50', border: 'border-purple-500', text: 'text-purple-600', gradient: 'from-purple-500 to-violet-600' },
};

export function Auth({ onSuccess }: AuthProps) {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [selectedRole, setSelectedRole] = useState<UserRole>('user');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
  });

  const { login, register } = useAuthStore();
  const selectedRoleData = roles.find(r => r.id === selectedRole)!;
  const colors = colorClasses[selectedRoleData.color];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      let success = false;
      if (mode === 'login') {
        success = await login(formData.email, formData.password, selectedRole);
      } else {
        success = await register(formData.name, formData.email, formData.password, selectedRole);
      }
      
      if (success) {
        onSuccess();
      }
    } finally {
      setLoading(false);
    }
  };

  const demoCredentials: Record<UserRole, string> = {
    user: 'user@b2b.com',
    moderator: 'moderator@b2b.com',
    collector: 'collector@b2b.com',
    admin: 'admin@b2b.com',
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-green-50 flex">
      {/* Left Panel - Branding */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-emerald-600 to-green-700 p-12 flex-col justify-between relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-64 h-64 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-white rounded-full blur-3xl"></div>
        </div>
        
        <div className="relative z-10">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-2xl">
              <span className="text-2xl font-bold text-emerald-600">B2B</span>
            </div>
            <div>
              <h1 className="text-3xl font-bold text-white">Bin 2 Benefit</h1>
              <p className="text-emerald-100">Smart Waste Ecosystem</p>
            </div>
          </div>
          
          <h2 className="text-4xl font-bold text-white leading-tight mb-6">
            Recycle Smart.<br />
            Earn Green.<br />
            Live Clean.
          </h2>
          
          <p className="text-emerald-100 text-lg max-w-md">
            Join the revolution in sustainable waste management. Turn your recyclables into rewards and make a positive impact on the environment.
          </p>
        </div>
        
        <div className="relative z-10 grid grid-cols-3 gap-6">
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 text-center">
            <p className="text-3xl font-bold text-white">50K+</p>
            <p className="text-emerald-100 text-sm">Active Users</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 text-center">
            <p className="text-3xl font-bold text-white">1.2M</p>
            <p className="text-emerald-100 text-sm">KG Recycled</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 text-center">
            <p className="text-3xl font-bold text-white">500+</p>
            <p className="text-emerald-100 text-sm">Smart Bins</p>
          </div>
        </div>
        
        {/* Floating Icons */}
        <Recycle className="absolute top-32 right-20 text-white/20 w-24 h-24 animate-spin-slow" style={{ animationDuration: '20s' }} />
        <Leaf className="absolute bottom-40 left-16 text-white/20 w-16 h-16" />
      </div>
      
      {/* Right Panel - Auth Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 md:p-12">
        <div className="w-full max-w-md">
          {/* Mobile Logo */}
          <div className="lg:hidden flex items-center justify-center gap-3 mb-8">
            <div className="w-12 h-12 bg-emerald-500 rounded-xl flex items-center justify-center shadow-lg">
              <span className="text-lg font-bold text-white">B2B</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-800">Bin 2 Benefit</h1>
              <p className="text-xs text-gray-500">Smart Waste Ecosystem</p>
            </div>
          </div>
          
          {/* Role Selection */}
          <div className="mb-6">
            <h3 className="text-sm font-medium text-gray-500 mb-3">Select your role</h3>
            <div className="grid grid-cols-2 gap-3">
              {roles.map((role) => {
                const Icon = role.icon;
                const roleColors = colorClasses[role.color];
                const isSelected = selectedRole === role.id;
                return (
                  <button
                    key={role.id}
                    onClick={() => setSelectedRole(role.id)}
                    className={`
                      p-4 rounded-xl border-2 transition-all text-left
                      ${isSelected 
                        ? `${roleColors.bg} ${roleColors.border} ${roleColors.text}` 
                        : 'bg-white border-gray-200 hover:border-gray-300'
                      }
                    `}
                  >
                    <Icon size={24} className={isSelected ? roleColors.text : 'text-gray-400'} />
                    <p className={`font-semibold mt-2 ${isSelected ? roleColors.text : 'text-gray-700'}`}>
                      {role.label}
                    </p>
                    <p className="text-xs text-gray-500 mt-1">{role.description}</p>
                  </button>
                );
              })}
            </div>
          </div>
          
          {/* Auth Form */}
          <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100">
            <div className="flex gap-4 mb-6">
              <button
                onClick={() => setMode('login')}
                className={`flex-1 py-2 text-center rounded-lg font-medium transition-all ${
                  mode === 'login' 
                    ? `bg-gradient-to-r ${colors.gradient} text-white` 
                    : 'text-gray-500 hover:bg-gray-100'
                }`}
              >
                Login
              </button>
              <button
                onClick={() => setMode('register')}
                className={`flex-1 py-2 text-center rounded-lg font-medium transition-all ${
                  mode === 'register' 
                    ? `bg-gradient-to-r ${colors.gradient} text-white` 
                    : 'text-gray-500 hover:bg-gray-100'
                }`}
              >
                Register
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              {mode === 'register' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none transition-all"
                    placeholder="Enter your name"
                  />
                </div>
              )}
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none transition-all"
                  placeholder="you@example.com"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none transition-all pr-12"
                    placeholder="••••••••"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
              </div>
              
              <button
                type="submit"
                disabled={loading}
                className={`
                  w-full py-3 rounded-xl font-semibold text-white flex items-center justify-center gap-2
                  bg-gradient-to-r ${colors.gradient} hover:shadow-lg transition-all
                  disabled:opacity-50 disabled:cursor-not-allowed
                `}
              >
                {loading ? (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                ) : (
                  <>
                    {mode === 'login' ? 'Sign In' : 'Create Account'}
                    <ArrowRight size={18} />
                  </>
                )}
              </button>
            </form>
            
            {/* Demo Credentials */}
            <div className="mt-4 p-3 bg-gray-50 rounded-xl">
              <p className="text-xs text-gray-500 mb-2">Demo credentials for {selectedRoleData.label}:</p>
              <button
                onClick={() => setFormData({ ...formData, email: demoCredentials[selectedRole], password: 'demo123' })}
                className={`text-sm font-medium ${colors.text} hover:underline`}
              >
                {demoCredentials[selectedRole]} / demo123
              </button>
            </div>
          </div>
          
          <p className="text-center text-sm text-gray-500 mt-6">
            By continuing, you agree to our Terms of Service and Privacy Policy
          </p>
        </div>
      </div>
    </div>
  );
}
