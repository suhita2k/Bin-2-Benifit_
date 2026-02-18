import { Bin, Transaction, Reward, Alert, CollectionTask } from '../types';

export const mockBins: Bin[] = [
  {
    id: 'bin001',
    name: 'EcoBin Central Park',
    location: { lat: 19.0760, lng: 72.8777, address: 'Central Park, Mumbai' },
    fillLevel: 85,
    status: 'full',
    lastCollected: new Date('2024-12-18'),
    wasteType: 'recyclable',
    capacity: 500,
  },
  {
    id: 'bin002',
    name: 'EcoBin Tech Hub',
    location: { lat: 19.0825, lng: 72.8814, address: 'Tech Hub, Andheri' },
    fillLevel: 45,
    status: 'active',
    lastCollected: new Date('2024-12-19'),
    wasteType: 'general',
    capacity: 500,
  },
  {
    id: 'bin003',
    name: 'EcoBin Mall Plaza',
    location: { lat: 19.0728, lng: 72.8826, address: 'Phoenix Mall, Lower Parel' },
    fillLevel: 92,
    status: 'full',
    lastCollected: new Date('2024-12-17'),
    wasteType: 'organic',
    capacity: 500,
  },
  {
    id: 'bin004',
    name: 'EcoBin University',
    location: { lat: 19.1075, lng: 72.8263, address: 'IIT Bombay Campus' },
    fillLevel: 30,
    status: 'active',
    lastCollected: new Date('2024-12-20'),
    wasteType: 'recyclable',
    capacity: 500,
  },
  {
    id: 'bin005',
    name: 'EcoBin Station',
    location: { lat: 19.0176, lng: 72.8562, address: 'CST Railway Station' },
    fillLevel: 78,
    status: 'active',
    lastCollected: new Date('2024-12-19'),
    wasteType: 'general',
    capacity: 500,
  },
  {
    id: 'bin006',
    name: 'EcoBin Hospital',
    location: { lat: 19.0330, lng: 72.8359, address: 'Lilavati Hospital' },
    fillLevel: 15,
    status: 'maintenance',
    lastCollected: new Date('2024-12-20'),
    wasteType: 'hazardous',
    capacity: 300,
  },
];

export const mockTransactions: Transaction[] = [
  { id: 't1', userId: 'u1', binId: 'bin001', credits: 25, wasteType: 'Plastic', weight: 2.5, timestamp: new Date('2024-12-20T10:30:00'), status: 'approved' },
  { id: 't2', userId: 'u1', binId: 'bin002', credits: 15, wasteType: 'Paper', weight: 1.5, timestamp: new Date('2024-12-19T14:20:00'), status: 'approved' },
  { id: 't3', userId: 'u1', binId: 'bin004', credits: 30, wasteType: 'Glass', weight: 3.0, timestamp: new Date('2024-12-18T09:15:00'), status: 'approved' },
  { id: 't4', userId: 'u2', binId: 'bin001', credits: 20, wasteType: 'Metal', weight: 2.0, timestamp: new Date('2024-12-20T11:45:00'), status: 'pending' },
  { id: 't5', userId: 'u3', binId: 'bin003', credits: 50, wasteType: 'E-Waste', weight: 5.0, timestamp: new Date('2024-12-20T08:00:00'), status: 'pending' },
  { id: 't6', userId: 'u1', binId: 'bin005', credits: 10, wasteType: 'Organic', weight: 1.0, timestamp: new Date('2024-12-17T16:30:00'), status: 'approved' },
];

