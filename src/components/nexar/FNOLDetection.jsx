import React, { useState } from 'react';
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { AlertTriangle, Clock, Upload, CheckCircle, Users, Trash2, Download } from 'lucide-react';
import { generateFNOLData } from '../../data/nexarServicesData';

const FNOLDetection = () => {
  const data = generateFNOLData();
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

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'Critical':
        return 'bg-red-100 text-red-700 border-red-300';
      case 'High':
        return 'bg-orange-100 text-orange-700 border-orange-300';
      case 'Medium':
        return 'bg-yellow-100 text-yellow-700 border-yellow-300';
      case 'Low':
        return 'bg-green-100 text-[#5b4b9d] border-purple-300';
      default:
        return 'bg-gray-100 text-gray-700 border-gray-300';
    }
  };

  const getStatusColor = (status) => {
    if (status.includes('Review')) return 'bg-yellow-100 text-yellow-700 border-yellow-300';
    if (status.includes('Closed')) return 'bg-green-100 text-[#5b4b9d] border-purple-300';
    return 'bg-blue-100 text-blue-700 border-blue-300';
  };

  const COLORS = ['#6b7280', '#ef4444', '#f59e0b', '#10b981'];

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
              <AlertTriangle className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">FNOL & Collision Event Detection</h1>
              <p className="text-xs text-gray-600 mt-1.5 max-w-2xl">
                Identifies probable collisions using motion signatures and video validation. Enables faster claims processing with automatic severity classification.
              </p>
            </div>
          </div>

          <div className="flex flex-col items-end gap-3">
            <div className="flex items-center gap-3">
              <span className="px-3 py-1 bg-[#5b4b9d] text-white text-xs font-semibold rounded-full">ACTIVE</span>
              <span className="text-sm font-semibold text-gray-700">$X/event</span>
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
                Upload Event Data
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
            <h4 className="text-sm font-semibold text-gray-900 mb-3">Upload Telematics or Video for Collision Detection</h4>
            <div className="p-3 border border-gray-200 rounded-lg">
              <div className="grid grid-cols-2 gap-2">
                <select value={selectedDriver} onChange={(e) => setSelectedDriver(e.target.value)} className="px-3 py-2 border border-gray-300 rounded text-xs">
                  {drivers.map(d => (<option key={d.id}>{d.name}</option>))}
                </select>
                <label className="flex items-center justify-center gap-2 px-3 py-2 border border-purple-300 rounded hover:bg-purple-50 cursor-pointer">
                  <Upload className="w-3 h-3 text-[#5b4b9d]" />
                  <span className="text-xs font-medium text-[#5b4b9d]">Upload Video/CSV</span>
                  <input type="file" className="hidden" accept=".mp4,.avi,.csv,.json" />
                </label>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard title="FNOL Events This Month" value={data.summary.fnolEventsThisMonth} subtitle="events" icon={AlertTriangle} />
        <MetricCard title="Avg Detection Time" value={`${data.summary.avgDetectionTime} min`} subtitle="response" icon={Clock} />
        <MetricCard title="False Positive Rate" value={`${data.summary.falsePositiveRate}%`} subtitle="accuracy" icon={CheckCircle} />
        <MetricCard title="Avg Severity" value={data.summary.avgSeverity} icon={AlertTriangle} />
      </div>

      {/* Recent FNOL Events */}
      <div className="bg-white border border-purple-200 rounded-xl p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent FNOL Events</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 text-xs font-semibold text-gray-600 uppercase">Event ID</th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-gray-600 uppercase">Date/Time</th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-gray-600 uppercase">Vehicle</th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-gray-600 uppercase">Driver</th>
                <th className="text-center py-3 px-4 text-xs font-semibold text-gray-600 uppercase">Severity</th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-gray-600 uppercase">Location</th>
                <th className="text-center py-3 px-4 text-xs font-semibold text-gray-600 uppercase">Status</th>
                <th className="text-center py-3 px-4 text-xs font-semibold text-gray-600 uppercase">Response Time</th>
              </tr>
            </thead>
            <tbody>
              {data.recentFNOLEvents.map((event, index) => (
                <tr key={index} className="border-b border-gray-100 hover:bg-purple-50 transition-colors">
                  <td className="py-3 px-4 font-medium text-gray-900">{event.eventId}</td>
                  <td className="py-3 px-4 text-sm text-gray-700">{event.dateTime}</td>
                  <td className="py-3 px-4 text-sm text-gray-700">{event.vehicle}</td>
                  <td className="py-3 px-4 text-sm text-gray-700">{event.driver}</td>
                  <td className="py-3 px-4 text-center">
                    <span className={`inline-block px-3 py-1 text-xs font-semibold rounded-full border ${getSeverityColor(event.severity)}`}>
                      {event.severity}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-700">{event.location}</td>
                  <td className="py-3 px-4 text-center">
                    <span className={`inline-block px-3 py-1 text-xs font-semibold rounded-full border ${getStatusColor(event.status)}`}>
                      {event.status}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-center text-sm font-medium text-gray-900">{event.responseTime}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white border border-purple-200 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">FNOL Events Over Time</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={data.fnolOverTime}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="date" stroke="#6b7280" style={{ fontSize: '11px' }} />
              <YAxis stroke="#6b7280" style={{ fontSize: '11px' }} />
              <Tooltip />
              <Legend wrapperStyle={{ fontSize: '11px' }} />
              <Bar dataKey="critical" stackId="a" fill="#6b7280" name="Critical" />
              <Bar dataKey="high" stackId="a" fill="#ef4444" name="High" />
              <Bar dataKey="medium" stackId="a" fill="#f59e0b" name="Medium" />
              <Bar dataKey="low" stackId="a" fill="#10b981" name="Low" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white border border-purple-200 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Severity Distribution</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie data={data.severityDistribution} cx="50%" cy="50%" labelLine={false} label={({ category, percentage }) => percentage > 0 ? `${category}: ${percentage}%` : ''} outerRadius={80} fill="#8884d8" dataKey="count">
                {data.severityDistribution.map((entry, index) => (<Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default FNOLDetection;
