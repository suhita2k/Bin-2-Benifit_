export type UserRole = 'user' | 'moderator' | 'collector' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  credits: number;
  avatar?: string;
  phone?: string;
  zone?: string;
  vehicleId?: string;
  dutyStatus?: 'active' | 'inactive';
  impactScore: number;
  carbonSaved: number;
  totalRecycled: number;
  badges: string[];
  createdAt: Date;
}

export interface Bin {
  id: string;
  name: string;
  location: {
    lat: number;
    lng: number;
    address: string;
  };
  fillLevel: number;
  status: 'active' | 'full' | 'maintenance' | 'offline';
  lastCollected: Date;
  assignedCollector?: string;
  wasteType: 'general' | 'recyclable' | 'organic' | 'hazardous';
  capacity: number;
}

export interface Transaction {
  id: string;
  userId: string;
  binId: string;
  credits: number;
  wasteType: string;
  weight: number;
  timestamp: Date;
  status: 'pending' | 'approved' | 'rejected';
  verifiedBy?: string;
}

export interface Reward {
  id: string;
  name: string;
  description: string;
  creditCost: number;
  stock: number;
  category: string;
  image: string;
  partner: string;
}

export interface Alert {
  id: string;
  binId: string;
  type: 'full' | 'overflow' | 'maintenance' | 'fraud';
  message: string;
  timestamp: Date;
  priority: 'low' | 'medium' | 'high' | 'critical';
  resolved: boolean;
}

export interface CollectionTask {
  id: string;
  binId: string;
  collectorId: string;
  status: 'pending' | 'in_progress' | 'completed';
  scheduledTime: Date;
  completedTime?: Date;
  proof?: {
    photoUrl: string;
    qrVerified: boolean;
    geoTag: { lat: number; lng: number };
  };
}
