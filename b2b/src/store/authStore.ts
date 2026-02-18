import { create } from 'zustand';
import { User, UserRole } from '../types';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string, role: UserRole) => Promise<boolean>;
  register: (name: string, email: string, password: string, role: UserRole) => Promise<boolean>;
  logout: () => void;
  updateCredits: (amount: number) => void;
}

const mockUsers: Record<string, User> = {
  'user@b2b.com': {
    id: 'u1',
    name: 'Aarav Kumar',
    email: 'user@b2b.com',
    role: 'user',
    credits: 2450,
    impactScore: 85,
    carbonSaved: 124.5,
    totalRecycled: 89,
    badges: ['Green Starter', 'Eco Warrior', '100 Scans'],
    createdAt: new Date('2024-01-15'),
  },
  'moderator@b2b.com': {
    id: 'm1',
    name: 'Priya Sharma',
    email: 'moderator@b2b.com',
    role: 'moderator',
    credits: 0,
    zone: 'Zone A - Central',
    impactScore: 0,
    carbonSaved: 0,
    totalRecycled: 0,
    badges: [],
    createdAt: new Date('2024-01-10'),
  },
  'collector@b2b.com': {
    id: 'c1',
    name: 'Raj Patel',
    email: 'collector@b2b.com',
    role: 'collector',
    credits: 0,
    phone: '+91 98765 43210',
    zone: 'Zone A - Central',
    vehicleId: 'MH-12-AB-1234',
    dutyStatus: 'active',
    impactScore: 0,
    carbonSaved: 0,
    totalRecycled: 0,
    badges: [],
    createdAt: new Date('2024-01-05'),
  },
  'admin@b2b.com': {
    id: 'a1',
    name: 'Dr. Vikram Singh',
    email: 'admin@b2b.com',
    role: 'admin',
    credits: 0,
    impactScore: 0,
    carbonSaved: 0,
    totalRecycled: 0,
    badges: [],
    createdAt: new Date('2024-01-01'),
  },
};

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,
  
  login: async (email: string, _password: string, role: UserRole) => {
    await new Promise(resolve => setTimeout(resolve, 500));
    const user = mockUsers[email];
    if (user && user.role === role) {
      set({ user, isAuthenticated: true });
      return true;
    }
    // Create a mock user for demo
    const newUser: User = {
      id: `${role}_${Date.now()}`,
      name: email.split('@')[0],
      email,
      role,
      credits: role === 'user' ? 500 : 0,
      impactScore: role === 'user' ? 25 : 0,
      carbonSaved: role === 'user' ? 15.2 : 0,
      totalRecycled: role === 'user' ? 12 : 0,
      badges: role === 'user' ? ['New Recycler'] : [],
      createdAt: new Date(),
    };
    set({ user: newUser, isAuthenticated: true });
    return true;
  },
  
  register: async (name: string, email: string, _password: string, role: UserRole) => {
    await new Promise(resolve => setTimeout(resolve, 500));
    const newUser: User = {
      id: `${role}_${Date.now()}`,
      name,
      email,
      role,
      credits: role === 'user' ? 100 : 0,
      impactScore: 0,
      carbonSaved: 0,
      totalRecycled: 0,
      badges: role === 'user' ? ['New Member'] : [],
      createdAt: new Date(),
    };
    set({ user: newUser, isAuthenticated: true });
    return true;
  },
  
  logout: () => {
    set({ user: null, isAuthenticated: false });
  },
  
  updateCredits: (amount: number) => {
    set((state) => ({
      user: state.user ? { ...state.user, credits: state.user.credits + amount } : null,
    }));
  },
}));
