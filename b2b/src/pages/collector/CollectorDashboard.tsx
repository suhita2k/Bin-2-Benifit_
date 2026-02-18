import { useState } from 'react';
import { useAuthStore } from '../../store/authStore';
import { StatCard } from '../../components/StatCard';
import { mockBins, mockTasks, mockAlerts } from '../../data/mockData';
import { 
  MapPin, Truck, AlertTriangle, CheckCircle, Clock, Navigation, 
  Play, Pause, Camera, QrCode, Battery, Wifi
} from 'lucide-react';

export function CollectorDashboard() {
  const { user } = useAuthStore();
  const [onDuty, setOnDuty] = useState(true);
  
  if (!user) return null;

  const assignedTasks = mockTasks.filter(t => t.collectorId === 'c1');
  const pendingTasks = assignedTasks.filter(t => t.status === 'pending');
  const inProgressTask = assignedTasks.find(t => t.status === 'in_progress');
  const fullBins = mockBins.filter(b => b.fillLevel >= 80);
  // Using mockAlerts for potential future use
  void mockAlerts;

  return (
    <div className="space-y-6">
      {/* Status Header */}
      <div className="bg-gradient-to-r from-orange-500 to-amber-600 rounded-2xl p-6 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-48 h-48 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2"></div>
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold">Welcome, {user.name}</h1>
            <p className="text-orange-100">Vehicle: MH-12-AB-1234 • Zone A - Central</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 bg-white/20 px-4 py-2 rounded-xl">
              <Battery className="text-green-300" size={20} />
              <span>85%</span>
            </div>
            <div className="flex items-center gap-2 bg-white/20 px-4 py-2 rounded-xl">
              <Wifi className="text-green-300" size={20} />
              <span>Online</span>
            </div>
            <button
              onClick={() => setOnDuty(!onDuty)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl font-semibold transition-all ${
                onDuty ? 'bg-green-500 hover:bg-green-600' : 'bg-red-500 hover:bg-red-600'
              }`}
            >
              {onDuty ? <Play size={18} /> : <Pause size={18} />}
              {onDuty ? 'On Duty' : 'Off Duty'}
            </button>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Pending Tasks"
          value={pendingTasks.length}
          icon={Clock}
          color="orange"
        />
        <StatCard
          title="Full Bins"
          value={fullBins.length}
          icon={AlertTriangle}
          color="red"
        />
        <StatCard
          title="Completed Today"
          value={5}
          icon={CheckCircle}
          color="emerald"
        />
        <StatCard
          title="Total Distance"
          value="24 km"
          icon={Truck}
          color="blue"
        />
      </div>

      {/* Current Task & Map */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Current Task */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <h3 className="font-bold text-gray-800 mb-4">Current Task</h3>
          {inProgressTask ? (
            <div className="space-y-4">
              <div className="p-4 bg-orange-50 rounded-xl border-l-4 border-orange-500">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-12 h-12 bg-orange-500 rounded-xl flex items-center justify-center">
                    <Truck className="text-white" size={24} />
                  </div>
                  <div>
                    <p className="font-bold text-gray-800">Bin Collection</p>
                    <p className="text-sm text-gray-500">Task #{inProgressTask.id}</p>
                  </div>
                </div>
                
                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-2 text-gray-600">
                    <MapPin size={16} />
                    <span>Phoenix Mall, Lower Parel</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <Clock size={16} />
                    <span>Started: 10:00 AM</span>
                  </div>
                </div>

                <div className="flex gap-2">
                  <button className="flex-1 flex items-center justify-center gap-2 py-3 bg-blue-500 text-white rounded-xl hover:bg-blue-600">
                    <Navigation size={18} />
                    Navigate
                  </button>
                  <button className="flex-1 flex items-center justify-center gap-2 py-3 bg-emerald-500 text-white rounded-xl hover:bg-emerald-600">
                    <CheckCircle size={18} />
                    Complete
                  </button>
                </div>
              </div>

              {/* Proof Upload */}
              <div className="p-4 bg-gray-50 rounded-xl">
                <p className="font-medium text-gray-800 mb-3">Collection Proof</p>
                <div className="grid grid-cols-2 gap-3">
                  <button className="flex items-center justify-center gap-2 p-4 border-2 border-dashed border-gray-300 rounded-xl hover:border-orange-500 hover:bg-orange-50">
                    <Camera className="text-gray-400" size={24} />
                    <span className="text-sm text-gray-500">Take Photo</span>
                  </button>
                  <button className="flex items-center justify-center gap-2 p-4 border-2 border-dashed border-gray-300 rounded-xl hover:border-orange-500 hover:bg-orange-50">
                    <QrCode className="text-gray-400" size={24} />
                    <span className="text-sm text-gray-500">Scan QR</span>
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center py-8 text-gray-500">
              <CheckCircle className="mx-auto mb-2 text-emerald-400" size={48} />
              <p>No active task</p>
              <p className="text-sm">All caught up! Check pending tasks.</p>
            </div>
          )}
        </div>

        {/* Map Placeholder */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <h3 className="font-bold text-gray-800 mb-4">Live Map</h3>
          <div className="h-80 bg-gradient-to-br from-blue-50 to-green-50 rounded-xl flex items-center justify-center relative overflow-hidden">
            {/* Simulated Map */}
            <div className="absolute inset-0">
              <svg className="w-full h-full" viewBox="0 0 400 300">
                {/* Roads */}
                <path d="M0 150 L400 150" stroke="#E5E7EB" strokeWidth="8" />
                <path d="M200 0 L200 300" stroke="#E5E7EB" strokeWidth="8" />
                <path d="M50 50 L350 250" stroke="#E5E7EB" strokeWidth="4" />
                
                {/* Bins */}
                {mockBins.slice(0, 4).map((bin, i) => (
                  <g key={bin.id}>
                    <circle 
                      cx={80 + i * 80} 
                      cy={100 + (i % 2) * 100} 
                      r={bin.fillLevel >= 80 ? 12 : 8} 
                      fill={bin.fillLevel >= 80 ? '#EF4444' : '#10B981'}
                    />
                    {bin.fillLevel >= 80 && (
                      <text x={80 + i * 80} y={75 + (i % 2) * 100} textAnchor="middle" className="text-xs fill-red-600 font-bold">
                        !
                      </text>
                    )}
                  </g>
                ))}
                
                {/* Current Position */}
                <circle cx="200" cy="150" r="15" fill="#F97316" className="animate-pulse" />
                <circle cx="200" cy="150" r="8" fill="#FFF" />
              </svg>
            </div>
            
            {/* Legend */}
            <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm rounded-lg p-2 text-xs space-y-1">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
                <span>Normal Bin</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <span>Full Bin</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-orange-500"></div>
                <span>You</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Task Queue */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <h3 className="font-bold text-gray-800 mb-4">Task Queue</h3>
        <div className="space-y-3">
          {fullBins.map((bin) => (
            <div key={bin.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100">
              <div className="flex items-center gap-3">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                  bin.fillLevel >= 90 ? 'bg-red-100' : 'bg-orange-100'
                }`}>
                  <MapPin className={bin.fillLevel >= 90 ? 'text-red-600' : 'text-orange-600'} size={24} />
                </div>
                <div>
                  <p className="font-medium text-gray-800">{bin.name}</p>
                  <p className="text-sm text-gray-500">{bin.location.address}</p>
                </div>
              </div>
              <div className="text-right">
                <div className="flex items-center gap-2 mb-1">
                  <div className="w-24 h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div 
                      className={`h-full rounded-full ${bin.fillLevel >= 90 ? 'bg-red-500' : 'bg-orange-500'}`}
                      style={{ width: `${bin.fillLevel}%` }}
                    ></div>
                  </div>
                  <span className="text-sm font-medium">{bin.fillLevel}%</span>
                </div>
                <button className="text-sm text-orange-600 font-medium hover:underline">
                  Start Collection
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
