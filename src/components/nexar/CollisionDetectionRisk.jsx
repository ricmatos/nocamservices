import React, { useState } from 'react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { AlertTriangle, TrendingUp, Target, Users, Upload, Trash2, HelpCircle, Download, Video } from 'lucide-react';

const CollisionDetectionRisk = () => {
  const [showDataSourcesHelp, setShowDataSourcesHelp] = useState(false);
  const [showManageDrivers, setShowManageDrivers] = useState(false);
  const [showUploadData, setShowUploadData] = useState(false);
  const [selectedDriver, setSelectedDriver] = useState('John Smith');
  
  // Filters for events table
  const [eventDriverFilter, setEventDriverFilter] = useState('All Drivers');
  const [eventTimeFilter, setEventTimeFilter] = useState('All Time');
  
  // Filters for driver risk table (same as events table)
  const [driverRiskDriverFilter, setDriverRiskDriverFilter] = useState('All Drivers');
  const [driverRiskTimeFilter, setDriverRiskTimeFilter] = useState('All Time');
  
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

  // Detected Events Data
  const detectedEvents = [
    { id: 'E001', driver: 'John Smith', vehicle: 'V-101', eventType: 'Hard Braking', timestamp: '2024-10-22 14:23', speed: '68 mph', gForce: '-0.9g', eventRisk: 72, weatherRisk: 65, timeRisk: 85, roadTypeRisk: 70, overallRisk: 75, weather: 'Rain', hour: 17, roadType: 'Highway', videoAvailable: true },
    { id: 'E002', driver: 'John Smith', vehicle: 'V-101', eventType: 'Collision Detected', timestamp: '2024-10-21 16:45', speed: '52 mph', gForce: '-1.2g', eventRisk: 95, weatherRisk: 58, timeRisk: 80, roadTypeRisk: 75, overallRisk: 88, weather: 'Clear', hour: 16, roadType: 'Interstate', videoAvailable: true },
    { id: 'E003', driver: 'Sarah Johnson', vehicle: 'V-102', eventType: 'Sharp Cornering', timestamp: '2024-10-22 09:12', speed: '45 mph', gForce: '0.9g', eventRisk: 68, weatherRisk: 52, timeRisk: 72, roadTypeRisk: 55, overallRisk: 65, weather: 'Clear', hour: 9, roadType: 'Urban Street', videoAvailable: false },
    { id: 'E004', driver: 'John Smith', vehicle: 'V-101', eventType: 'Harsh Acceleration', timestamp: '2024-10-20 08:33', speed: '45 mph', gForce: '0.6g', eventRisk: 58, weatherRisk: 48, timeRisk: 68, roadTypeRisk: 50, overallRisk: 58, weather: 'Clear', hour: 8, roadType: 'Residential', videoAvailable: false },
    { id: 'E005', driver: 'David Wilson', vehicle: 'V-102', eventType: 'Near Miss', timestamp: '2024-10-19 18:55', speed: '58 mph', gForce: '-0.8g', eventRisk: 78, weatherRisk: 85, timeRisk: 88, roadTypeRisk: 72, overallRisk: 82, weather: 'Fog', hour: 18, roadType: 'Highway', videoAvailable: true },
    { id: 'E006', driver: 'Mike Davis', vehicle: 'V-103', eventType: 'Hard Braking', timestamp: '2024-10-18 12:44', speed: '35 mph', gForce: '-0.7g', eventRisk: 52, weatherRisk: 45, timeRisk: 55, roadTypeRisk: 48, overallRisk: 52, weather: 'Clear', hour: 12, roadType: 'Urban Street', videoAvailable: true }
  ];

  // Driver Collision Risk Summary
  const driverCollisionRisk = [
    { driver: 'John Smith', totalEvents: 12, collisionProbability: 78, criticalEvents: 3, avgEventRisk: 72, daysToLikelyIncident: 7, riskTrend: 'Increasing', priority: 'Critical' },
    { driver: 'Sarah Johnson', totalEvents: 6, collisionProbability: 42, criticalEvents: 0, avgEventRisk: 58, daysToLikelyIncident: 18, riskTrend: 'Stable', priority: 'Medium' },
    { driver: 'David Wilson', totalEvents: 8, collisionProbability: 38, criticalEvents: 1, avgEventRisk: 62, daysToLikelyIncident: 22, riskTrend: 'Decreasing', priority: 'Medium' },
    { driver: 'Mike Davis', totalEvents: 4, collisionProbability: 22, criticalEvents: 0, avgEventRisk: 48, daysToLikelyIncident: 45, riskTrend: 'Stable', priority: 'Low' },
    { driver: 'Emily Chen', totalEvents: 2, collisionProbability: 12, criticalEvents: 0, avgEventRisk: 35, daysToLikelyIncident: 90, riskTrend: 'Stable', priority: 'Low' }
  ];

  const getPriorityColor = (priority) => {
    if (priority === 'Critical') return 'bg-red-100 text-red-700 border-red-300';
    if (priority === 'Medium') return 'bg-yellow-100 text-yellow-700 border-yellow-300';
    return 'bg-green-100 text-green-700 border-green-300';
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

  const getFilteredEvents = () => {
    let filtered = detectedEvents;
    
    if (eventDriverFilter !== 'All Drivers') {
      filtered = filtered.filter(e => e.driver === eventDriverFilter);
    }
    
    // Time filter would filter by event timestamp
    // For now showing all regardless of time selection
    
    return filtered;
  };

  const getFilteredDriverRisk = () => {
    let filtered = driverCollisionRisk;
    
    if (driverRiskDriverFilter !== 'All Drivers') {
      filtered = filtered.filter(d => d.driver === driverRiskDriverFilter);
    }
    
    // Time filter would filter by event occurrence time
    // For now showing all regardless of time selection
    
    return filtered;
  };

  const downloadEventsCSV = () => {
    const filtered = getFilteredEvents();
    const headers = ['Event ID', 'Driver', 'Vehicle', 'Event Type', 'Timestamp', 'Speed', 'G-Force', 'Overall Risk', 'Weather Risk', 'Time Risk', 'Road Type Risk', 'Weather', 'Hour', 'Road Type', 'Video'];
    const csvData = filtered.map(e => [e.id, e.driver, e.vehicle, e.eventType, e.timestamp, e.speed, e.gForce, e.overallRisk, e.weatherRisk, e.timeRisk, e.roadTypeRisk, e.weather, e.hour, e.roadType, e.videoAvailable ? 'Yes' : 'No']);
    const csv = [headers, ...csvData].map(row => row.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `collision-detection-events-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
  };

  const downloadDriverRiskCSV = () => {
    const filtered = getFilteredDriverRisk();
    const headers = ['Driver', 'Total Events', 'Collision Probability', 'Critical Events', 'Avg Event Risk', 'Days to Likely Incident', 'Risk Trend', 'Priority'];
    const csvData = filtered.map(d => [d.driver, d.totalEvents, d.collisionProbability, d.criticalEvents, d.avgEventRisk, d.daysToLikelyIncident, d.riskTrend, d.priority]);
    const csv = [headers, ...csvData].map(row => row.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `driver-collision-risk-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
  };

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
              <h1 className="text-xl font-bold text-gray-900">FNOL Detection & Collision Risk</h1>
              <p className="text-sm text-gray-600 mt-1.5 max-w-3xl leading-tight">
                Detects collision, near-miss, and risky driving events from telematics (braking, acceleration, cornering) with optional video validation. Analyzes event risk across multiple dimensions (weather, time of day, road type) using Nexar's aggregated data. Assigns collision probability to each driver for proactive intervention.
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
                onClick={() => setShowDataSourcesHelp(!showDataSourcesHelp)}
                className={`flex items-center gap-1 px-3 py-2 rounded-lg text-xs font-semibold transition-all ${
                  showDataSourcesHelp ? 'bg-[#5b4b9d] text-white' : 'bg-white border border-purple-300 text-[#5b4b9d] hover:bg-purple-50'
                }`}
                title="Data Sources & Setup Info"
              >
                <HelpCircle className="w-4 h-4" />
              </button>
              <button
                onClick={() => setShowManageDrivers(!showManageDrivers)}
                className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-semibold transition-all ${
                  showManageDrivers ? 'bg-[#5b4b9d] text-white' : 'bg-white border border-purple-300 text-[#5b4b9d] hover:bg-purple-50'
                }`}
              >
                <Users className="w-4 h-4" />
                Manage Drivers
              </button>
              <button
                onClick={() => setShowUploadData(!showUploadData)}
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

        {/* Data Sources Help */}
        {showDataSourcesHelp && (
          <div className="mt-4 p-4 bg-white rounded-lg border border-purple-200">
            <h4 className="text-sm font-semibold text-gray-900 mb-3">Data Sources & Driver Association</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h5 className="text-xs font-semibold text-gray-800 mb-2">Where Data Comes From:</h5>
                <div className="space-y-1.5 text-xs text-gray-700">
                  <div className="flex items-start gap-2"><span className="text-[#5b4b9d]">•</span><span><strong>Telematics Data:</strong> Speed, GPS, acceleration, braking events (required)</span></div>
                  <div className="flex items-start gap-2"><span className="text-[#5b4b9d]">•</span><span><strong>Video Data (Optional):</strong> Dashcam footage for Nexar validation and verification</span></div>
                  <div className="flex items-start gap-2"><span className="text-[#5b4b9d]">•</span><span><strong>Contextual Data:</strong> Weather conditions, time of day, road type from Nexar network</span></div>
                </div>
              </div>
              <div>
                <h5 className="text-xs font-semibold text-gray-800 mb-2">How It Works:</h5>
                <div className="space-y-1.5 text-xs text-gray-700">
                  <div className="flex items-start gap-2"><span className="text-[#5b4b9d]">1.</span><span>Telematics detects events (braking, acceleration, cornering, collision)</span></div>
                  <div className="flex items-start gap-2"><span className="text-[#5b4b9d]">2.</span><span>Nexar analyzes event risk using aggregated data + contextual factors</span></div>
                  <div className="flex items-start gap-2"><span className="text-[#5b4b9d]">3.</span><span>Events attributed to driver via Vehicle ID matching</span></div>
                  <div className="flex items-start gap-2"><span className="text-[#5b4b9d]">4.</span><span>Driver collision probability calculated from event patterns</span></div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Manage Drivers */}
        {showManageDrivers && (
          <div className="mt-4 p-4 bg-white rounded-lg border border-purple-200">
            <h4 className="text-sm font-semibold text-gray-900 mb-3">Manage Fleet Drivers</h4>
            <div className="space-y-3">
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
              <div className="pt-3 border-t border-gray-200">
                <div className="grid grid-cols-3 gap-2">
                  <input type="text" placeholder="Driver Name" className="px-3 py-2 border border-gray-300 rounded text-xs" />
                  <select className="px-3 py-2 border border-gray-300 rounded text-xs">
                    <option>Assign Vehicle</option>
                    <option>V-101</option>
                    <option>V-102</option>
                    <option>V-103</option>
                  </select>
                  <button className="px-3 py-2 bg-[#5b4b9d] text-white rounded text-xs font-semibold hover:bg-[#6d5ba7]">
                    Add Driver
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Upload Data */}
        {showUploadData && (
          <div className="mt-4 p-4 bg-white rounded-lg border border-purple-200">
            <h4 className="text-sm font-semibold text-gray-900 mb-3">Upload Event Data</h4>
            <div className="space-y-3">
              <div className="p-3 border border-gray-200 rounded-lg">
                <h5 className="text-xs font-semibold text-gray-800 mb-2">Telematics Data (Required)</h5>
                <div className="grid grid-cols-2 gap-2">
                  <select value={selectedDriver} onChange={(e) => setSelectedDriver(e.target.value)} className="px-3 py-2 border border-gray-300 rounded text-xs">
                    {drivers.map(d => (<option key={d.id}>{d.name}</option>))}
                  </select>
                  <label className="flex items-center justify-center gap-2 px-3 py-2 border border-purple-300 rounded hover:bg-purple-50 cursor-pointer">
                    <Upload className="w-3 h-3 text-[#5b4b9d]" />
                    <span className="text-xs font-medium text-[#5b4b9d]">Upload Telematics CSV</span>
                    <input type="file" className="hidden" accept=".csv,.json" />
                  </label>
                </div>
              </div>
              <div className="p-3 border border-gray-200 rounded-lg">
                <h5 className="text-xs font-semibold text-gray-800 mb-2">Video Data (Optional - for Nexar Validation)</h5>
                <div className="grid grid-cols-2 gap-2">
                  <select value={selectedDriver} onChange={(e) => setSelectedDriver(e.target.value)} className="px-3 py-2 border border-gray-300 rounded text-xs">
                    {drivers.map(d => (<option key={d.id}>{d.name}</option>))}
                  </select>
                  <label className="flex items-center justify-center gap-2 px-3 py-2 border border-purple-300 rounded hover:bg-purple-50 cursor-pointer">
                    <Upload className="w-3 h-3 text-[#5b4b9d]" />
                    <span className="text-xs font-medium text-[#5b4b9d]">Upload Event Video</span>
                    <input type="file" className="hidden" accept=".mp4,.avi,.mov" />
                  </label>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard title="Events Detected This Month" value={detectedEvents.length} subtitle="events" icon={AlertTriangle} />
        <MetricCard title="High-Risk Drivers" value={driverCollisionRisk.filter(d => d.priority === 'Critical').length} subtitle="drivers" icon={Target} />
        <MetricCard title="Collision Events" value={detectedEvents.filter(e => e.eventType.includes('Collision')).length} subtitle="detected" icon={AlertTriangle} />
        <MetricCard title="Avg Event Risk Score" value={Math.round(detectedEvents.reduce((sum, e) => sum + e.overallRisk, 0) / detectedEvents.length)} subtitle="/100" icon={TrendingUp} />
      </div>

      {/* Detected Events with Risk Analysis */}
      <div className="bg-white border border-purple-200 rounded-xl p-6 shadow-lg">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Detected Events & Risk Analysis</h3>
            <p className="text-xs text-gray-600 mt-1">Events detected from telematics with multi-dimensional risk scoring using Nexar's aggregated data</p>
          </div>
          <div className="flex gap-2">
            <select
              value={eventDriverFilter}
              onChange={(e) => setEventDriverFilter(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg text-sm"
            >
              <option>All Drivers</option>
              {drivers.map(d => (<option key={d.id}>{d.name}</option>))}
            </select>
            <select
              value={eventTimeFilter}
              onChange={(e) => setEventTimeFilter(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg text-sm"
            >
              <option>All Time</option>
              <option>Last 7 Days</option>
              <option>Last 30 Days</option>
              <option>Last 3 Months</option>
              <option>This Year</option>
            </select>
            <button onClick={downloadEventsCSV} className="flex items-center gap-2 px-4 py-2 bg-[#5b4b9d] text-white rounded-lg text-sm font-semibold hover:bg-[#6d5ba7]">
              <Download className="w-4 h-4" />
              Download CSV
            </button>
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 text-xs font-semibold text-gray-600 uppercase">Driver</th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-gray-600 uppercase">Event Type</th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-gray-600 uppercase">Timestamp</th>
                <th className="text-center py-3 px-4 text-xs font-semibold text-gray-600 uppercase">Speed</th>
                <th className="text-center py-3 px-4 text-xs font-semibold text-gray-600 uppercase">G-Force</th>
                <th className="text-center py-3 px-4 text-xs font-semibold text-gray-600 uppercase">Event Risk</th>
                <th className="text-center py-3 px-4 text-xs font-semibold text-gray-600 uppercase">Weather Risk</th>
                <th className="text-center py-3 px-4 text-xs font-semibold text-gray-600 uppercase">Time Risk</th>
                <th className="text-center py-3 px-4 text-xs font-semibold text-gray-600 uppercase">Road Type Risk</th>
                <th className="text-center py-3 px-4 text-xs font-semibold text-gray-600 uppercase">Overall Risk</th>
                <th className="text-center py-3 px-4 text-xs font-semibold text-gray-600 uppercase">Context</th>
                <th className="text-center py-3 px-4 text-xs font-semibold text-gray-600 uppercase">Video</th>
              </tr>
            </thead>
            <tbody>
              {getFilteredEvents().map((event) => (
                <tr key={event.id} className="border-b border-gray-100 hover:bg-purple-50 transition-colors">
                  <td className="py-3 px-4 font-medium text-gray-900">{event.driver}</td>
                  <td className="py-3 px-4">
                    <span className={`inline-block px-2 py-1 text-xs font-semibold rounded ${
                      event.eventType.includes('Collision') ? 'bg-red-100 text-red-700' :
                      event.eventType.includes('Near Miss') ? 'bg-orange-100 text-orange-700' :
                      'bg-blue-100 text-blue-700'
                    }`}>
                      {event.eventType}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-700">{event.timestamp}</td>
                  <td className="py-3 px-4 text-center text-sm font-medium">{event.speed}</td>
                  <td className="py-3 px-4 text-center text-sm font-medium">{event.gForce}</td>
                  <td className="py-3 px-4 text-center">
                    <span className={`text-sm font-bold ${event.eventRisk > 70 ? 'text-red-600' : event.eventRisk > 50 ? 'text-yellow-600' : 'text-green-600'}`}>
                      {event.eventRisk}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-center">
                    <span className={`text-sm font-bold ${event.weatherRisk > 70 ? 'text-red-600' : event.weatherRisk > 50 ? 'text-yellow-600' : 'text-green-600'}`}>
                      {event.weatherRisk}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-center">
                    <span className={`text-sm font-bold ${event.timeRisk > 70 ? 'text-red-600' : event.timeRisk > 50 ? 'text-yellow-600' : 'text-green-600'}`}>
                      {event.timeRisk}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-center">
                    <span className={`text-sm font-bold ${event.roadTypeRisk > 70 ? 'text-red-600' : event.roadTypeRisk > 50 ? 'text-yellow-600' : 'text-green-600'}`}>
                      {event.roadTypeRisk}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-center">
                    <div className="flex items-center justify-center gap-2">
                      <div className="w-16 h-2 rounded-full bg-gray-200 overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-green-500 via-yellow-500 to-red-500" style={{ width: `${event.overallRisk}%` }} />
                      </div>
                      <span className="text-sm font-bold">{event.overallRisk}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-center text-xs text-gray-700">{event.weather} • {event.hour}:00 • {event.roadType}</td>
                  <td className="py-3 px-4 text-center">
                    {event.videoAvailable ? (
                      <span className="inline-flex items-center gap-1 px-2 py-1 bg-green-50 text-green-700 border border-green-300 rounded text-xs font-medium">
                        <Video className="w-3 h-3" />
                        Yes
                      </span>
                    ) : (
                      <span className="text-xs text-gray-400">No</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Driver Collision Risk Summary */}
      <div className="bg-white border border-purple-200 rounded-xl p-6 shadow-lg">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Driver Collision Risk Priority Queue</h3>
            <p className="text-xs text-gray-600 mt-1">Drivers ranked by collision probability with recommended interventions</p>
          </div>
          <div className="flex gap-2">
            <select
              value={driverRiskDriverFilter}
              onChange={(e) => setDriverRiskDriverFilter(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg text-sm"
            >
              <option>All Drivers</option>
              {drivers.map(d => (<option key={d.id}>{d.name}</option>))}
            </select>
            <select
              value={driverRiskTimeFilter}
              onChange={(e) => setDriverRiskTimeFilter(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg text-sm"
            >
              <option>All Time</option>
              <option>Last 7 Days</option>
              <option>Last 30 Days</option>
              <option>Last 3 Months</option>
              <option>This Year</option>
            </select>
            <button onClick={downloadDriverRiskCSV} className="flex items-center gap-2 px-4 py-2 bg-[#5b4b9d] text-white rounded-lg text-sm font-semibold hover:bg-[#6d5ba7]">
              <Download className="w-4 h-4" />
              Download CSV
            </button>
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 text-xs font-semibold text-gray-600 uppercase">Driver</th>
                <th className="text-center py-3 px-4 text-xs font-semibold text-gray-600 uppercase">Total Events</th>
                <th className="text-center py-3 px-4 text-xs font-semibold text-gray-600 uppercase">Collision Probability</th>
                <th className="text-center py-3 px-4 text-xs font-semibold text-gray-600 uppercase">Critical Events</th>
                <th className="text-center py-3 px-4 text-xs font-semibold text-gray-600 uppercase">Avg Event Risk</th>
                <th className="text-center py-3 px-4 text-xs font-semibold text-gray-600 uppercase">Days to Likely Incident</th>
                <th className="text-center py-3 px-4 text-xs font-semibold text-gray-600 uppercase">Risk Trend</th>
                <th className="text-center py-3 px-4 text-xs font-semibold text-gray-600 uppercase">Priority</th>
              </tr>
            </thead>
            <tbody>
              {getFilteredDriverRisk().map((driver, index) => (
                <tr key={index} className="border-b border-gray-100 hover:bg-purple-50 transition-colors">
                  <td className="py-3 px-4 font-medium text-gray-900">{driver.driver}</td>
                  <td className="py-3 px-4 text-center text-gray-900">{driver.totalEvents}</td>
                  <td className="py-3 px-4 text-center">
                    <div className="flex items-center justify-center gap-2">
                      <div className="w-16 h-2 rounded-full bg-gray-200 overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-green-500 via-yellow-500 to-red-500" style={{ width: `${driver.collisionProbability}%` }} />
                      </div>
                      <span className="text-sm font-bold">{driver.collisionProbability}%</span>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-center">
                    <span className={`text-sm font-semibold ${driver.criticalEvents > 0 ? 'text-red-600' : 'text-green-600'}`}>
                      {driver.criticalEvents}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-center text-sm font-medium text-gray-900">{driver.avgEventRisk}</td>
                  <td className="py-3 px-4 text-center text-sm font-bold text-gray-900">{driver.daysToLikelyIncident}</td>
                  <td className="py-3 px-4 text-center text-sm text-gray-700">{driver.riskTrend}</td>
                  <td className="py-3 px-4 text-center">
                    <span className={`inline-block px-3 py-1 text-xs font-semibold rounded-full border ${getPriorityColor(driver.priority)}`}>
                      {driver.priority}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default CollisionDetectionRisk;

