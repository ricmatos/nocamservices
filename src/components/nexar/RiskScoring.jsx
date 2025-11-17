import React, { useState } from 'react';
import { LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { TrendingUp, TrendingDown, Minus, Users, AlertTriangle, Activity, Link, CheckCircle, Upload, Download, Search, Trash2, HelpCircle } from 'lucide-react';
import { generateRiskScoringData } from '../../data/nexarServicesData';
import RiskHeatmap from './RiskHeatmap';

const RiskScoring = () => {
  const data = generateRiskScoringData();
  const [showHelp, setShowHelp] = useState(null);
  const [showDataSourcesHelp, setShowDataSourcesHelp] = useState(false);
  const [showManageDrivers, setShowManageDrivers] = useState(false);
  const [showUploadData, setShowUploadData] = useState(false);
  const [selectedDriver, setSelectedDriver] = useState('John Smith');
  
  // Driver management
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
  
  // Event filters (simplified to match structure)
  const [eventFilters, setEventFilters] = useState({
    eventType: 'All Event Types',
    dateRange: 'All Time',
    driver: 'All Drivers'
  });
  
  // Driver Leaderboard filters (same as events table)
  const [leaderboardFilters, setLeaderboardFilters] = useState({
    eventType: 'All Event Types',
    driver: 'All Drivers',
    timeRange: 'All Time'
  });

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const eventsPerPage = 20;

  // Heatmap filters
  const [heatmapEventType, setHeatmapEventType] = useState('All Event Types');
  const [heatmapDriver, setHeatmapDriver] = useState('All Drivers');
  const [heatmapTimeRange, setHeatmapTimeRange] = useState('All Time');
  
  // Driver leaderboard filters
  const [driverLeaderboardFilters, setDriverLeaderboardFilters] = useState({
    searchText: '',
    timeRange: 'All Time'
  });

  // Filter events based on current filters
  const getFilteredEvents = () => {
    let filtered = [...data.recentEvents];
    
    if (eventFilters.eventType !== 'All Event Types') {
      filtered = filtered.filter(e => e.eventType === eventFilters.eventType);
    }
    
    if (eventFilters.driver !== 'All Drivers') {
      filtered = filtered.filter(e => e.driver === eventFilters.driver);
    }
    
    // Date range filter would filter by timestamp
    // For now showing all regardless of date selection
    
    return filtered;
  };

  // Filter driver leaderboard (same filters as events table)
  const getFilteredLeaderboard = () => {
    let filtered = data.driverLeaderboard;
    
    if (leaderboardFilters.driver !== 'All Drivers') {
      filtered = filtered.filter(d => d.name === leaderboardFilters.driver);
    }
    
    // Event type and time range filters would filter based on underlying event data
    // For now showing all drivers regardless of event type/time selection
    
    return filtered;
  };

  // Get paginated events
  const getPaginatedEvents = () => {
    const filtered = getFilteredEvents();
    const startIndex = (currentPage - 1) * eventsPerPage;
    const endIndex = startIndex + eventsPerPage;
    return filtered.slice(startIndex, endIndex);
  };

  const totalPages = Math.ceil(getFilteredEvents().length / eventsPerPage);

  // Get heatmap data based on filters
  const getHeatmapData = () => {
    if (heatmapDriver !== 'All Drivers') {
      return data.heatmapData.eventsByDriver[heatmapDriver] || [];
    }
    
    return data.heatmapData.regions.map(region => {
      let eventCount = region.totalEvents;
      
      if (heatmapEventType !== 'All Event Types') {
        // Map event type names to data keys
        const typeMapping = {
          'Hard Braking': 'hardBraking',
          'Harsh Acceleration': 'harshAcceleration',
          'Speeding': 'speeding',
          'Sharp Cornering': 'sharpCornering',
          'Distraction': 'distraction'
        };
        const typeKey = typeMapping[heatmapEventType];
        eventCount = region[typeKey] || 0;
      }
      
      return {
        ...region,
        displayEvents: eventCount
      };
    });
  };

  const downloadHeatmapCSV = () => {
    const data = getHeatmapData();
    const headers = ['State', 'City', 'Latitude', 'Longitude', 'Total Events', 'Hard Braking', 'Speeding', 'Harsh Acceleration', 'Sharp Cornering', 'Distraction'];
    const csvData = data.map(r => [r.state || '', r.city || '', r.lat, r.lng, r.totalEvents || r.events || 0, r.hardBraking || 0, r.speeding || 0, r.harshAcceleration || 0, r.sharpCornering || 0, r.distraction || 0]);
    const csv = [headers, ...csvData].map(row => row.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `risk-events-heatmap-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
  };

  // Download events as CSV
  const downloadEventsCSV = () => {
    const filteredEvents = getFilteredEvents();
    const headers = ['Driver', 'Vehicle', 'Event Type', 'Timestamp', 'Location', 'Speed', 'G-Force', 'Duration', 'Video', 'Details'];
    const csvData = filteredEvents.map(e => [
      e.driver,
      e.vehicle,
      e.eventType,
      e.timestamp,
      e.location,
      e.speed,
      e.gForce || 'N/A',
      e.duration || 'N/A',
      e.videoAvailable ? 'Yes' : 'No',
      e.details
    ]);
    
    const csv = [headers, ...csvData].map(row => row.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `risk-events-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
  };

  // Download driver leaderboard as CSV
  const downloadLeaderboardCSV = () => {
    const filtered = getFilteredLeaderboard();
    const headers = ['Driver', 'Risk Score', 'Risk Level', 'Trend', 'Events', 'Events/Mile'];
    const csvData = filtered.map(d => [d.name, d.riskScore, d.riskLevel, d.trendValue, d.eventsCount, d.eventsPerMile]);
    const csv = [headers, ...csvData].map(row => row.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `driver-risk-leaderboard-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
  };

  // Filter and download driver leaderboard
  const getFilteredDriverLeaderboard = () => {
    let filtered = data.driverLeaderboard;
    
    if (driverLeaderboardFilters.searchText) {
      const search = driverLeaderboardFilters.searchText.toLowerCase();
      filtered = filtered.filter(d => d.name.toLowerCase().includes(search));
    }
    
    return filtered;
  };

  const downloadDriverLeaderboardCSV = () => {
    const filtered = getFilteredDriverLeaderboard();
    const headers = ['Driver', 'Risk Score', 'Risk Level', 'Trend', 'Events', 'Events/Mile'];
    const csvData = filtered.map(d => [d.name, d.riskScore, d.riskLevel, d.trendValue, d.eventsCount, d.eventsPerMile]);
    const csv = [headers, ...csvData].map(row => row.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `driver-risk-leaderboard-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
  };

  const getRiskLevelColor = (level) => {
    switch (level) {
      case 'High':
        return 'bg-red-100 text-red-700 border-red-300';
      case 'Medium':
        return 'bg-yellow-100 text-yellow-700 border-yellow-300';
      case 'Low':
        return 'bg-green-100 text-green-700 border-green-300';
      default:
        return 'bg-gray-100 text-gray-700 border-gray-300';
    }
  };

  const getTrendIcon = (trend) => {
    if (trend === 'up') return <TrendingUp className="w-3 h-3" />;
    if (trend === 'down') return <TrendingDown className="w-3 h-3" />;
    return <Minus className="w-3 h-3" />;
  };

  const getTrendColor = (trend) => {
    if (trend === 'up') return 'text-red-500';
    if (trend === 'down') return 'text-green-500';
    return 'text-gray-500';
  };

  const COLORS = ['#ef4444', '#f59e0b', '#3b82f6', '#8b5cf6'];

  const MetricCard = ({ title, value, subtitle, icon: Icon, trend, trendValue }) => (
    <div className="bg-white border border-purple-200 rounded-xl p-4 hover:shadow-lg transition-all">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <h3 className="text-xs text-gray-600 font-semibold mb-2">{title}</h3>
          <div className="flex items-baseline gap-2">
            <div className="text-2xl font-bold text-gray-900">{value}</div>
            {trendValue && (
              <div className={`flex items-center gap-1 text-xs font-medium ${getTrendColor(trend)}`}>
                {getTrendIcon(trend)}
                {trendValue}
              </div>
            )}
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
      {/* Compact Header with Data Management */}
      <div className="bg-gradient-to-r from-purple-50 to-purple-100 border border-purple-200 rounded-xl p-5 shadow-lg">
        <div className="flex items-start justify-between gap-6">
          {/* Left: Service Info */}
          <div className="flex items-start gap-3 flex-1">
            <div className="p-2 bg-[#5b4b9d] rounded-lg">
              <Activity className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">Risk Scoring & Driver Behavior Intelligence</h1>
              <p className="text-sm text-gray-600 mt-1.5 max-w-3xl leading-tight">
                Analyzes telematics and video data to identify risky drivers. Provides driver risk scores, event-level detail with filters, geographic heatmaps, risk factor breakdowns, and trend analytics to reduce crashes and improve underwriting.
              </p>
            </div>
          </div>

          {/* Right: Status, Price & Actions */}
          <div className="flex flex-col items-end gap-3">
            <div className="flex items-center gap-3">
              <span className="px-3 py-1 bg-[#5b4b9d] text-white text-xs font-semibold rounded-full">ACTIVE</span>
              <span className="text-sm font-semibold text-gray-700">$X/vehicle/month</span>
            </div>
            
            <div className="flex gap-2">
              <button
                onClick={() => setShowDataSourcesHelp(!showDataSourcesHelp)}
                className={`flex items-center gap-1 px-3 py-2 rounded-lg text-xs font-semibold transition-all ${
                  showDataSourcesHelp 
                    ? 'bg-[#5b4b9d] text-white' 
                    : 'bg-white border border-purple-300 text-[#5b4b9d] hover:bg-purple-50'
                }`}
                title="Data Sources & Setup Info"
              >
                <HelpCircle className="w-4 h-4" />
              </button>
              <button
                onClick={() => {
                  setShowManageDrivers(!showManageDrivers);
                  setShowUploadData(false);
                }}
                className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-semibold transition-all ${
                  showManageDrivers 
                    ? 'bg-[#5b4b9d] text-white' 
                    : 'bg-white border border-purple-300 text-[#5b4b9d] hover:bg-purple-50'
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
                  showUploadData 
                    ? 'bg-[#5b4b9d] text-white' 
                    : 'bg-white border border-purple-300 text-[#5b4b9d] hover:bg-purple-50'
                }`}
              >
                <Upload className="w-4 h-4" />
                Upload Data
              </button>
            </div>
          </div>
        </div>

        {/* Data Sources Help Panel */}
        {showDataSourcesHelp && (
          <div className="mt-4 p-4 bg-white rounded-lg border border-purple-200">
            <h4 className="text-sm font-semibold text-gray-900 mb-3">Data Sources & Driver Association</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h5 className="text-xs font-semibold text-gray-800 mb-2">Where Data Comes From:</h5>
                <div className="space-y-1.5 text-xs text-gray-700">
                  <div className="flex items-start gap-2">
                    <span className="text-[#5b4b9d]">•</span>
                    <span><strong>API Integration:</strong> Your existing telematics platform (auto-sync)</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-[#5b4b9d]">•</span>
                    <span><strong>Manual Upload:</strong> CSV/JSON telematics data, dashcam video files</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-[#5b4b9d]">•</span>
                    <span><strong>Data Types:</strong> GPS tracks, speed, events (braking, acceleration), video clips</span>
                  </div>
                </div>
              </div>
              <div>
                <h5 className="text-xs font-semibold text-gray-800 mb-2">How Data Associates to Drivers:</h5>
                <div className="space-y-1.5 text-xs text-gray-700">
                  <div className="flex items-start gap-2">
                    <span className="text-[#5b4b9d]">1.</span>
                    <span>Assign drivers to vehicles (V-101, V-102, etc.)</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-[#5b4b9d]">2.</span>
                    <span>Telematics/dashcam systems send data tagged with Vehicle ID + timestamp</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-[#5b4b9d]">3.</span>
                    <span>Nexar automatically matches: Vehicle ID → Driver → Events</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-[#5b4b9d]">4.</span>
                    <span>All risk events and scores are attributed to the correct driver</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Manage Drivers Panel */}
        {showManageDrivers && (
          <div className="mt-4 p-4 bg-white rounded-lg border border-purple-200">
            <h4 className="text-sm font-semibold text-gray-900 mb-3">Manage Fleet Drivers</h4>
            <div className="space-y-3">
              {/* Driver List */}
              <div className="space-y-2">
                {drivers.map((driver) => (
                  <div key={driver.id} className="flex items-center justify-between p-2 bg-gray-50 rounded border border-gray-200 group hover:border-red-300 transition-colors">
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-medium text-gray-900">{driver.name}</span>
                      <span className="text-xs text-gray-600">Vehicle: {driver.vehicle}</span>
                    </div>
                    <button
                      onClick={() => deleteDriver(driver.id)}
                      className="opacity-0 group-hover:opacity-100 p-1 hover:bg-red-100 rounded transition-all"
                      title="Remove driver"
                    >
                      <Trash2 className="w-4 h-4 text-red-600" />
                    </button>
                  </div>
                ))}
              </div>
              
              {/* Add New Driver */}
              <div className="pt-3 border-t border-gray-200">
                <div className="grid grid-cols-3 gap-2">
                  <input type="text" placeholder="Driver Name" className="px-3 py-2 border border-gray-300 rounded text-xs" />
                  <select className="px-3 py-2 border border-gray-300 rounded text-xs">
                    <option>Assign Vehicle</option>
                    <option>V-101</option>
                    <option>V-102</option>
                    <option>V-103</option>
                  </select>
                  <button className="px-3 py-2 bg-blue-500 text-white rounded text-xs font-semibold hover:bg-blue-600">
                    Add Driver
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Upload Data Panel */}
        {showUploadData && (
          <div className="mt-4 p-4 bg-white rounded-lg border border-purple-200">
            <h4 className="text-sm font-semibold text-gray-900 mb-3">Upload Data by Type</h4>
            <div className="space-y-3">
              {/* Telematics Data */}
              <div className="p-3 border border-gray-200 rounded-lg">
                <h5 className="text-xs font-semibold text-gray-800 mb-2">Telematics Data (Events, Speed, etc.)</h5>
                <div className="grid grid-cols-2 gap-2">
                  <select 
                    value={selectedDriver} 
                    onChange={(e) => setSelectedDriver(e.target.value)}
                    className="px-3 py-2 border border-gray-300 rounded text-xs"
                  >
                    {drivers.map(d => (
                      <option key={d.id} value={d.name}>{d.name}</option>
                    ))}
                  </select>
                  <label className="flex items-center justify-center gap-2 px-3 py-2 border border-purple-300 rounded hover:bg-purple-50 cursor-pointer">
                    <Upload className="w-3 h-3 text-blue-600" />
                    <span className="text-xs font-medium text-blue-700">Upload CSV/JSON</span>
                    <input type="file" className="hidden" accept=".csv,.json" />
                  </label>
                </div>
              </div>

              {/* Video Data */}
              <div className="p-3 border border-gray-200 rounded-lg">
                <h5 className="text-xs font-semibold text-gray-800 mb-2">Video Footage (Dashcam, Events)</h5>
                <div className="grid grid-cols-2 gap-2">
                  <select 
                    value={selectedDriver} 
                    onChange={(e) => setSelectedDriver(e.target.value)}
                    className="px-3 py-2 border border-gray-300 rounded text-xs"
                  >
                    {drivers.map(d => (
                      <option key={d.id} value={d.name}>{d.name}</option>
                    ))}
                  </select>
                  <label className="flex items-center justify-center gap-2 px-3 py-2 border border-purple-300 rounded hover:bg-purple-50 cursor-pointer">
                    <Upload className="w-3 h-3 text-blue-600" />
                    <span className="text-xs font-medium text-blue-700">Upload Video</span>
                    <input type="file" className="hidden" accept=".mp4,.avi,.mov" />
                  </label>
                </div>
              </div>

              {/* GPS Data */}
              <div className="p-3 border border-gray-200 rounded-lg">
                <h5 className="text-xs font-semibold text-gray-800 mb-2">GPS & Route Data</h5>
                <div className="grid grid-cols-2 gap-2">
                  <select 
                    value={selectedDriver} 
                    onChange={(e) => setSelectedDriver(e.target.value)}
                    className="px-3 py-2 border border-gray-300 rounded text-xs"
                  >
                    {drivers.map(d => (
                      <option key={d.id} value={d.name}>{d.name}</option>
                    ))}
                  </select>
                  <label className="flex items-center justify-center gap-2 px-3 py-2 border border-purple-300 rounded hover:bg-purple-50 cursor-pointer">
                    <Upload className="w-3 h-3 text-blue-600" />
                    <span className="text-xs font-medium text-blue-700">Upload GPS</span>
                    <input type="file" className="hidden" accept=".gpx,.kml,.csv" />
                  </label>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Fleet Avg Risk Score"
          value={data.summary.fleetAvgRiskScore}
          subtitle="/100"
          icon={Activity}
          trend="down"
          trendValue={`${data.summary.riskTrend}%`}
        />
        <MetricCard
          title="High-Risk Drivers"
          value={`${data.summary.highRiskDrivers}/${data.summary.totalDrivers}`}
          subtitle="drivers"
          icon={AlertTriangle}
        />
        <MetricCard
          title="Events This Month"
          value={data.summary.eventsThisMonth}
          subtitle="total events"
          icon={Users}
        />
        <MetricCard
          title="Risk Trend"
          value={`${Math.abs(data.summary.riskTrend)}%`}
          subtitle="improving"
          icon={TrendingDown}
          trend="down"
          trendValue="Better"
        />
      </div>

      {/* Charts Row - Fleet Risk Factor Breakdown + Risk Score Trend */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Risk Factor Breakdown */}
        <div className="bg-white border border-purple-200 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Fleet Risk Factor Breakdown</h3>
          <p className="text-xs text-gray-600 mb-4">Distribution of risk factors across the fleet</p>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={[
                  { name: 'Hard Braking', value: 35 },
                  { name: 'Harsh Acceleration', value: 27 },
                  { name: 'Speeding', value: 28 },
                  { name: 'Distraction', value: 10 }
                ]}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {COLORS.map((color, index) => (
                  <Cell key={`cell-${index}`} fill={color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Risk Score Trend */}
        <div className="bg-white border border-purple-200 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Risk Score Trend (Last 30 Days)</h3>
          <p className="text-xs text-gray-600 mb-4">Individual driver risk scores over time</p>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={data.riskScoreTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis 
                dataKey="date" 
                stroke="#6b7280"
                style={{ fontSize: '11px' }}
              />
              <YAxis 
                stroke="#6b7280"
                style={{ fontSize: '11px' }}
                domain={[50, 90]}
              />
              <Tooltip />
              <Legend wrapperStyle={{ fontSize: '11px' }} />
              <Line type="monotone" dataKey="John Smith" stroke="#ef4444" strokeWidth={2} />
              <Line type="monotone" dataKey="Sarah Johnson" stroke="#f59e0b" strokeWidth={2} />
              <Line type="monotone" dataKey="Mike Davis" stroke="#3b82f6" strokeWidth={2} />
              <Line type="monotone" dataKey="Emily Chen" stroke="#10b981" strokeWidth={2} />
              <Line type="monotone" dataKey="David Wilson" stroke="#8b5cf6" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Interactive Heatmap */}
      <div className="bg-white border border-purple-200 rounded-xl p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Risk Events Heatmap</h3>
            <p className="text-xs text-gray-600 mt-1">Geographic distribution of risk events across operational regions</p>
          </div>
          <div className="flex gap-2">
            <select
              value={heatmapEventType}
              onChange={(e) => setHeatmapEventType(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg text-sm"
            >
              <option>All Event Types</option>
              <option>Hard Braking</option>
              <option>Harsh Acceleration</option>
              <option>Speeding</option>
              <option>Sharp Cornering</option>
              <option>Distraction</option>
            </select>
            
            <select
              value={heatmapDriver}
              onChange={(e) => setHeatmapDriver(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg text-sm"
            >
              <option>All Drivers</option>
              {drivers.map(d => (
                <option key={d.id} value={d.name}>{d.name}</option>
              ))}
            </select>
            
            <select
              value={heatmapTimeRange}
              onChange={(e) => setHeatmapTimeRange(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg text-sm"
            >
              <option>All Time</option>
              <option>Last 7 Days</option>
              <option>Last 30 Days</option>
              <option>Last 3 Months</option>
              <option>This Year</option>
            </select>
            
            <button 
              onClick={downloadHeatmapCSV}
              className="flex items-center gap-2 px-4 py-2 bg-[#5b4b9d] text-white rounded-lg text-sm font-semibold hover:bg-[#6d5ba7]"
            >
              <Download className="w-4 h-4" />
              Download CSV
            </button>
          </div>
        </div>

        {/* Real Interactive US Map */}
        <div className="relative" style={{ height: '500px' }}>
          <RiskHeatmap 
            data={getHeatmapData()} 
            eventType={heatmapEventType}
            driver={heatmapDriver}
            center={[39.8283, -98.5795]}
            zoom={4}
            useContextualLegend={false}
          />
        </div>
      </div>

      {/* Driver Risk Leaderboard */}
      <div className="bg-white border border-purple-200 rounded-xl p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Driver Risk Leaderboard</h3>
            <p className="text-xs text-gray-600 mt-1">Showing {getFilteredLeaderboard().length} of {data.driverLeaderboard.length} drivers</p>
          </div>
          <div className="flex gap-2">
            <select
              value={leaderboardFilters.eventType}
              onChange={(e) => setLeaderboardFilters({...leaderboardFilters, eventType: e.target.value})}
              className="px-4 py-2 border border-gray-300 rounded-lg text-sm"
            >
              <option>All Event Types</option>
              <option>Hard Braking</option>
              <option>Harsh Acceleration</option>
              <option>Speeding</option>
              <option>Sharp Cornering</option>
              <option>Distraction</option>
            </select>
            
            <select
              value={leaderboardFilters.driver}
              onChange={(e) => setLeaderboardFilters({...leaderboardFilters, driver: e.target.value})}
              className="px-4 py-2 border border-gray-300 rounded-lg text-sm"
            >
              <option>All Drivers</option>
              {drivers.map(d => (
                <option key={d.id}>{d.name}</option>
              ))}
            </select>
            
            <select
              value={leaderboardFilters.timeRange}
              onChange={(e) => setLeaderboardFilters({...leaderboardFilters, timeRange: e.target.value})}
              className="px-4 py-2 border border-gray-300 rounded-lg text-sm"
            >
              <option>All Time</option>
              <option>Last 7 Days</option>
              <option>Last 30 Days</option>
              <option>Last 3 Months</option>
              <option>This Year</option>
            </select>
            
            <button 
              onClick={downloadLeaderboardCSV}
              className="flex items-center gap-2 px-4 py-2 bg-[#5b4b9d] text-white rounded-lg text-sm font-semibold hover:bg-[#6d5ba7]"
            >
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
                <th className="text-center py-3 px-4 text-xs font-semibold text-gray-600 uppercase">Risk Score</th>
                <th className="text-center py-3 px-4 text-xs font-semibold text-gray-600 uppercase">Risk Level</th>
                <th className="text-center py-3 px-4 text-xs font-semibold text-gray-600 uppercase">Trend</th>
                <th className="text-center py-3 px-4 text-xs font-semibold text-gray-600 uppercase">Events</th>
                <th className="text-center py-3 px-4 text-xs font-semibold text-gray-600 uppercase">Events/Mile</th>
              </tr>
            </thead>
            <tbody>
              {getFilteredLeaderboard().map((driver, index) => (
                <tr key={driver.id} className="border-b border-gray-100 hover:bg-purple-50 transition-colors">
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-sm font-semibold text-blue-600">
                        {driver.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <span className="font-medium text-gray-900">{driver.name}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-center">
                    <span className="text-lg font-bold text-gray-900">{driver.riskScore}</span>
                    <span className="text-xs text-gray-500">/100</span>
                  </td>
                  <td className="py-3 px-4 text-center">
                    <span className={`inline-block px-3 py-1 text-xs font-semibold rounded-full border ${getRiskLevelColor(driver.riskLevel)}`}>
                      {driver.riskLevel}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-center">
                    <div className={`flex items-center justify-center gap-1 text-sm font-medium ${getTrendColor(driver.trend)}`}>
                      {getTrendIcon(driver.trend)}
                      <span>{driver.trendValue}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-center text-gray-900 font-medium">{driver.eventsCount}</td>
                  <td className="py-3 px-4 text-center text-gray-900 font-medium">{driver.eventsPerMile.toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Recent Risk Events Table */}
      <div className="bg-white border border-purple-200 rounded-xl p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Recent Risk Events</h3>
            <p className="text-xs text-gray-600 mt-1">Showing {getFilteredEvents().length} of {data.recentEvents.length} events</p>
          </div>
          <div className="flex gap-2">
            <select
              value={eventFilters.eventType}
              onChange={(e) => {
                setEventFilters({...eventFilters, eventType: e.target.value});
                setCurrentPage(1);
              }}
              className="px-4 py-2 border border-gray-300 rounded-lg text-sm"
            >
              <option>All Event Types</option>
              <option>Hard Braking</option>
              <option>Harsh Acceleration</option>
              <option>Speeding</option>
              <option>Sharp Cornering</option>
              <option>Distraction</option>
            </select>
            
            <select
              value={eventFilters.driver}
              onChange={(e) => {
                setEventFilters({...eventFilters, driver: e.target.value});
                setCurrentPage(1);
              }}
              className="px-4 py-2 border border-gray-300 rounded-lg text-sm"
            >
              <option>All Drivers</option>
              {drivers.map(d => (
                <option key={d.id} value={d.name}>{d.name}</option>
              ))}
            </select>
            
            <select
              value={eventFilters.dateRange}
              onChange={(e) => {
                setEventFilters({...eventFilters, dateRange: e.target.value});
                setCurrentPage(1);
              }}
              className="px-4 py-2 border border-gray-300 rounded-lg text-sm"
            >
              <option>All Time</option>
              <option>Last 7 Days</option>
              <option>Last 30 Days</option>
              <option>Last 3 Months</option>
              <option>This Year</option>
            </select>
            
            <button 
              onClick={downloadEventsCSV}
              className="flex items-center gap-2 px-4 py-2 bg-[#5b4b9d] text-white rounded-lg text-sm font-semibold hover:bg-[#6d5ba7]"
            >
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
                <th className="text-left py-3 px-4 text-xs font-semibold text-gray-600 uppercase">Vehicle</th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-gray-600 uppercase">Event Type</th>
                <th className="text-center py-3 px-4 text-xs font-semibold text-gray-600 uppercase">Severity</th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-gray-600 uppercase">Timestamp</th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-gray-600 uppercase">Location</th>
                <th className="text-center py-3 px-4 text-xs font-semibold text-gray-600 uppercase">Speed</th>
                <th className="text-center py-3 px-4 text-xs font-semibold text-gray-600 uppercase">G-Force</th>
                <th className="text-center py-3 px-4 text-xs font-semibold text-gray-600 uppercase">Duration</th>
                <th className="text-center py-3 px-4 text-xs font-semibold text-gray-600 uppercase">Video</th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-gray-600 uppercase">Details</th>
              </tr>
            </thead>
            <tbody>
              {getPaginatedEvents().map((event) => (
                <tr key={event.id} className="border-b border-gray-100 hover:bg-purple-50 transition-colors">
                  <td className="py-3 px-4 font-medium text-gray-900">{event.driver}</td>
                  <td className="py-3 px-4 text-sm text-gray-700">{event.vehicle}</td>
                  <td className="py-3 px-4">
                    <span className="inline-block px-2 py-1 bg-blue-50 text-blue-700 border border-purple-200 rounded text-xs font-medium">
                      {event.eventType}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-center">
                    <span className={`inline-block px-3 py-1 text-xs font-semibold rounded-full border ${getRiskLevelColor(event.severity)}`}>
                      {event.severity}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-700 font-mono">{event.timestamp}</td>
                  <td className="py-3 px-4 text-sm text-gray-700">{event.location}</td>
                  <td className="py-3 px-4 text-center text-sm font-medium text-gray-900">{event.speed}</td>
                  <td className="py-3 px-4 text-center text-sm font-medium text-gray-900">{event.gForce}</td>
                  <td className="py-3 px-4 text-center text-sm font-medium text-gray-900">{event.duration}</td>
                  <td className="py-3 px-4 text-center">
                    {event.videoAvailable ? (
                      <span className="inline-flex items-center gap-1 px-2 py-1 bg-green-50 text-green-700 border border-green-300 rounded text-xs font-medium">
                        <CheckCircle className="w-3 h-3" />
                        Yes
                      </span>
                    ) : (
                      <span className="text-xs text-gray-400">No</span>
                    )}
                  </td>
                  <td className="py-3 px-4 text-xs text-gray-600 max-w-xs">{event.details}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="mt-4 flex items-center justify-between">
            <div className="text-sm text-gray-600">
              Page {currentPage} of {totalPages}
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                disabled={currentPage === 1}
                className={`px-3 py-1 rounded border text-sm font-medium ${
                  currentPage === 1 
                    ? 'bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed' 
                    : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                }`}
              >
                Previous
              </button>
              {[...Array(totalPages)].map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentPage(i + 1)}
                  className={`px-3 py-1 rounded border text-sm font-medium ${
                    currentPage === i + 1
                      ? 'bg-blue-500 text-white border-blue-500'
                      : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  {i + 1}
                </button>
              ))}
              <button
                onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                disabled={currentPage === totalPages}
                className={`px-3 py-1 rounded border text-sm font-medium ${
                  currentPage === totalPages 
                    ? 'bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed' 
                    : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                }`}
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default RiskScoring;