export const mockRewards: Reward[] = [
  { id: 'r1', name: 'Amazon Gift Card ₹100', description: 'Redeem for Amazon shopping', creditCost: 500, stock: 50, category: 'Shopping', image: '🛒', partner: 'Amazon' },
  { id: 'r2', name: 'Swiggy Voucher ₹50', description: 'Food delivery discount', creditCost: 250, stock: 100, category: 'Food', image: '🍔', partner: 'Swiggy' },
  { id: 'r3', name: 'Movie Ticket', description: 'One free movie ticket', creditCost: 400, stock: 30, category: 'Entertainment', image: '🎬', partner: 'BookMyShow' },
  { id: 'r4', name: 'Metro Card Recharge ₹50', description: 'Metro travel credit', creditCost: 200, stock: 200, category: 'Transport', image: '🚇', partner: 'Metro Rail' },
  { id: 'r5', name: 'Plant a Tree', description: 'We plant a tree in your name', creditCost: 100, stock: 999, category: 'Environment', image: '🌳', partner: 'Green Earth' },
  { id: 'r6', name: 'Flipkart Voucher ₹200', description: 'Shopping discount', creditCost: 1000, stock: 25, category: 'Shopping', image: '🛍️', partner: 'Flipkart' },
  { id: 'r7', name: 'Zomato Gold - 1 Month', description: 'Premium membership', creditCost: 800, stock: 40, category: 'Food', image: '⭐', partner: 'Zomato' },
  { id: 'r8', name: 'Gym Day Pass', description: 'One day fitness access', creditCost: 300, stock: 60, category: 'Health', image: '💪', partner: 'Gold\'s Gym' },
];

export const mockAlerts: Alert[] = [
  { id: 'a1', binId: 'bin001', type: 'full', message: 'Bin at Central Park is 85% full', timestamp: new Date('2024-12-20T09:00:00'), priority: 'high', resolved: false },
  { id: 'a2', binId: 'bin003', type: 'overflow', message: 'Bin at Mall Plaza exceeds capacity', timestamp: new Date('2024-12-20T08:30:00'), priority: 'critical', resolved: false },
  { id: 'a3', binId: 'bin006', type: 'maintenance', message: 'Sensor malfunction detected', timestamp: new Date('2024-12-19T15:00:00'), priority: 'medium', resolved: false },
  { id: 'a4', binId: 'bin002', type: 'fraud', message: 'Suspicious multiple scans detected', timestamp: new Date('2024-12-20T07:45:00'), priority: 'high', resolved: false },
];

export const mockTasks: CollectionTask[] = [
  { id: 'task1', binId: 'bin001', collectorId: 'c1', status: 'pending', scheduledTime: new Date('2024-12-20T11:00:00') },
  { id: 'task2', binId: 'bin003', collectorId: 'c1', status: 'in_progress', scheduledTime: new Date('2024-12-20T10:00:00') },
  { id: 'task3', binId: 'bin005', collectorId: 'c1', status: 'completed', scheduledTime: new Date('2024-12-20T08:00:00'), completedTime: new Date('2024-12-20T08:45:00') },
];

export const weeklyData = [
  { day: 'Mon', waste: 45, credits: 225, users: 12 },
  { day: 'Tue', waste: 52, credits: 260, users: 15 },
  { day: 'Wed', waste: 38, credits: 190, users: 10 },
  { day: 'Thu', waste: 65, credits: 325, users: 18 },
  { day: 'Fri', waste: 78, credits: 390, users: 22 },
  { day: 'Sat', waste: 95, credits: 475, users: 28 },
  { day: 'Sun', waste: 88, credits: 440, users: 25 },
];

export const wasteTypeData = [
  { name: 'Plastic', value: 35, color: '#3B82F6' },
  { name: 'Paper', value: 25, color: '#10B981' },
  { name: 'Glass', value: 15, color: '#8B5CF6' },
  { name: 'Metal', value: 12, color: '#F59E0B' },
  { name: 'Organic', value: 8, color: '#EC4899' },
  { name: 'E-Waste', value: 5, color: '#EF4444' },
];

export const monthlyStats = [
  { month: 'Jan', collected: 1200, recycled: 980, credits: 4900 },
  { month: 'Feb', collected: 1350, recycled: 1100, credits: 5500 },
  { month: 'Mar', collected: 1180, recycled: 950, credits: 4750 },
  { month: 'Apr', collected: 1420, recycled: 1200, credits: 6000 },
  { month: 'May', collected: 1580, recycled: 1350, credits: 6750 },
  { month: 'Jun', collected: 1750, recycled: 1500, credits: 7500 },
];
