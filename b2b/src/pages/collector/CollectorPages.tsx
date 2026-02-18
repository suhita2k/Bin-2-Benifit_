import { useState, useEffect } from 'react';
import { mockBins, mockTasks, mockAlerts } from '../../data/mockData';
import { 
  MapPin, Navigation, CheckCircle, Clock, Camera, Upload, QrCode,
  AlertTriangle, Bell, Route, Calendar, Play, Pause, ChevronRight,
  Truck, Battery, Sun, Moon
} from 'lucide-react';
import { MapContainer, TileLayer, Marker, Popup, Polyline, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix for default marker icons in Leaflet with Vite
const defaultIcon = L.icon({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});
L.Marker.prototype.options.icon = defaultIcon;

// Custom marker icons
const createCustomIcon = (color: string, label: string) => {
  return L.divIcon({
    className: 'custom-div-icon',
    html: `
      <div style="
        background-color: ${color};
        width: 36px;
        height: 36px;
        border-radius: 50%;
        border: 3px solid white;
        box-shadow: 0 2px 8px rgba(0,0,0,0.3);
        display: flex;
        align-items: center;
        justify-content: center;
        color: white;
        font-weight: bold;
        font-size: 12px;
      ">${label}</div>
    `,
    iconSize: [36, 36],
    iconAnchor: [18, 18],
    popupAnchor: [0, -18]
  });
};

const collectorIcon = L.divIcon({
  className: 'custom-div-icon',
  html: `
    <div style="
      position: relative;
    ">
      <div style="
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        width: 60px;
        height: 60px;
        background-color: rgba(249, 115, 22, 0.2);
        border-radius: 50%;
        animation: pulse 2s infinite;
      "></div>
      <div style="
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        width: 45px;
        height: 45px;
        background-color: #F97316;
        border-radius: 50%;
        border: 4px solid white;
        box-shadow: 0 4px 12px rgba(0,0,0,0.3);
        display: flex;
        align-items: center;
        justify-content: center;
      ">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <rect x="1" y="3" width="15" height="13" rx="2" ry="2"></rect>
          <polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon>
          <circle cx="5.5" cy="18.5" r="2.5"></circle>
          <circle cx="18.5" cy="18.5" r="2.5"></circle>
        </svg>
      </div>
    </div>
  `,
  iconSize: [60, 60],
  iconAnchor: [30, 30],
  popupAnchor: [0, -30]
});

// Component to recenter map
function RecenterMap({ center }: { center: [number, number] }) {
  const map = useMap();
  useEffect(() => {
    map.setView(center, map.getZoom());
  }, [center, map]);
  return null;
}

interface CollectorPagesProps {
  page: string;
}

export function CollectorPages({ page }: CollectorPagesProps) {
  const [selectedBin, setSelectedBin] = useState<string | null>(null);
  const fullBins = mockBins.filter(b => b.fillLevel >= 70);
  const alerts = mockAlerts.filter(a => !a.resolved);

  if (page === 'map') {
    // Collector location (center of Mumbai)
    const collectorPosition: [number, number] = [19.0760, 72.8777];
    
    // Route coordinates for polyline
    const routeCoordinates: [number, number][] = mockBins
      .filter(b => b.fillLevel >= 70)
      .map(bin => [bin.location.lat, bin.location.lng] as [number, number]);
    
    // Add collector position at start of route
    const fullRoute: [number, number][] = [collectorPosition, ...routeCoordinates];

    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Live Map View</h1>
            <p className="text-gray-500">Real-time bin locations and status</p>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-2 px-3 py-2 bg-emerald-100 text-emerald-700 rounded-lg text-sm">
              <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
              Live Tracking Active
            </div>
            <button className="px-4 py-2 bg-orange-500 text-white rounded-lg text-sm font-medium flex items-center gap-2">
              <Navigation size={16} /> Refresh
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Interactive Leaflet Map */}
          <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="h-[550px] relative">
              <MapContainer 
                center={collectorPosition} 
                zoom={13} 
                style={{ height: '100%', width: '100%' }}
                zoomControl={false}
              >
                <TileLayer
                  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                
                <RecenterMap center={collectorPosition} />
                
                {/* Route Polyline */}
                {fullRoute.length > 1 && (
                  <Polyline 
                    positions={fullRoute}
                    color="#F97316"
                    weight={4}
                    opacity={0.8}
                    dashArray="10, 10"
                  />
                )}
                
                {/* Bin Markers */}
                {mockBins.map((bin) => {
                  const icon = createCustomIcon(
                    bin.status === 'maintenance' ? '#F59E0B' :
                    bin.fillLevel >= 80 ? '#EF4444' :
                    bin.fillLevel >= 50 ? '#F59E0B' : '#10B981',
                    `${bin.fillLevel}%`
                  );
                  
                  return (
                    <Marker 
                      key={bin.id} 
                      position={[bin.location.lat, bin.location.lng]}
                      icon={icon}
                      eventHandlers={{
                        click: () => setSelectedBin(bin.id)
                      }}
                    >
                      <Popup>
                        <div className="p-2 min-w-[200px]">
                          <h3 className="font-bold text-gray-800">{bin.name}</h3>
                          <p className="text-sm text-gray-500 mb-2">{bin.location.address}</p>
                          <div className="flex items-center gap-2 mb-2">
                            <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                              <div 
                                className={`h-full rounded-full ${
                                  bin.fillLevel >= 80 ? 'bg-red-500' :
                                  bin.fillLevel >= 50 ? 'bg-amber-500' : 'bg-emerald-500'
                                }`}
                                style={{ width: `${bin.fillLevel}%` }}
                              ></div>
                            </div>
                            <span className="text-sm font-bold">{bin.fillLevel}%</span>
                          </div>
                          <div className="flex gap-2">
                            <button className="flex-1 px-3 py-1 bg-blue-500 text-white rounded text-xs font-medium">
                              Navigate
                            </button>
                            <button className="flex-1 px-3 py-1 bg-orange-500 text-white rounded text-xs font-medium">
                              Collect
                            </button>
                          </div>
                        </div>
                      </Popup>
                    </Marker>
                  );
                })}
                
                {/* Collector Location Marker */}
                <Marker 
                  position={collectorPosition}
                  icon={collectorIcon}
                >
                  <Popup>
                    <div className="p-2 text-center">
                      <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center mx-auto mb-2">
                        <Truck className="text-white" size={20} />
                      </div>
                      <h3 className="font-bold text-gray-800">Your Location</h3>
                      <p className="text-xs text-gray-500">Live GPS Tracking Active</p>
                    </div>
                  </Popup>
                </Marker>
              </MapContainer>

              {/* Legend Overlay */}
              <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-sm rounded-xl p-4 shadow-lg z-[1000]">
                <p className="text-sm font-bold text-gray-800 mb-3">🗺️ Map Legend</p>
                <div className="space-y-2">
                  <div className="flex items-center gap-3 text-sm">
                    <div className="w-5 h-5 rounded-full bg-emerald-500 flex items-center justify-center shadow">
                      <span className="text-white text-[8px] font-bold">%</span>
                    </div>
                    <span className="text-gray-600">Low Fill (&lt;50%)</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <div className="w-5 h-5 rounded-full bg-amber-500 flex items-center justify-center shadow">
                      <span className="text-white text-[8px] font-bold">%</span>
                    </div>
                    <span className="text-gray-600">Medium (50-80%)</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <div className="w-5 h-5 rounded-full bg-red-500 flex items-center justify-center shadow animate-pulse">
                      <span className="text-white text-[8px] font-bold">!</span>
                    </div>
                    <span className="text-gray-600">Full (&gt;80%) - Priority</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm pt-2 border-t border-gray-200">
                    <div className="w-5 h-5 rounded-full bg-orange-500 flex items-center justify-center shadow">
                      <Truck className="text-white" size={10} />
                    </div>
                    <span className="text-gray-600">Your Location</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <div className="w-5 h-1 bg-orange-500 rounded" style={{ borderStyle: 'dashed' }}></div>
                    <span className="text-gray-600">Suggested Route</span>
                  </div>
                </div>
              </div>

              {/* Quick Stats Overlay */}
              <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm rounded-xl p-4 shadow-lg z-[1000]">
                <p className="text-sm font-bold text-gray-800 mb-2">📊 Quick Stats</p>
                <div className="grid grid-cols-2 gap-3">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-emerald-600">{mockBins.filter(b => b.fillLevel < 50).length}</p>
                    <p className="text-xs text-gray-500">Low</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-amber-600">{mockBins.filter(b => b.fillLevel >= 50 && b.fillLevel < 80).length}</p>
                    <p className="text-xs text-gray-500">Medium</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-red-600">{mockBins.filter(b => b.fillLevel >= 80).length}</p>
                    <p className="text-xs text-gray-500">Full</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-gray-800">{mockBins.length}</p>
                    <p className="text-xs text-gray-500">Total</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bin List */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 max-h-[550px] overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-gray-800">📍 Nearby Bins</h3>
              <span className="text-xs text-gray-500">{mockBins.length} bins</span>
            </div>
            
            {/* Filter Tabs */}
            <div className="flex gap-2 mb-4">
              <button className="px-3 py-1 bg-orange-500 text-white text-xs rounded-full font-medium">All</button>
              <button className="px-3 py-1 bg-gray-100 text-gray-600 text-xs rounded-full font-medium hover:bg-gray-200">Full</button>
              <button className="px-3 py-1 bg-gray-100 text-gray-600 text-xs rounded-full font-medium hover:bg-gray-200">Nearby</button>
            </div>
            
            <div className="space-y-3">
              {mockBins.map((bin, index) => (
                <div 
                  key={bin.id}
                  onClick={() => setSelectedBin(bin.id)}
                  className={`p-4 rounded-xl cursor-pointer transition-all ${
                    selectedBin === bin.id 
                      ? 'bg-orange-50 border-2 border-orange-500 shadow-md' 
                      : 'bg-gray-50 hover:bg-gray-100 border-2 border-transparent'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    {/* Bin Icon with Fill Indicator */}
                    <div className="relative">
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                        bin.fillLevel >= 80 ? 'bg-red-100' :
                        bin.fillLevel >= 50 ? 'bg-amber-100' :
                        'bg-emerald-100'
                      }`}>
                        <MapPin className={
                          bin.fillLevel >= 80 ? 'text-red-600' :
                          bin.fillLevel >= 50 ? 'text-amber-600' :
                          'text-emerald-600'
                        } size={24} />
                      </div>
                      {bin.fillLevel >= 80 && (
                        <div className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full flex items-center justify-center">
                          <span className="text-white text-[8px] font-bold">!</span>
                        </div>
                      )}
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <p className="font-semibold text-gray-800 text-sm truncate">{bin.name}</p>
                        <span className={`text-xs px-2 py-1 rounded-full font-bold ${
                          bin.fillLevel >= 80 ? 'bg-red-500 text-white' :
                          bin.fillLevel >= 50 ? 'bg-amber-500 text-white' :
                          'bg-emerald-500 text-white'
                        }`}>
                          {bin.fillLevel}%
                        </span>
                      </div>
                      
                      <p className="text-xs text-gray-500 flex items-center gap-1 mb-2">
                        <MapPin size={10} /> {bin.location.address}
                      </p>
                      
                      {/* Fill Level Bar */}
                      <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden mb-2">
                        <div 
                          className={`h-full rounded-full transition-all ${
                            bin.fillLevel >= 80 ? 'bg-red-500' :
                            bin.fillLevel >= 50 ? 'bg-amber-500' :
                            'bg-emerald-500'
                          }`}
                          style={{ width: `${bin.fillLevel}%` }}
                        ></div>
                      </div>
                      
                      <div className="flex items-center justify-between text-xs text-gray-400">
                        <span>~{(index + 1) * 0.5} km away</span>
                        <span>ETA: {(index + 1) * 3} min</span>
                      </div>
                    </div>
                  </div>
                  
                  {/* Action Buttons */}
                  <div className="flex gap-2 mt-3">
                    <button className="flex-1 py-2 bg-blue-500 text-white rounded-lg text-xs font-medium flex items-center justify-center gap-1 hover:bg-blue-600 transition-colors">
                      <Navigation size={12} /> Navigate
                    </button>
                    <button className="flex-1 py-2 bg-orange-500 text-white rounded-lg text-xs font-medium flex items-center justify-center gap-1 hover:bg-orange-600 transition-colors">
                      <CheckCircle size={12} /> Collect
                    </button>
                  </div>
                </div>
              ))}
            </div>
            
            {/* Load More */}
            <button className="w-full mt-4 py-3 bg-gray-100 text-gray-600 rounded-xl text-sm font-medium hover:bg-gray-200 transition-colors">
              Load More Bins
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (page === 'tasks') {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">My Tasks</h1>
            <p className="text-gray-500">Assigned collection tasks</p>
          </div>
          <div className="flex gap-2">
            <button className="px-4 py-2 bg-gray-100 rounded-lg text-sm font-medium">All</button>
            <button className="px-4 py-2 bg-orange-500 text-white rounded-lg text-sm font-medium">Pending</button>
            <button className="px-4 py-2 bg-gray-100 rounded-lg text-sm font-medium">Completed</button>
          </div>
        </div>

        <div className="grid gap-4">
          {mockTasks.map((task) => {
            const bin = mockBins.find(b => b.id === task.binId);
            return (
              <div key={task.id} className={`bg-white rounded-2xl p-6 shadow-sm border-l-4 ${
                task.status === 'in_progress' ? 'border-orange-500' :
                task.status === 'completed' ? 'border-emerald-500' :
                'border-blue-500'
              }`}>
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-4">
                    <div className={`w-14 h-14 rounded-xl flex items-center justify-center ${
                      task.status === 'in_progress' ? 'bg-orange-100' :
                      task.status === 'completed' ? 'bg-emerald-100' :
                      'bg-blue-100'
                    }`}>
                      <Truck className={
                        task.status === 'in_progress' ? 'text-orange-600' :
                        task.status === 'completed' ? 'text-emerald-600' :
                        'text-blue-600'
                      } size={28} />
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-800">{bin?.name || 'Unknown Bin'}</h3>
                      <p className="text-sm text-gray-500 flex items-center gap-1 mt-1">
                        <MapPin size={14} /> {bin?.location.address}
                      </p>
                      <div className="flex items-center gap-4 mt-2">
                        <span className="text-xs text-gray-400 flex items-center gap-1">
                          <Clock size={12} /> {task.scheduledTime.toLocaleTimeString()}
                        </span>
                        <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                          task.status === 'in_progress' ? 'bg-orange-100 text-orange-700' :
                          task.status === 'completed' ? 'bg-emerald-100 text-emerald-700' :
                          'bg-blue-100 text-blue-700'
                        }`}>
                          {task.status.replace('_', ' ').toUpperCase()}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col gap-2">
                    {task.status !== 'completed' && (
                      <>
                        <button className="px-4 py-2 bg-blue-500 text-white rounded-lg text-sm font-medium flex items-center gap-2">
                          <Navigation size={14} /> Navigate
                        </button>
                        <button className="px-4 py-2 bg-emerald-500 text-white rounded-lg text-sm font-medium flex items-center gap-2">
                          <CheckCircle size={14} /> Complete
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  if (page === 'routes') {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Route Optimization</h1>
          <p className="text-gray-500">Smart route planning for efficient collection</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h3 className="font-bold text-gray-800 mb-4">Today's Route</h3>
            <div className="space-y-4">
              {fullBins.slice(0, 5).map((bin, index) => (
                <div key={bin.id} className="flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    index === 0 ? 'bg-orange-500 text-white' : 'bg-gray-100 text-gray-600'
                  }`}>
                    {index + 1}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-gray-800">{bin.name}</p>
                    <p className="text-xs text-gray-500">{bin.location.address}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-gray-800">{bin.fillLevel}%</p>
                    <p className="text-xs text-gray-500">~{(index + 1) * 5} min</p>
                  </div>
                  <ChevronRight className="text-gray-400" size={20} />
                </div>
              ))}
            </div>
            
            <div className="mt-6 p-4 bg-orange-50 rounded-xl">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-orange-600">Estimated Time</p>
                  <p className="text-2xl font-bold text-orange-700">45 mins</p>
                </div>
                <div>
                  <p className="text-sm text-orange-600">Total Distance</p>
                  <p className="text-2xl font-bold text-orange-700">12 km</p>
                </div>
                <button className="px-6 py-3 bg-orange-500 text-white rounded-xl font-semibold flex items-center gap-2">
                  <Play size={18} /> Start Route
                </button>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h3 className="font-bold text-gray-800 mb-4">Route Statistics</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-blue-50 rounded-xl">
                <Route className="text-blue-600 mb-2" size={24} />
                <p className="text-2xl font-bold text-gray-800">8</p>
                <p className="text-sm text-gray-500">Routes Today</p>
              </div>
              <div className="p-4 bg-emerald-50 rounded-xl">
                <CheckCircle className="text-emerald-600 mb-2" size={24} />
                <p className="text-2xl font-bold text-gray-800">24</p>
                <p className="text-sm text-gray-500">Bins Collected</p>
              </div>
              <div className="p-4 bg-purple-50 rounded-xl">
                <Truck className="text-purple-600 mb-2" size={24} />
                <p className="text-2xl font-bold text-gray-800">68 km</p>
                <p className="text-sm text-gray-500">Distance Today</p>
              </div>
              <div className="p-4 bg-orange-50 rounded-xl">
                <Battery className="text-orange-600 mb-2" size={24} />
                <p className="text-2xl font-bold text-gray-800">85%</p>
                <p className="text-sm text-gray-500">Efficiency</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (page === 'alerts') {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Alerts</h1>
            <p className="text-gray-500">Real-time notifications and alerts</p>
          </div>
          <span className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-sm font-medium">
            {alerts.length} Active
          </span>
        </div>

        <div className="space-y-4">
          {mockAlerts.map((alert) => (
            <div key={alert.id} className={`bg-white rounded-2xl p-6 shadow-sm border-l-4 ${
              alert.priority === 'critical' ? 'border-red-500' :
              alert.priority === 'high' ? 'border-orange-500' :
              alert.priority === 'medium' ? 'border-amber-500' :
              'border-blue-500'
            }`}>
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                    alert.priority === 'critical' ? 'bg-red-100' :
                    alert.priority === 'high' ? 'bg-orange-100' :
                    alert.priority === 'medium' ? 'bg-amber-100' :
                    'bg-blue-100'
                  }`}>
                    {alert.type === 'full' || alert.type === 'overflow' ? (
                      <AlertTriangle className={
                        alert.priority === 'critical' ? 'text-red-600' :
                        alert.priority === 'high' ? 'text-orange-600' :
                        'text-amber-600'
                      } size={24} />
                    ) : (
                      <Bell className="text-blue-600" size={24} />
                    )}
                  </div>
                  <div>
                    <p className="font-bold text-gray-800">{alert.message}</p>
                    <p className="text-sm text-gray-500 mt-1">Bin: {alert.binId}</p>
                    <p className="text-xs text-gray-400 mt-1">{alert.timestamp.toLocaleString()}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${
                    alert.priority === 'critical' ? 'bg-red-100 text-red-700' :
                    alert.priority === 'high' ? 'bg-orange-100 text-orange-700' :
                    alert.priority === 'medium' ? 'bg-amber-100 text-amber-700' :
                    'bg-blue-100 text-blue-700'
                  }`}>
                    {alert.priority}
                  </span>
                  <button className="px-4 py-2 bg-orange-500 text-white rounded-lg text-sm font-medium">
                    Take Action
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (page === 'proof') {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Proof Upload</h1>
          <p className="text-gray-500">Upload collection proof for verification</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h3 className="font-bold text-gray-800 mb-4">Current Collection</h3>
            
            <div className="p-4 bg-orange-50 rounded-xl mb-6">
              <p className="text-sm text-orange-600">Active Task</p>
              <p className="font-bold text-gray-800">EcoBin Mall Plaza</p>
              <p className="text-xs text-gray-500 mt-1">Phoenix Mall, Lower Parel</p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Photo Evidence</label>
                <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:border-orange-500 cursor-pointer">
                  <Camera className="mx-auto text-gray-400 mb-2" size={48} />
                  <p className="text-gray-500">Click to take photo or upload</p>
                  <p className="text-xs text-gray-400 mt-1">Before & After collection</p>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">QR Verification</label>
                <button className="w-full p-4 border-2 border-dashed border-gray-300 rounded-xl flex items-center justify-center gap-2 hover:border-orange-500">
                  <QrCode className="text-gray-400" size={24} />
                  <span className="text-gray-500">Scan Bin QR Code</span>
                </button>
              </div>

              <div className="p-4 bg-gray-50 rounded-xl">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-600">Geo-tag Verification</span>
                  <span className="text-emerald-600 text-sm font-medium">✓ Location Matched</span>
                </div>
                <p className="text-xs text-gray-500">19.0728° N, 72.8826° E</p>
              </div>

              <button className="w-full py-4 bg-orange-500 text-white rounded-xl font-semibold flex items-center justify-center gap-2">
                <Upload size={20} />
                Submit Proof
              </button>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h3 className="font-bold text-gray-800 mb-4">Recent Submissions</h3>
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl">
                  <div className="w-16 h-16 bg-gray-200 rounded-lg flex items-center justify-center">
                    <Camera className="text-gray-400" size={24} />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-gray-800">EcoBin Central Park</p>
                    <p className="text-xs text-gray-500">Dec 20, 2024 • 10:30 AM</p>
                  </div>
                  <span className="px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-xs font-medium">
                    Verified
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (page === 'shift') {
    const shifts = [
      { day: 'Today', time: '6:00 AM - 2:00 PM', status: 'active' },
      { day: 'Tomorrow', time: '6:00 AM - 2:00 PM', status: 'scheduled' },
      { day: 'Dec 22', time: 'Day Off', status: 'off' },
      { day: 'Dec 23', time: '2:00 PM - 10:00 PM', status: 'scheduled' },
    ];

    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Shift Management</h1>
            <p className="text-gray-500">View and manage your work schedule</p>
          </div>
          <button className="px-4 py-2 bg-orange-500 text-white rounded-xl flex items-center gap-2">
            <Calendar size={18} /> Request Change
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h3 className="font-bold text-gray-800 mb-4">Upcoming Shifts</h3>
            <div className="space-y-4">
              {shifts.map((shift, i) => (
                <div key={i} className={`p-4 rounded-xl flex items-center justify-between ${
                  shift.status === 'active' ? 'bg-orange-50 border-2 border-orange-500' :
                  shift.status === 'off' ? 'bg-gray-50' :
                  'bg-gray-50'
                }`}>
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                      shift.status === 'active' ? 'bg-orange-500' : 'bg-gray-200'
                    }`}>
                      {shift.time.includes('AM') ? (
                        <Sun className={shift.status === 'active' ? 'text-white' : 'text-gray-500'} size={24} />
                      ) : shift.status === 'off' ? (
                        <Pause className="text-gray-500" size={24} />
                      ) : (
                        <Moon className="text-gray-500" size={24} />
                      )}
                    </div>
                    <div>
                      <p className="font-bold text-gray-800">{shift.day}</p>
                      <p className={`text-sm ${shift.status === 'off' ? 'text-gray-400' : 'text-gray-600'}`}>
                        {shift.time}
                      </p>
                    </div>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${
                    shift.status === 'active' ? 'bg-orange-100 text-orange-700' :
                    shift.status === 'off' ? 'bg-gray-100 text-gray-500' :
                    'bg-blue-100 text-blue-700'
                  }`}>
                    {shift.status}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h3 className="font-bold text-gray-800 mb-4">Shift Stats</h3>
            <div className="space-y-4">
              <div className="p-4 bg-emerald-50 rounded-xl">
                <p className="text-sm text-emerald-600">This Week</p>
                <p className="text-2xl font-bold text-gray-800">40 hrs</p>
              </div>
              <div className="p-4 bg-blue-50 rounded-xl">
                <p className="text-sm text-blue-600">This Month</p>
                <p className="text-2xl font-bold text-gray-800">168 hrs</p>
              </div>
              <div className="p-4 bg-purple-50 rounded-xl">
                <p className="text-sm text-purple-600">Overtime</p>
                <p className="text-2xl font-bold text-gray-800">8 hrs</p>
              </div>
              <div className="p-4 bg-orange-50 rounded-xl">
                <p className="text-sm text-orange-600">Performance</p>
                <p className="text-2xl font-bold text-gray-800">94%</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return null;
}
