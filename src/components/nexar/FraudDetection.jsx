import React, { useState } from 'react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Shield, AlertTriangle, CheckCircle, Upload, Users, Trash2 } from 'lucide-react';
import { generateFraudDetectionData } from '../../data/nexarServicesData';

const FraudDetection = () => {
  const data = generateFraudDetectionData();
  const [showManageDrivers, setShowManageDrivers] = useState(false);
  const [showUploadData, setShowUploadData] = useState(false);
  const [selectedDriver, setSelectedDriver] = useState('John Smith');
  
  const [drivers, setDrivers] = useState([
    { id: 'D001', name: 'John Smith', vehicle: 'V-101' },
    { id: 'D002', name: 'Sarah Johnson', vehicle: 'V-102' },
    { id: 'D003', name: 'Mike Davis', vehicle: 'V-103' },
    { id: 'D004', name: 'Emily Chen', vehicle: 'V-101' },
    { id: 'D005', name: 'David Wilson', vehicle: 'V-102' }
  ]);

  const deleteDriver = (driverId) => {
    if (window.confirm('Are you sure you want to remove this driver?')) {
      setDrivers(drivers.filter(d => d.id !== driverId));
    }
  };

  const MetricCard = ({ title, value, subtitle, icon: Icon }) => (
    <div className="bg-white border border-purple-200 rounded-xl p-4 hover:shadow-md transition-all">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <h3 className="text-xs text-gray-600 font-semibold mb-2">{title}</h3>
          <div className="flex items-baseline gap-2">
            <div className="text-2xl font-bold text-gray-900">{value}</div>
            {subtitle && <span className="text-xs text-gray-600">{subtitle}</span>}
          </div>
        </div>
        <div className="p-2 rounded-lg bg-[#5b4b9d] text-white">
          <Icon className="w-4 h-4" />
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Compact Header */}
      <div className="bg-gradient-to-r from-purple-50 to-purple-100 border border-purple-200 rounded-xl p-5 shadow-lg">
        <div className="flex items-start justify-between gap-6">
          <div className="flex items-start gap-3 flex-1">
            <div className="p-2 bg-[#5b4b9d] rounded-lg">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">Claims Fraud Pattern Detection</h1>
              <p className="text-xs text-gray-600 mt-1.5 max-w-2xl">
                Detects staged/exaggerated crash behavior using behavioral patterns and video validation. Reduces false claim costs and improves SIU investigation efficiency.
              </p>
            </div>
          </div>

          <div className="flex flex-col items-end gap-3">
            <div className="flex items-center gap-3">
              <span className="px-3 py-1 bg-[#5b4b9d] text-white text-xs font-semibold rounded-full">AVAILABLE</span>
              <span className="text-sm font-semibold text-gray-700">$X/claim</span>
            </div>
            
            <div className="flex gap-2">
              <button
                onClick={() => { setShowManageDrivers(!showManageDrivers); setShowUploadData(false); }}
                className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-semibold transition-all ${showManageDrivers ? 'bg-[#5b4b9d] text-white' : 'bg-white border border-purple-300 text-[#5b4b9d] hover:bg-purple-50'}`}
              >
                <Users className="w-4 h-4" />
                Manage Drivers
              </button>
              <button
                onClick={() => { setShowUploadData(!showUploadData); setShowManageDrivers(false); }}
                className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-semibold transition-all ${showUploadData ? 'bg-[#5b4b9d] text-white' : 'bg-white border border-purple-300 text-[#5b4b9d] hover:bg-purple-50'}`}
              >
                <Upload className="w-4 h-4" />
                Upload Claim Data
              </button>
            </div>
          </div>
        </div>

        {showManageDrivers && (
          <div className="mt-4 p-4 bg-white rounded-lg border border-purple-200">
            <h4 className="text-sm font-semibold text-gray-900 mb-3">Manage Fleet Drivers</h4>
            <div className="space-y-2">
              {drivers.map((driver) => (
                <div key={driver.id} className="flex items-center justify-between p-2 bg-gray-50 rounded border border-gray-200 group hover:border-red-300 transition-colors">
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-medium text-gray-900">{driver.name}</span>
                    <span className="text-xs text-gray-600">Vehicle: {driver.vehicle}</span>
                  </div>
                  <button onClick={() => deleteDriver(driver.id)} className="opacity-0 group-hover:opacity-100 p-1 hover:bg-red-100 rounded">
                    <Trash2 className="w-4 h-4 text-red-600" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {showUploadData && (
          <div className="mt-4 p-4 bg-white rounded-lg border border-purple-200">
            <h4 className="text-sm font-semibold text-gray-900 mb-3">Upload Claim Data for Fraud Analysis</h4>
            <div className="p-3 border border-gray-200 rounded-lg">
              <div className="grid grid-cols-2 gap-2">
                <select value={selectedDriver} onChange={(e) => setSelectedDriver(e.target.value)} className="px-3 py-2 border border-gray-300 rounded text-xs">
                  {drivers.map(d => (<option key={d.id}>{d.name}</option>))}
                </select>
                <label className="flex items-center justify-center gap-2 px-3 py-2 border border-purple-300 rounded hover:bg-purple-50 cursor-pointer">
                  <Upload className="w-3 h-3 text-[#5b4b9d]" />
                  <span className="text-xs font-medium text-[#5b4b9d]">Upload Claim/Video</span>
                  <input type="file" className="hidden" accept=".mp4,.csv,.json,.pdf" />
                </label>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard title="Fraud Alerts" value={data.summary.fraudAlerts} subtitle="active" icon={AlertTriangle} />
        <MetricCard title="Claims Reviewed" value={data.summary.claimsReviewed} subtitle="this month" icon={CheckCircle} />
        <MetricCard title="Potential Fraud Blocked" value={`$${data.summary.potentialFraudBlocked.toLocaleString()}`} subtitle="saved" icon={Shield} />
        <MetricCard title="Detection Accuracy" value={`${data.summary.detectionAccuracy}%`} subtitle="confidence" icon={CheckCircle} />
      </div>

      {data.summary.fraudAlerts === 0 && (
        <div className="bg-green-50 border border-purple-200 rounded-xl p-6">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-[#5b4b9d] rounded-full">
              <CheckCircle className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-green-900">No Active Fraud Alerts</h3>
              <p className="text-sm text-[#5b4b9d] mt-1">
                Great news! All recent claims have passed fraud screening. Your fleet shows no suspicious claim patterns.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Reviewed Claims */}
      <div className="bg-white border border-purple-200 rounded-xl p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Recently Reviewed Claims</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 text-xs font-semibold text-gray-600 uppercase">Claim ID</th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-gray-600 uppercase">Date</th>
                <th className="text-center py-3 px-4 text-xs font-semibold text-gray-600 uppercase">Fraud Score</th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-gray-600 uppercase">Status</th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-gray-600 uppercase">Indicators</th>
              </tr>
            </thead>
            <tbody>
              {data.reviewedClaims.map((claim, index) => (
                <tr key={index} className="border-b border-gray-100 hover:bg-purple-50 transition-colors">
                  <td className="py-3 px-4 font-medium text-gray-900">{claim.claimId}</td>
                  <td className="py-3 px-4 text-sm text-gray-700">{claim.date}</td>
                  <td className="py-3 px-4 text-center">
                    <div className="flex items-center justify-center gap-2">
                      <div className="w-16 h-2 rounded-full bg-gray-200 overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-green-500 via-yellow-500 to-red-500" style={{ width: `${claim.fraudScore}%` }} />
                      </div>
                      <span className="text-sm font-bold">{claim.fraudScore}%</span>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <span className="inline-block px-3 py-1 text-xs font-semibold rounded-full border bg-green-100 text-[#5b4b9d] border-purple-300">
                      {claim.status}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-700">{claim.indicators}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white border border-purple-200 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Fraud Pattern Types (Historical)</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={data.historicalFraudPatterns}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="pattern" stroke="#6b7280" style={{ fontSize: '10px' }} angle={-15} textAnchor="end" height={80} />
              <YAxis stroke="#6b7280" style={{ fontSize: '11px' }} />
              <Tooltip />
              <Bar dataKey="count" fill="#10b981" radius={[4, 4, 0, 0]} name="Detected Cases" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white border border-purple-200 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Fraud Alert Trend</h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={data.fraudTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="date" stroke="#6b7280" style={{ fontSize: '11px' }} />
              <YAxis stroke="#6b7280" style={{ fontSize: '11px' }} />
              <Tooltip />
              <Legend wrapperStyle={{ fontSize: '11px' }} />
              <Line type="monotone" dataKey="alerts" stroke="#10b981" strokeWidth={2} name="Fraud Alerts" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default FraudDetection;
