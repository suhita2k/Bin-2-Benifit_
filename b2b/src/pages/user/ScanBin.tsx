import { useState } from 'react';
import { useAuthStore } from '../../store/authStore';
import { mockBins } from '../../data/mockData';
import { QrCode, Camera, CheckCircle, MapPin, Trash2, Scale, Coins, X } from 'lucide-react';

export function ScanBin() {
  const { updateCredits } = useAuthStore();
  const [scanning, setScanning] = useState(false);
  const [scannedBin, setScannedBin] = useState<typeof mockBins[0] | null>(null);
  const [step, setStep] = useState<'scan' | 'details' | 'confirm' | 'success'>('scan');
  const [wasteData, setWasteData] = useState({
    type: 'plastic',
    weight: 0,
  });

  const wasteTypes = [
    { id: 'plastic', name: 'Plastic', credits: 10, icon: '♻️' },
    { id: 'paper', name: 'Paper', credits: 8, icon: '📄' },
    { id: 'glass', name: 'Glass', credits: 12, icon: '🫙' },
    { id: 'metal', name: 'Metal', credits: 15, icon: '🥫' },
    { id: 'organic', name: 'Organic', credits: 5, icon: '🍂' },
    { id: 'ewaste', name: 'E-Waste', credits: 20, icon: '🔌' },
  ];

  const handleScan = () => {
    setScanning(true);
    // Simulate QR scan
    setTimeout(() => {
      const randomBin = mockBins[Math.floor(Math.random() * mockBins.length)];
      setScannedBin(randomBin);
      setScanning(false);
      setStep('details');
    }, 2000);
  };

  const handleSubmit = () => {
    setStep('confirm');
  };

  const handleConfirm = () => {
    const selectedType = wasteTypes.find(w => w.id === wasteData.type);
    const credits = Math.floor((selectedType?.credits || 10) * wasteData.weight);
    updateCredits(credits);
    setStep('success');
  };

  const handleReset = () => {
    setScannedBin(null);
    setStep('scan');
    setWasteData({ type: 'plastic', weight: 0 });
  };

  const selectedType = wasteTypes.find(w => w.id === wasteData.type);
  const earnedCredits = Math.floor((selectedType?.credits || 10) * wasteData.weight);

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-2xl font-bold text-gray-800">Scan EcoBin</h1>
        <p className="text-gray-500 mt-1">Scan the QR code on the bin to start recycling</p>
      </div>

      {/* Progress Steps */}
      <div className="flex items-center justify-center gap-2">
        {['scan', 'details', 'confirm', 'success'].map((s, i) => (
          <div key={s} className="flex items-center">
            <div className={`
              w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold
              ${step === s || ['scan', 'details', 'confirm', 'success'].indexOf(step) > i
                ? 'bg-emerald-500 text-white' 
                : 'bg-gray-200 text-gray-500'
              }
            `}>
              {i + 1}
            </div>
            {i < 3 && (
              <div className={`w-12 h-1 mx-1 ${
                ['scan', 'details', 'confirm', 'success'].indexOf(step) > i 
                  ? 'bg-emerald-500' 
                  : 'bg-gray-200'
              }`}></div>
            )}
          </div>
        ))}
      </div>

      {/* Step Content */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
        {step === 'scan' && (
          <div className="text-center py-8">
            <div className="w-64 h-64 mx-auto bg-gray-100 rounded-2xl flex items-center justify-center mb-6 relative overflow-hidden">
              {scanning ? (
                <div className="absolute inset-0 bg-gradient-to-b from-emerald-500/20 to-transparent animate-pulse">
                  <div className="absolute top-0 left-0 right-0 h-1 bg-emerald-500 animate-scan"></div>
                </div>
              ) : (
                <QrCode className="text-gray-300" size={80} />
              )}
              {scanning && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-16 h-16 border-4 border-emerald-500 rounded-xl animate-pulse"></div>
                </div>
              )}
            </div>
            <button
              onClick={handleScan}
              disabled={scanning}
              className="px-8 py-4 bg-gradient-to-r from-emerald-500 to-green-600 text-white font-semibold rounded-xl flex items-center gap-2 mx-auto hover:shadow-lg transition-all disabled:opacity-50"
            >
              <Camera size={20} />
              {scanning ? 'Scanning...' : 'Scan QR Code'}
            </button>
            <p className="text-sm text-gray-500 mt-4">
              Point your camera at the QR code on the EcoBin
            </p>
          </div>
        )}

        {step === 'details' && scannedBin && (
          <div className="space-y-6">
            {/* Bin Info */}
            <div className="flex items-start gap-4 p-4 bg-emerald-50 rounded-xl">
              <div className="w-12 h-12 bg-emerald-500 rounded-xl flex items-center justify-center">
                <Trash2 className="text-white" size={24} />
              </div>
              <div>
                <h3 className="font-bold text-gray-800">{scannedBin.name}</h3>
                <p className="text-sm text-gray-500 flex items-center gap-1">
                  <MapPin size={14} /> {scannedBin.location.address}
                </p>
                <span className={`inline-block mt-2 px-2 py-1 text-xs font-medium rounded-full ${
                  scannedBin.status === 'active' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
                }`}>
                  {scannedBin.wasteType.charAt(0).toUpperCase() + scannedBin.wasteType.slice(1)} Bin
                </span>
              </div>
            </div>

            {/* Waste Type Selection */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-3">Select Waste Type</label>
              <div className="grid grid-cols-3 gap-3">
                {wasteTypes.map((type) => (
                  <button
                    key={type.id}
                    onClick={() => setWasteData({ ...wasteData, type: type.id })}
                    className={`p-4 rounded-xl text-center transition-all ${
                      wasteData.type === type.id
                        ? 'bg-emerald-500 text-white shadow-lg'
                        : 'bg-gray-50 hover:bg-gray-100'
                    }`}
                  >
                    <span className="text-2xl">{type.icon}</span>
                    <p className="text-sm font-medium mt-1">{type.name}</p>
                    <p className={`text-xs ${wasteData.type === type.id ? 'text-emerald-100' : 'text-gray-400'}`}>
                      {type.credits}/kg
                    </p>
                  </button>
                ))}
              </div>
            </div>

            {/* Weight Input */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-3">
                <Scale className="inline mr-2" size={16} />
                Enter Weight (kg)
              </label>
              <input
                type="number"
                min="0.1"
                max="50"
                step="0.1"
                value={wasteData.weight || ''}
                onChange={(e) => setWasteData({ ...wasteData, weight: parseFloat(e.target.value) || 0 })}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none text-2xl font-bold text-center"
                placeholder="0.0"
              />
            </div>

            {/* Estimated Credits */}
            <div className="p-4 bg-gradient-to-r from-emerald-50 to-green-50 rounded-xl">
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Estimated Credits</span>
                <span className="text-2xl font-bold text-emerald-600">
                  {earnedCredits} 🌿
                </span>
              </div>
            </div>

            <button
              onClick={handleSubmit}
              disabled={wasteData.weight <= 0}
              className="w-full py-4 bg-gradient-to-r from-emerald-500 to-green-600 text-white font-semibold rounded-xl hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Continue
            </button>
          </div>
        )}

        {step === 'confirm' && scannedBin && (
          <div className="space-y-6 text-center">
            <h3 className="text-xl font-bold text-gray-800">Confirm Submission</h3>
            
            <div className="p-6 bg-gray-50 rounded-xl space-y-4">
              <div className="flex justify-between">
                <span className="text-gray-500">Bin Location</span>
                <span className="font-medium">{scannedBin.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Waste Type</span>
                <span className="font-medium">{selectedType?.icon} {selectedType?.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Weight</span>
                <span className="font-medium">{wasteData.weight} kg</span>
              </div>
              <div className="pt-4 border-t">
                <div className="flex justify-between items-center">
                  <span className="text-gray-700 font-semibold">You will earn</span>
                  <span className="text-2xl font-bold text-emerald-600">{earnedCredits} 🌿</span>
                </div>
              </div>
            </div>

            <div className="flex gap-4">
              <button
                onClick={() => setStep('details')}
                className="flex-1 py-3 border-2 border-gray-200 text-gray-600 font-semibold rounded-xl hover:bg-gray-50 transition-all"
              >
                Go Back
              </button>
              <button
                onClick={handleConfirm}
                className="flex-1 py-3 bg-gradient-to-r from-emerald-500 to-green-600 text-white font-semibold rounded-xl hover:shadow-lg transition-all flex items-center justify-center gap-2"
              >
                <Coins size={18} />
                Confirm
              </button>
            </div>
          </div>
        )}

        {step === 'success' && (
          <div className="text-center py-8">
            <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="text-emerald-500" size={48} />
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-2">Success! 🎉</h3>
            <p className="text-gray-500 mb-4">Your waste has been submitted and credits added</p>
            
            <div className="p-6 bg-gradient-to-r from-emerald-50 to-green-50 rounded-xl mb-6">
              <p className="text-4xl font-bold text-emerald-600">+{earnedCredits} 🌿</p>
              <p className="text-sm text-emerald-700">Credits added to your wallet</p>
            </div>

            <div className="p-4 bg-blue-50 rounded-xl mb-6">
              <p className="text-sm text-blue-700">
                🌍 You saved approximately <strong>{(wasteData.weight * 2.5).toFixed(1)}kg</strong> of CO₂ emissions!
              </p>
            </div>

            <button
              onClick={handleReset}
              className="px-8 py-3 bg-gradient-to-r from-emerald-500 to-green-600 text-white font-semibold rounded-xl hover:shadow-lg transition-all"
            >
              Scan Another Bin
            </button>
          </div>
        )}
      </div>

      {/* Close button for mobile */}
      {step !== 'scan' && (
        <button
          onClick={handleReset}
          className="fixed top-4 right-4 lg:hidden w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center z-50"
        >
          <X size={20} />
        </button>
      )}

      <style>{`
        @keyframes scan {
          0% { transform: translateY(0); }
          100% { transform: translateY(256px); }
        }
        .animate-scan {
          animation: scan 2s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}
