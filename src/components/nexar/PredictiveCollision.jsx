import React, { useState } from 'react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { AlertTriangle, TrendingUp, Target, CheckCircle, Users, Upload, Trash2, Download } from 'lucide-react';
import { generatePredictiveCollisionData } from '../../data/nexarServicesData';

const PredictiveCollision = () => {
  const data = generatePredictiveCollisionData();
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

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'Critical':
        return 'bg-red-100 text-red-700 border-red-300';
      case 'Medium':
        return 'bg-yellow-100 text-[#5b4b9d] border-yellow-300';
      case 'Low':
        return 'bg-green-100 text-[#5b4b9d] border-green-300';
      default:
        return 'bg-gray-100 text-gray-700 border-gray-300';
    }
  };

  const MetricCard = ({ title, value, subtitle, icon: Icon }) => (
    <div className="bg-white border border-purple-200 rounded-xl p-4 hover:shadow-lg transition-all">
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

  const downloadCSV = () => {
    const headers = ['Driver', 'Collision Probability', 'Risk Factors', 'Recommended Action', 'Priority', 'Days to Likely Incident'];
    const csvData = data.collisionRiskQueue.map(d => [d.driver, d.collisionProbability, d.riskFactors, d.recommendedAction, d.priority, d.daysUntilLikelyIncident]);
    const csv = [headers, ...csvData].map(row => row.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `collision-predictions-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
  };

  return (
    <div className="space-y-6">
      {/* Compact Header */}
      <div className="bg-gradient-to-r from-purple-50 to-purple-100 border border-purple-200 rounded-xl p-5 shadow-lg">
        <div className="flex items-start justify-between gap-6">
          <div className="flex items-start gap-3 flex-1">
            <div className="p-2 bg-[#5b4b9d] rounded-lg">
              <Target className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">Predictive Collision Likelihood Modeling</h1>
              <p className="text-xs text-gray-600 mt-1.5 max-w-2xl">
                Machine-learning probability that a driver/vehicle will be involved in a crash soon. Enables proactive coaching and targeted training before incidents occur.
              </p>
            </div>
          </div>

          <div className="flex flex-col items-end gap-3">
            <div className="flex items-center gap-3">
              <span className="px-3 py-1 bg-[#5b4b9d] text-white text-xs font-semibold rounded-full">TRIAL</span>
              <span className="text-sm font-semibold text-gray-700">$X/vehicle/month</span>
            </div>
            
            <div className="flex gap-2">
              <button
                onClick={() => {
                  setShowManageDrivers(!showManageDrivers);
                  setShowUploadData(false);
                }}
                className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-semibold transition-all ${
                  showManageDrivers ? 'bg-[#5b4b9d] text-white' : 'bg-white border border-purple-300 text-[#5b4b9d] hover:bg-purple-50'
                }`}
              >
                <Users className="w-4 h-4" />
                Manage Drivers
              </button>
              <button
                onClick={() => {
                  setShowUploadData(!showUploadData);
                  setShowManageDrivers(false);
                }}
                className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-semibold transition-all ${
                  showUploadData ? 'bg-[#5b4b9d] text-white' : 'bg-white border border-purple-300 text-[#5b4b9d] hover:bg-purple-50'
                }`}
              >
                <Upload className="w-4 h-4" />
                Upload Data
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
            <h4 className="text-sm font-semibold text-gray-900 mb-3">Upload Telematics Data</h4>
            <div className="p-3 border border-gray-200 rounded-lg">
              <div className="grid grid-cols-2 gap-2">
                <select value={selectedDriver} onChange={(e) => setSelectedDriver(e.target.value)} className="px-3 py-2 border border-gray-300 rounded text-xs">
                  {drivers.map(d => (<option key={d.id}>{d.name}</option>))}
                </select>
                <label className="flex items-center justify-center gap-2 px-3 py-2 border border-purple-300 rounded hover:bg-[#5b4b9d]-50 cursor-pointer">
                  <Upload className="w-3 h-3 text-[#5b4b9d]" />
                  <span className="text-xs font-medium text-[#5b4b9d]">Upload CSV/JSON</span>
                  <input type="file" className="hidden" accept=".csv,.json" />
                </label>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard title="High Collision Risk Drivers" value={data.summary.highCollisionRiskDrivers} subtitle="drivers" icon={AlertTriangle} />
        <MetricCard title="Predictions This Month" value={data.summary.predictionsThisMonth} subtitle="predictions" icon={TrendingUp} />
        <MetricCard title="Incidents Prevented" value={data.summary.incidentsPrevented} subtitle="this month" icon={CheckCircle} />
        <MetricCard title="Model Accuracy" value={`${data.summary.modelAccuracy}%`} subtitle="confidence" icon={Target} />
      </div>

      {/* Collision Risk Priority Queue */}
      <div className="bg-white border border-purple-200 rounded-xl p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Collision Risk Priority Queue</h3>
          <button onClick={downloadCSV} className="flex items-center gap-2 px-4 py-2 bg-[#5b4b9d] text-white rounded-lg text-sm font-semibold hover:bg-[#6d5ba7]">
            <Download className="w-4 h-4" />
            Download CSV
          </button>
        </div>
        <p className="text-xs text-gray-600 mb-4">Drivers ranked by collision probability with recommended interventions</p>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 text-xs font-semibold text-gray-600 uppercase">Driver</th>
                <th className="text-center py-3 px-4 text-xs font-semibold text-gray-600 uppercase">Collision Probability</th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-gray-600 uppercase">Risk Factors</th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-gray-600 uppercase">Recommended Action</th>
                <th className="text-center py-3 px-4 text-xs font-semibold text-gray-600 uppercase">Priority</th>
                <th className="text-center py-3 px-4 text-xs font-semibold text-gray-600 uppercase">Days to Likely Incident</th>
              </tr>
            </thead>
            <tbody>
              {data.collisionRiskQueue.map((driver, index) => (
                <tr key={index} className="border-b border-gray-100 hover:bg-[#5b4b9d]-50 transition-colors">
                  <td className="py-3 px-4 font-medium text-gray-900">{driver.driver}</td>
                  <td className="py-3 px-4 text-center">
                    <div className="flex items-center justify-center gap-2">
                      <div className="w-16 h-2 rounded-full bg-gray-200 overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-green-500 via-yellow-500 to-red-500" style={{ width: `${driver.collisionProbability}%` }} />
                      </div>
                      <span className="text-sm font-bold">{driver.collisionProbability}%</span>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-700">{driver.riskFactors}</td>
                  <td className="py-3 px-4 text-sm text-gray-900">{driver.recommendedAction}</td>
                  <td className="py-3 px-4 text-center">
                    <span className={`inline-block px-3 py-1 text-xs font-semibold rounded-full border ${getPriorityColor(driver.priority)}`}>
                      {driver.priority}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-center text-gray-900 font-medium">{driver.daysUntilLikelyIncident}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white border border-purple-200 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Model Confidence Over Time</h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={data.predictionTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="date" stroke="#6b7280" style={{ fontSize: '11px' }} />
              <YAxis stroke="#6b7280" style={{ fontSize: '11px' }} domain={[75, 95]} />
              <Tooltip />
              <Legend wrapperStyle={{ fontSize: '11px' }} />
              <Line type="monotone" dataKey="confidence" stroke="#3b82f6" strokeWidth={2} name="Model Confidence %" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white border border-purple-200 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Intervention Effectiveness</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={data.interventionEffectiveness}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="category" stroke="#6b7280" style={{ fontSize: '11px' }} />
              <YAxis stroke="#6b7280" style={{ fontSize: '11px' }} />
              <Tooltip />
              <Bar dataKey="incidents" fill="#3b82f6" radius={[4, 4, 0, 0]} name="Incidents" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default PredictiveCollision;
