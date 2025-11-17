import React, { useState } from 'react';
import { MapPin, Upload, AlertTriangle, Users, Trash2, Download, Search, Clock, Cloud, Sun, Moon, Link, HelpCircle } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { generateRouteRiskData } from '../../data/nexarServicesData';
import RiskHeatmap from './RiskHeatmap';

const RouteRisk = () => {
  const data = generateRouteRiskData();
  
  // All state variables first
  const [showDataSourcesHelp, setShowDataSourcesHelp] = useState(false);
  const [showManageDrivers, setShowManageDrivers] = useState(false);
  const [showUploadData, setShowUploadData] = useState(false);
  const [selectedDriver, setSelectedDriver] = useState('Select a Driver...');
  const [locationQuery, setLocationQuery] = useState('');
  const [showHeatmap, setShowHeatmap] = useState(false);
  const [heatmapCenter, setHeatmapCenter] = useState([39.8283, -98.5795]);
  const [heatmapZoom, setHeatmapZoom] = useState(4);
  const [uploadedFileName, setUploadedFileName] = useState('');
  const [riskDimension, setRiskDimension] = useState('Overall Risk');
  const [driverFilters, setDriverFilters] = useState({
    driver: 'All Drivers',
    timeRange: 'All Time'
  });
  const [currentPage, setCurrentPage] = useState(1);
  const driversPerPage = 20;
  
  const [drivers, setDrivers] = useState([
    { id: 'D001', name: 'John Smith', vehicle: 'V-101' },
    { id: 'D002', name: 'Sarah Johnson', vehicle: 'V-102' },
    { id: 'D003', name: 'Mike Davis', vehicle: 'V-103' },
    { id: 'D004', name: 'Emily Chen', vehicle: 'V-101' },
    { id: 'D005', name: 'David Wilson', vehicle: 'V-102' }
  ]);

  // Driver route risk summary data (30+ drivers for pagination demo)
  const driverRouteSummary = [
    { driver: 'John Smith', routesCovered: 8, avgRiskScore: 72, highRiskRoutes: 3, totalMiles: 1240, topRisk: 'I-95 N' },
    { driver: 'Sarah Johnson', routesCovered: 6, avgRiskScore: 58, highRiskRoutes: 1, totalMiles: 890, topRisk: 'PA Turnpike' },
    { driver: 'Mike Davis', routesCovered: 5, avgRiskScore: 52, highRiskRoutes: 1, totalMiles: 670, topRisk: 'Route 1' },
    { driver: 'Emily Chen', routesCovered: 4, avgRiskScore: 48, highRiskRoutes: 0, totalMiles: 420, topRisk: 'Local Routes' },
    { driver: 'David Wilson', routesCovered: 7, avgRiskScore: 62, highRiskRoutes: 2, totalMiles: 950, topRisk: 'I-76 Downtown' },
    { driver: 'Robert Martinez', routesCovered: 9, avgRiskScore: 68, highRiskRoutes: 2, totalMiles: 1150, topRisk: 'NJ Turnpike' },
    { driver: 'Lisa Anderson', routesCovered: 5, avgRiskScore: 45, highRiskRoutes: 0, totalMiles: 580, topRisk: 'Route 130' },
    { driver: 'James Brown', routesCovered: 12, avgRiskScore: 75, highRiskRoutes: 4, totalMiles: 1580, topRisk: 'I-95 S' },
    { driver: 'Maria Garcia', routesCovered: 6, avgRiskScore: 54, highRiskRoutes: 1, totalMiles: 720, topRisk: 'Route 1' },
    { driver: 'William Taylor', routesCovered: 8, avgRiskScore: 66, highRiskRoutes: 2, totalMiles: 990, topRisk: 'I-76' },
    { driver: 'Jennifer Lee', routesCovered: 4, avgRiskScore: 42, highRiskRoutes: 0, totalMiles: 380, topRisk: 'Local Streets' },
    { driver: 'Michael Thompson', routesCovered: 10, avgRiskScore: 70, highRiskRoutes: 3, totalMiles: 1320, topRisk: 'I-95 Corridor' },
    { driver: 'Patricia White', routesCovered: 5, avgRiskScore: 50, highRiskRoutes: 0, totalMiles: 620, topRisk: 'PA-63' },
    { driver: 'Christopher Harris', routesCovered: 7, avgRiskScore: 64, highRiskRoutes: 2, totalMiles: 870, topRisk: 'Route 202' },
    { driver: 'Linda Martin', routesCovered: 6, avgRiskScore: 56, highRiskRoutes: 1, totalMiles: 740, topRisk: 'I-295' },
    { driver: 'Daniel Robinson', routesCovered: 11, avgRiskScore: 73, highRiskRoutes: 3, totalMiles: 1450, topRisk: 'NJ Routes' },
    { driver: 'Barbara Clark', routesCovered: 5, avgRiskScore: 47, highRiskRoutes: 0, totalMiles: 510, topRisk: 'Suburban' },
    { driver: 'Matthew Rodriguez', routesCovered: 9, avgRiskScore: 69, highRiskRoutes: 2, totalMiles: 1090, topRisk: 'I-76 East' },
    { driver: 'Susan Lewis', routesCovered: 4, avgRiskScore: 44, highRiskRoutes: 0, totalMiles: 450, topRisk: 'Residential' },
    { driver: 'Joseph Walker', routesCovered: 8, avgRiskScore: 67, highRiskRoutes: 2, totalMiles: 1020, topRisk: 'I-95 Center' },
    { driver: 'Nancy Hall', routesCovered: 6, avgRiskScore: 55, highRiskRoutes: 1, totalMiles: 680, topRisk: 'Route 73' },
    { driver: 'Thomas Allen', routesCovered: 10, avgRiskScore: 71, highRiskRoutes: 3, totalMiles: 1280, topRisk: 'Turnpike' },
    { driver: 'Karen Young', routesCovered: 5, avgRiskScore: 49, highRiskRoutes: 0, totalMiles: 540, topRisk: 'Local' },
    { driver: 'Charles King', routesCovered: 7, avgRiskScore: 63, highRiskRoutes: 2, totalMiles: 910, topRisk: 'I-295 Loop' },
    { driver: 'Betty Wright', routesCovered: 6, avgRiskScore: 53, highRiskRoutes: 1, totalMiles: 710, topRisk: 'PA Routes' },
    { driver: 'Paul Lopez', routesCovered: 9, avgRiskScore: 68, highRiskRoutes: 2, totalMiles: 1140, topRisk: 'I-76 West' },
    { driver: 'Sandra Hill', routesCovered: 4, avgRiskScore: 46, highRiskRoutes: 0, totalMiles: 490, topRisk: 'City Streets' },
    { driver: 'Mark Scott', routesCovered: 11, avgRiskScore: 74, highRiskRoutes: 4, totalMiles: 1520, topRisk: 'I-95 South' },
    { driver: 'Donna Green', routesCovered: 5, avgRiskScore: 51, highRiskRoutes: 0, totalMiles: 590, topRisk: 'Route 130' },
    { driver: 'Steven Adams', routesCovered: 8, avgRiskScore: 65, highRiskRoutes: 2, totalMiles: 980, topRisk: 'NJ Parkway' }
  ];

  // Functions after all state/data
  const deleteDriver = (driverId) => {
    if (window.confirm('Are you sure you want to remove this driver?')) {
      setDrivers(drivers.filter(d => d.id !== driverId));
    }
  };

  const getFilteredDrivers = () => {
    let filtered = driverRouteSummary;
    
    if (driverFilters.driver !== 'All Drivers') {
      filtered = filtered.filter(d => d.driver === driverFilters.driver);
    }
    
    // Note: Time range filter would filter based on when routes were driven
    // For now showing all data regardless of time range selection
    
    return filtered;
  };

  const getPaginatedDrivers = () => {
    const filtered = getFilteredDrivers();
    const startIndex = (currentPage - 1) * driversPerPage;
    const endIndex = startIndex + driversPerPage;
    return filtered.slice(startIndex, endIndex);
  };

  const totalPages = Math.ceil(getFilteredDrivers().length / driversPerPage);

  const downloadDriverCSV = () => {
    const filtered = getFilteredDrivers();
    const headers = ['Driver', 'Routes Covered', 'Avg Risk Score', 'High-Risk Routes', 'Total Miles', 'Highest Risk Route'];
    const csvData = filtered.map(d => [d.driver, d.routesCovered, d.avgRiskScore, d.highRiskRoutes, d.totalMiles, d.topRisk]);
    const csv = [headers, ...csvData].map(row => row.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `route-risk-by-driver-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
  };

  // Location coordinates database (case-insensitive matching)
  const getLocationCoordinates = (query) => {
    const queryLower = query.toLowerCase();
    const locations = {
      'pennsylvania': { lat: 40.2732, lng: -76.8867, zoom: 7 },
      'new york': { lat: 42.6526, lng: -73.7562, zoom: 7 },
      'i-95': { lat: 39.7, lng: -75.5, zoom: 8 },
      'route 1': { lat: 40.5, lng: -74.3, zoom: 9 },
      '19104': { lat: 39.9526, lng: -75.1652, zoom: 12 },
      'california': { lat: 36.7783, lng: -119.4179, zoom: 6 },
      'texas': { lat: 31.9686, lng: -99.9018, zoom: 6 },
      'nj turnpike': { lat: 40.3, lng: -74.5, zoom: 9 },
      'new jersey': { lat: 40.0583, lng: -74.4057, zoom: 8 },
      'florida': { lat: 27.6648, lng: -81.5158, zoom: 6 },
      'chicago': { lat: 41.8781, lng: -87.6298, zoom: 10 },
      'illinois': { lat: 40.6331, lng: -89.3985, zoom: 7 },
      'los angeles': { lat: 34.0522, lng: -118.2437, zoom: 10 },
      'houston': { lat: 29.7604, lng: -95.3698, zoom: 10 }
    };
    
    return locations[queryLower] || { lat: 39.8283, lng: -98.5795, zoom: 4 };
  };

  const handleQuerySubmit = () => {
    const coords = getLocationCoordinates(locationQuery);
    setHeatmapCenter([coords.lat, coords.lng]);
    setHeatmapZoom(coords.zoom);
    setShowHeatmap(true);
  };

  const handleGPSUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setUploadedFileName(file.name);
      // Simulate centering on uploaded route (e.g., Philadelphia area)
      setHeatmapCenter([39.9526, -75.1652]);
      setHeatmapZoom(10);
      setShowHeatmap(true);
    }
  };

  const downloadRiskIndexes = () => {
    const headers = ['Location', 'Latitude', 'Longitude', 'Total Risk', 'Hard Braking', 'Speeding', 'Harsh Acceleration', 'Sharp Turns'];
    const csvData = getHeatmapData().map(r => [
      r.city, r.lat, r.lng, r.totalEvents, r.hardBraking, r.speeding, r.harshAcceleration, r.sharpTurns || 0
    ]);
    const csv = [headers, ...csvData].map(row => row.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `route-risk-indexes-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
  };

  // Generate 100+ granular location points
  const generateGranularPoints = (baseLat, baseLng, count, stateName, cityName) => {
    const points = [];
    const radius = 0.15; // Degrees spread
    
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * 2 * Math.PI;
      const distance = Math.random() * radius;
      const lat = baseLat + Math.cos(angle) * distance;
      const lng = baseLng + Math.sin(angle) * distance;
      
      const hour = Math.floor(Math.random() * 24);
      const isDayTime = hour >= 6 && hour < 20;
      const isRushHour = (hour >= 7 && hour <= 9) || (hour >= 16 && hour <= 19);
      
      const weatherRand = Math.random();
      const weather = weatherRand > 0.7 ? 'Clear' : weatherRand > 0.5 ? 'Rain' : weatherRand > 0.3 ? 'Clear' : 'Fog';
      
      const roadTypes = ['Highway', 'Urban Street', 'Residential', 'Rural Road', 'Interstate'];
      const roadType = roadTypes[Math.floor(Math.random() * roadTypes.length)];
      
      let baseRisk = 30 + Math.random() * 40;
      if (weather === 'Rain') baseRisk += 15;
      if (weather === 'Fog') baseRisk += 20;
      if (!isDayTime) baseRisk -= 5;
      if (isRushHour) baseRisk += 12;
      if (roadType === 'Interstate' || roadType === 'Highway') baseRisk += 8;
      
      points.push({
        state: stateName,
        city: cityName,
        lat: parseFloat(lat.toFixed(6)),
        lng: parseFloat(lng.toFixed(6)),
        totalEvents: Math.floor(baseRisk / 5),
        hardBraking: Math.floor(Math.random() * 8),
        speeding: Math.floor(Math.random() * 7),
        harshAcceleration: Math.floor(Math.random() * 5),
        sharpTurns: Math.floor(Math.random() * 3),
        dayNightRisk: isDayTime ? 65 : 45,
        weatherRisk: weather === 'Clear' ? 50 : weather === 'Rain' ? 75 : 85,
        timeRisk: isRushHour ? 80 : isDayTime ? 60 : 40,
        roadTypeRisk: roadType === 'Interstate' ? 70 : roadType === 'Highway' ? 65 : roadType === 'Urban Street' ? 60 : roadType === 'Residential' ? 35 : 30,
        weather,
        hour,
        roadType,
        isDayTime
      });
    }
    
    return points;
  };

  const getHeatmapData = () => {
    const allRegions = [
      // Generate 100+ points across major cities
      ...generateGranularPoints(40.7128, -74.0060, 25, 'New York', 'New York City'),
      ...generateGranularPoints(39.9526, -75.1652, 20, 'Pennsylvania', 'Philadelphia'),
      ...generateGranularPoints(34.0522, -118.2437, 20, 'California', 'Los Angeles'),
      ...generateGranularPoints(41.8781, -87.6298, 15, 'Illinois', 'Chicago'),
      ...generateGranularPoints(29.7604, -95.3698, 12, 'Texas', 'Houston'),
      ...generateGranularPoints(33.4484, -112.0740, 10, 'Arizona', 'Phoenix'),
      ...generateGranularPoints(37.7749, -122.4194, 12, 'California', 'San Francisco'),
      ...generateGranularPoints(42.3314, -83.0458, 10, 'Michigan', 'Detroit'),
      ...generateGranularPoints(39.2904, -76.6122, 10, 'Maryland', 'Baltimore'),
      ...generateGranularPoints(40.7357, -74.1724, 12, 'New Jersey', 'Newark'),
      ...generateGranularPoints(25.7617, -80.1918, 10, 'Florida', 'Miami'),
      ...generateGranularPoints(47.6062, -122.3321, 10, 'Washington', 'Seattle')
    ];

    let filteredRegions = allRegions;
    
    // MODE 1: Location Query - Show risk for specific location using all Nexar data
    if (locationQuery) {
      const queryLower = locationQuery.toLowerCase();
      
      // Filter by state or city name
      filteredRegions = allRegions.filter(region => 
        region.state.toLowerCase().includes(queryLower) ||
        region.city.toLowerCase().includes(queryLower) ||
        queryLower.includes(region.state.toLowerCase()) ||
        queryLower.includes(region.city.toLowerCase())
      );
      
      // If query looks like a road/highway, show nearby regions
      if (queryLower.includes('i-') || queryLower.includes('route') || queryLower.includes('turnpike')) {
        // For highways, show regions along the corridor (e.g., I-95 = PA, NJ, NY)
        if (queryLower.includes('95')) {
          filteredRegions = allRegions.filter(r => ['Pennsylvania', 'New Jersey', 'New York', 'Maryland'].includes(r.state));
        } else if (queryLower.includes('turnpike')) {
          filteredRegions = allRegions.filter(r => ['New Jersey', 'Pennsylvania'].includes(r.state));
        }
      }
    }
    // MODE 2: Driver Selection - Show risk for that driver's routes using all Nexar data
    else if (selectedDriver && selectedDriver !== 'Select a Driver...' && selectedDriver !== 'All Drivers') {
      const driverRegions = {
        'John Smith': ['Pennsylvania', 'New Jersey', 'New York', 'Maryland'],
        'Sarah Johnson': ['Pennsylvania', 'Illinois'],
        'Mike Davis': ['Florida'],
        'Emily Chen': ['California'],
        'David Wilson': ['New York', 'Texas']
      };
      const allowedStates = driverRegions[selectedDriver] || [];
      filteredRegions = allRegions.filter(r => allowedStates.includes(r.state));
    }
    // MODE 3: Uploaded GPS - Show route-specific risk
    else if (uploadedFileName) {
      // Show regions based on uploaded route
      filteredRegions = allRegions.filter(r => ['Pennsylvania', 'New Jersey'].includes(r.state));
    }

    return filteredRegions.map(region => {
      let riskScore = region.totalEvents;
      
      // Apply risk dimension
      if (riskDimension === 'Hard Braking Risk') {
        riskScore = region.hardBraking;
      } else if (riskDimension === 'Speeding Risk') {
        riskScore = region.speeding;
      } else if (riskDimension === 'Harsh Acceleration Risk') {
        riskScore = region.harshAcceleration;
      } else if (riskDimension === 'Sharp Turn Risk') {
        riskScore = region.sharpTurns;
      } else if (riskDimension === 'Day/Night Risk') {
        riskScore = Math.floor(region.dayNightRisk / 10);
      } else if (riskDimension === 'Weather Risk') {
        riskScore = Math.floor(region.weatherRisk / 10);
      } else if (riskDimension === 'Time of Day Risk') {
        riskScore = Math.floor(region.timeRisk / 10);
      } else if (riskDimension === 'Road Type Risk') {
        riskScore = Math.floor(region.roadTypeRisk / 10);
      }
      
      return {
        ...region,
        displayEvents: riskScore
      };
    });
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

  return (
    <div className="space-y-6">
      {/* Compact Header */}
      <div className="bg-gradient-to-r from-purple-50 to-purple-100 border border-purple-200 rounded-xl p-5 shadow-lg">
        <div className="flex items-start justify-between gap-6">
          <div className="flex items-start gap-3 flex-1">
            <div className="p-2 bg-[#5b4b9d] rounded-lg">
              <MapPin className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">Route & Road Segment Risk Intelligence</h1>
              <p className="text-sm text-gray-600 mt-1.5 max-w-3xl leading-tight">
                Query any location (state, road, corridor, ZIP) or driver to get instant road risk scores using Nexar's aggregated dashcam network data. Analyze risk across 8 dimensions (weather, time of day, road type) with interactive heatmaps and driver-specific route intelligence. No hardware installation required.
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
                Upload GPS Data
              </button>
            </div>
          </div>
        </div>

        {/* Data Sources Help Panel */}
        {showDataSourcesHelp && (
          <div className="mt-4 p-4 bg-white rounded-lg border border-purple-200">
            <h4 className="text-sm font-semibold text-gray-900 mb-3">Data Sources & How It Works</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h5 className="text-xs font-semibold text-gray-800 mb-2">Where Road Risk Data Comes From:</h5>
                <div className="space-y-1.5 text-xs text-gray-700">
                  <div className="flex items-start gap-2">
                    <span className="text-[#5b4b9d]">•</span>
                    <span><strong>Nexar's Dashcam Network:</strong> Aggregated data from millions of miles driven</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-[#5b4b9d]">•</span>
                    <span><strong>API Access:</strong> Query any location instantly - no data upload required</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-[#5b4b9d]">•</span>
                    <span><strong>GPS Route Upload (Optional):</strong> Upload your driver's GPS tracks for route-specific analysis</span>
                  </div>
                </div>
              </div>
              <div>
                <h5 className="text-xs font-semibold text-gray-800 mb-2">How Data Associates to Your Drivers:</h5>
                <div className="space-y-1.5 text-xs text-gray-700">
                  <div className="flex items-start gap-2">
                    <span className="text-[#5b4b9d]">•</span>
                    <span><strong>Option A:</strong> Query location → Get risk from all Nexar aggregated data (no driver assignment needed)</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-[#5b4b9d]">•</span>
                    <span><strong>Option B:</strong> Select driver → Upload their GPS routes → See risk for their specific paths</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-[#5b4b9d]">•</span>
                    <span>Risk scores calculated using Nexar's aggregated dashcam network data</span>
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

        {/* Upload GPS Data Panel */}
        {showUploadData && (
          <div className="mt-4 p-4 bg-white rounded-lg border border-purple-200">
            <h4 className="text-sm font-semibold text-gray-900 mb-3">Upload GPS Route Data & Assign to Driver</h4>
            <div className="p-3 border border-gray-200 rounded-lg">
              <div className="flex gap-3">
                <select 
                  value={selectedDriver} 
                  onChange={(e) => setSelectedDriver(e.target.value)} 
                  className="px-4 py-2 border border-gray-300 rounded-lg text-sm"
                >
                  <option>Select Driver</option>
                  {drivers.map(d => (<option key={d.id}>{d.name}</option>))}
                </select>
                <label className="flex-1 flex items-center justify-center gap-2 px-4 py-3 border-2 border-dashed border-purple-300 rounded-lg hover:border-[#5b4b9d] hover:bg-purple-50 transition-all cursor-pointer">
                  <Upload className="w-4 h-4 text-[#5b4b9d]" />
                  <span className="text-sm font-medium text-gray-700">
                    {uploadedFileName || 'Upload GPS data (GPX, KML, CSV)'}
                  </span>
                  <input type="file" className="hidden" accept=".gpx,.kml,.csv,.json" onChange={handleGPSUpload} />
                </label>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Query Location Risk OR Driver Routes */}
      <div className="bg-white border border-purple-200 rounded-xl p-6 shadow-lg">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Get Risk Intelligence</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Option 1: Query by Location */}
          <div className="p-4 border-2 border-purple-200 rounded-lg">
            <h4 className="text-sm font-semibold text-gray-900 mb-3">Query Risk by Location</h4>
            <p className="text-xs text-gray-600 mb-3">Get risk for any state, road, corridor, or ZIP code using all Nexar aggregated data</p>
            <div className="space-y-3">
              <input
                type="text"
                placeholder="e.g., New York, I-95, NJ Turnpike, 19104..."
                value={locationQuery}
                onChange={(e) => {
                  setLocationQuery(e.target.value);
                  setSelectedDriver('Select a Driver...'); // Reset driver selection
                }}
                onKeyPress={(e) => e.key === 'Enter' && handleQuerySubmit()}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg text-sm"
              />
              <button
                onClick={handleQuerySubmit}
                disabled={!locationQuery}
                className="w-full px-6 py-3 bg-[#5b4b9d] text-white rounded-lg text-sm font-semibold hover:bg-[#6d5ba7] disabled:bg-gray-300 disabled:cursor-not-allowed"
              >
                <Search className="w-4 h-4 inline mr-2" />
                Get Location Risk Map
              </button>
              <p className="text-xs text-gray-500">Examples: Pennsylvania, I-95, Chicago, 19104</p>
            </div>
          </div>

          {/* Option 2: Query by Driver */}
          <div className="p-4 border-2 border-purple-200 rounded-lg">
            <h4 className="text-sm font-semibold text-gray-900 mb-3">Query Risk by Driver Routes</h4>
            <p className="text-xs text-gray-600 mb-3">Get risk analysis for a specific driver's routes using all Nexar data</p>
            <div className="space-y-3">
              <select 
                value={selectedDriver} 
                onChange={(e) => {
                  setSelectedDriver(e.target.value);
                  setLocationQuery(''); // Reset location query
                }}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg text-sm"
              >
                <option>Select a Driver...</option>
                {drivers.map(d => (<option key={d.id}>{d.name}</option>))}
              </select>
              <button
                onClick={() => {
                  if (selectedDriver && selectedDriver !== 'Select a Driver...') {
                    // Center map on driver's primary region
                    const driverCenters = {
                      'John Smith': { lat: 40.0, lng: -75.0, zoom: 7 }, // Northeast corridor
                      'Sarah Johnson': { lat: 41.0, lng: -88.0, zoom: 7 }, // IL/PA region
                      'Mike Davis': { lat: 27.0, lng: -80.5, zoom: 7 }, // Florida
                      'Emily Chen': { lat: 36.0, lng: -119.0, zoom: 6 }, // California
                      'David Wilson': { lat: 40.0, lng: -96.0, zoom: 5 } // NY/TX (wide)
                    };
                    const coords = driverCenters[selectedDriver] || { lat: 39.8283, lng: -98.5795, zoom: 4 };
                    setHeatmapCenter([coords.lat, coords.lng]);
                    setHeatmapZoom(coords.zoom);
                    setShowHeatmap(true);
                  }
                }}
                disabled={!selectedDriver || selectedDriver === 'Select a Driver...'}
                className="w-full px-6 py-3 bg-[#5b4b9d] text-white rounded-lg text-sm font-semibold hover:bg-[#6d5ba7] disabled:bg-gray-300 disabled:cursor-not-allowed"
              >
                <MapPin className="w-4 h-4 inline mr-2" />
                Get Driver Route Risk Map
              </button>
              <p className="text-xs text-gray-500">Shows all locations where this driver operates</p>
            </div>
          </div>
        </div>
      </div>

      {/* Heatmap Output - Always shown when query/upload submitted */}
      {showHeatmap && (
        <div className="bg-white border border-purple-200 rounded-xl p-6 shadow-lg">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-lg font-semibold text-gray-900">
                {locationQuery 
                  ? `Risk Heatmap: ${locationQuery}` 
                  : selectedDriver && selectedDriver !== 'Select a Driver...' && selectedDriver !== 'All Drivers'
                    ? `Risk Heatmap: ${selectedDriver}'s Routes`
                    : uploadedFileName 
                      ? `GPS Route Analysis: ${uploadedFileName}`
                      : 'Risk Heatmap'}
              </h3>
              <p className="text-xs text-gray-600 mt-1">
                {locationQuery 
                  ? `Showing ${riskDimension.toLowerCase()} for this location using all Nexar aggregated dashcam data`
                  : selectedDriver && selectedDriver !== 'Select a Driver...' && selectedDriver !== 'All Drivers'
                    ? `Showing ${riskDimension.toLowerCase()} for ${selectedDriver}'s driving routes using all Nexar data`
                    : `Geographic ${riskDimension.toLowerCase()} distribution based on Nexar's aggregated dashcam network data`}
                {' • '}Displaying {getHeatmapData().length} location points
              </p>
            </div>
            <div className="flex gap-2">
              <select
                value={riskDimension}
                onChange={(e) => setRiskDimension(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium"
              >
                <option>Overall Risk</option>
                <optgroup label="Event Type Risks">
                  <option>Hard Braking Risk</option>
                  <option>Speeding Risk</option>
                  <option>Harsh Acceleration Risk</option>
                  <option>Sharp Turn Risk</option>
                </optgroup>
                <optgroup label="Contextual Risks">
                  <option>Weather Risk</option>
                  <option>Time of Day Risk</option>
                  <option>Day/Night Risk</option>
                  <option>Road Type Risk</option>
                </optgroup>
              </select>
              
              <button
                onClick={downloadRiskIndexes}
                className="flex items-center gap-2 px-4 py-2 bg-[#5b4b9d] text-white rounded-lg text-sm font-semibold hover:bg-[#6d5ba7]"
              >
                <Download className="w-4 h-4" />
                Download Risk Indexes
              </button>
            </div>
          </div>

          {/* Map with dynamic center/zoom */}
          <div className="relative" style={{ height: '500px' }}>
            <div className="absolute inset-0">
              <RiskHeatmap 
                data={getHeatmapData()} 
                eventType={riskDimension}
                driver={selectedDriver}
                center={heatmapCenter}
                zoom={heatmapZoom}
                gpsRoute={selectedDriver && selectedDriver !== 'Select a Driver...' && selectedDriver !== 'All Drivers' && data.driverGPSRoutes[selectedDriver] ? 
                  data.driverGPSRoutes[selectedDriver]
                  : null
                }
                useContextualLegend={true}
              />
            </div>
          </div>
        </div>
      )}


      {/* Risk Factor Breakdowns - Always show when map is visible */}
      {showHeatmap && (
        <div className="space-y-6">
          {(() => {
            let locationData = null;
            
            // PRIORITY 1: If driver selected (not location query), use driver name
            if (selectedDriver && selectedDriver !== 'Select a Driver...' && selectedDriver !== 'All Drivers' && !locationQuery) {
              locationData = {
                location: selectedDriver,
                overallRisk: 65,
                riskByTime: {
                  '0-6': { risk: 35, incidents: 8, description: 'Midnight-6AM: Low traffic, some drunk driving risk' },
                  '6-10': { risk: 72, incidents: 45, description: '6-10AM: Morning rush hour, high congestion' },
                  '10-16': { risk: 55, incidents: 32, description: '10AM-4PM: Moderate traffic, delivery activity' },
                  '16-20': { risk: 82, incidents: 62, description: '4-8PM: Evening rush, highest risk period' },
                  '20-24': { risk: 42, incidents: 18, description: '8PM-Midnight: Decreasing traffic' }
                },
                riskByDayNight: {
                  day: { risk: 68, incidents: 135, percentage: 76, description: '6AM-8PM operations' },
                  night: { risk: 40, incidents: 30, percentage: 24, description: '8PM-6AM operations' }
                },
                riskByWeather: {
                  clear: { risk: 58, incidents: 105, percentage: 64, description: 'Normal conditions' },
                  rain: { risk: 80, incidents: 48, percentage: 29, description: 'Wet roads, reduced visibility' },
                  snow: { risk: 88, incidents: 8, percentage: 5, description: 'Slippery conditions' },
                  fog: { risk: 75, incidents: 4, percentage: 2, description: 'Low visibility' }
                },
                totalIncidents: 165
              };
            }
            // PRIORITY 2: If location queried, find existing or generate for location
            else if (locationQuery) {
              if (data.locationRiskDetails) {
                locationData = data.locationRiskDetails.find(loc => 
                  loc.location.toLowerCase().includes(locationQuery.toLowerCase()) || 
                  loc.state.toLowerCase().includes(locationQuery.toLowerCase())
                );
              }
              
              if (!locationData) {
                locationData = {
                  location: locationQuery,
                  overallRisk: 65,
                  riskByTime: {
                    '0-6': { risk: 35, incidents: 8, description: 'Midnight-6AM: Low traffic, some drunk driving risk' },
                    '6-10': { risk: 72, incidents: 45, description: '6-10AM: Morning rush hour, high congestion' },
                    '10-16': { risk: 55, incidents: 32, description: '10AM-4PM: Moderate traffic, delivery activity' },
                    '16-20': { risk: 82, incidents: 62, description: '4-8PM: Evening rush, highest risk period' },
                    '20-24': { risk: 42, incidents: 18, description: '8PM-Midnight: Decreasing traffic' }
                  },
                  riskByDayNight: {
                    day: { risk: 68, incidents: 135, percentage: 76, description: '6AM-8PM operations' },
                    night: { risk: 40, incidents: 30, percentage: 24, description: '8PM-6AM operations' }
                  },
                  riskByWeather: {
                    clear: { risk: 58, incidents: 105, percentage: 64, description: 'Normal conditions' },
                    rain: { risk: 80, incidents: 48, percentage: 29, description: 'Wet roads, reduced visibility' },
                    snow: { risk: 88, incidents: 8, percentage: 5, description: 'Slippery conditions' },
                    fog: { risk: 75, incidents: 4, percentage: 2, description: 'Low visibility' }
                  },
                  totalIncidents: 165
                };
              }
            }
            
            return locationData ? (
              <div className="bg-white border border-purple-200 rounded-xl p-6 shadow-lg">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Risk Factor Analysis: {locationData.location}</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  
                  {/* Risk by Hour of Day */}
                  <div>
                    <h4 className="text-sm font-semibold text-gray-900 mb-3 flex items-center gap-2">
                      <Clock className="w-4 h-4 text-[#5b4b9d]" />
                      Risk by Hour of Day
                    </h4>
                    <div className="space-y-2">
                      {Object.entries(locationData.riskByTime).map(([timeRange, data]) => (
                        <div key={timeRange} className="p-2 bg-gray-50 rounded">
                          <div className="flex justify-between items-center mb-1">
                            <span className="text-xs font-semibold text-gray-700">{timeRange === '0-6' ? 'Midnight-6AM' : timeRange === '6-10' ? '6-10AM' : timeRange === '10-16' ? '10AM-4PM' : timeRange === '16-20' ? '4-8PM' : '8PM-Midnight'}</span>
                            <span className="text-sm font-bold text-[#5b4b9d]">{data.risk}</span>
                          </div>
                          <div className="w-full h-1 bg-gray-200 rounded-full overflow-hidden">
                            <div className="h-full bg-gradient-to-r from-green-500 via-yellow-500 to-red-500" style={{width: `${data.risk}%`}}></div>
                          </div>
                          <p className="text-xs text-gray-600 mt-1">{data.description}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Risk by Day/Night */}
                  <div>
                    <h4 className="text-sm font-semibold text-gray-900 mb-3 flex items-center gap-2">
                      <Sun className="w-4 h-4 text-[#5b4b9d]" />
                      Risk by Day/Night
                    </h4>
                    <div className="space-y-3">
                      <div className="p-3 bg-yellow-50 border border-yellow-200 rounded">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm font-semibold flex items-center gap-1">
                            <Sun className="w-4 h-4 text-yellow-600" />
                            Daytime (6AM-8PM)
                          </span>
                          <span className="text-lg font-bold text-[#5b4b9d]">{locationData.riskByDayNight.day.risk}</span>
                        </div>
                        <div className="text-xs text-gray-700">
                          <div>Incidents: {locationData.riskByDayNight.day.incidents}</div>
                          <div>Coverage: {locationData.riskByDayNight.day.percentage}%</div>
                        </div>
                      </div>
                      
                      <div className="p-3 bg-blue-50 border border-blue-200 rounded">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm font-semibold flex items-center gap-1">
                            <Moon className="w-4 h-4 text-blue-600" />
                            Nighttime (8PM-6AM)
                          </span>
                          <span className="text-lg font-bold text-[#5b4b9d]">{locationData.riskByDayNight.night.risk}</span>
                        </div>
                        <div className="text-xs text-gray-700">
                          <div>Incidents: {locationData.riskByDayNight.night.incidents}</div>
                          <div>Coverage: {locationData.riskByDayNight.night.percentage}%</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Risk by Weather */}
                  <div>
                    <h4 className="text-sm font-semibold text-gray-900 mb-3 flex items-center gap-2">
                      <Cloud className="w-4 h-4 text-[#5b4b9d]" />
                      Risk by Weather
                    </h4>
                    <div className="space-y-2">
                      {Object.entries(locationData.riskByWeather).map(([condition, data]) => (
                        data.percentage > 0 && (
                          <div key={condition} className="p-2 bg-gray-50 rounded">
                            <div className="flex justify-between items-center mb-1">
                              <span className="text-xs font-semibold text-gray-700 capitalize">{condition}</span>
                              <span className="text-sm font-bold text-[#5b4b9d]">{data.risk}</span>
                            </div>
                            <div className="text-xs text-gray-600">
                              {data.incidents} incidents ({data.percentage}%)
                            </div>
                          </div>
                        )
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ) : null;
          })()}
        </div>
      )}

      {/* Driver Route Risk Summary */}
      <div className="bg-white border border-purple-200 rounded-xl p-6 shadow-lg">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Route Risk Score by Driver</h3>
            <p className="text-xs text-gray-600 mt-1">Aggregated route risk metrics per driver based on their driving patterns</p>
          </div>
          <div className="flex gap-2">
            <select
              value={driverFilters.driver}
              onChange={(e) => {
                setDriverFilters({...driverFilters, driver: e.target.value});
                setCurrentPage(1);
              }}
              className="px-4 py-2 border border-gray-300 rounded-lg text-sm"
            >
              <option>All Drivers</option>
              {Array.from(new Set(driverRouteSummary.map(d => d.driver))).map(name => (
                <option key={name}>{name}</option>
              ))}
            </select>
            
            <select
              value={driverFilters.timeRange}
              onChange={(e) => {
                setDriverFilters({...driverFilters, timeRange: e.target.value});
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
              onClick={downloadDriverCSV}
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
                <th className="text-center py-3 px-4 text-xs font-semibold text-gray-600 uppercase">Routes Covered</th>
                <th className="text-center py-3 px-4 text-xs font-semibold text-gray-600 uppercase">Avg Risk Score</th>
                <th className="text-center py-3 px-4 text-xs font-semibold text-gray-600 uppercase">High-Risk Routes</th>
                <th className="text-center py-3 px-4 text-xs font-semibold text-gray-600 uppercase">Total Miles</th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-gray-600 uppercase">Highest Risk Route</th>
              </tr>
            </thead>
            <tbody>
              {getPaginatedDrivers().map((driver, index) => (
                <tr key={index} className="border-b border-gray-100 hover:bg-purple-50 transition-colors">
                  <td className="py-3 px-4 font-medium text-gray-900">{driver.driver}</td>
                  <td className="py-3 px-4 text-center text-gray-900">{driver.routesCovered}</td>
                  <td className="py-3 px-4 text-center">
                    <div className="flex items-center justify-center gap-2">
                      <div className="w-16 h-2 rounded-full bg-gray-200 overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-green-500 via-yellow-500 to-red-500" style={{ width: `${driver.avgRiskScore}%` }} />
                      </div>
                      <span className="text-sm font-bold">{driver.avgRiskScore}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-center">
                    <span className={`text-sm font-semibold ${driver.highRiskRoutes > 0 ? 'text-red-600' : 'text-green-600'}`}>
                      {driver.highRiskRoutes}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-center text-gray-900">{driver.totalMiles.toLocaleString()}</td>
                  <td className="py-3 px-4 text-sm text-gray-700">{driver.topRisk}</td>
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
                      ? 'bg-[#5b4b9d] text-white border-[#5b4b9d]'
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

export default RouteRisk;
