import React, { useState } from 'react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Award, TrendingUp, Users, Upload, Trash2, AlertTriangle, HelpCircle, Download, ChevronDown, ChevronRight } from 'lucide-react';
import { generateTrainingScoringData } from '../../data/nexarServicesData';

const TrainingScoring = () => {
  const data = generateTrainingScoringData();
  const [showDataSourcesHelp, setShowDataSourcesHelp] = useState(false);
  const [showManageDrivers, setShowManageDrivers] = useState(false);
  const [showUploadData, setShowUploadData] = useState(false);
  const [selectedDriver, setSelectedDriver] = useState('John Smith');
  const [expandedVideoRow, setExpandedVideoRow] = useState(null);
  
  // Filters for video analysis table
  const [videoFilters, setVideoFilters] = useState({
    eventType: 'All Event Types',
    driver: 'All Drivers',
    timeRange: 'All Time'
  });
  
  // Filters for driver summary table
  const [driverSummaryFilters, setDriverSummaryFilters] = useState({
    driver: 'All Drivers',
    timeRange: 'All Time'
  });
  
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

  const getFilteredVideos = () => {
    let filtered = data.realWorldVideoAnalysis;
    
    if (videoFilters.eventType !== 'All Event Types') {
      filtered = filtered.filter(v => v.eventType === videoFilters.eventType);
    }
    
    if (videoFilters.driver !== 'All Drivers') {
      filtered = filtered.filter(v => v.driver === videoFilters.driver);
    }
    
    return filtered;
  };

  const getFilteredDriverSummary = () => {
    let filtered = data.driverSummary;
    
    if (driverSummaryFilters.driver !== 'All Drivers') {
      filtered = filtered.filter(d => d.driver === driverSummaryFilters.driver);
    }
    
    return filtered;
  };

  const downloadVideoAnalysisCSV = () => {
    const filtered = getFilteredVideos();
    const headers = ['Video ID', 'Driver', 'Date', 'Event Type', 'Risk Score', 'Preventable', 'Reaction Time', 'BADAS Score', 'Findings'];
    const csvData = filtered.map(v => [v.id, v.driver, v.date, v.eventType, v.riskScore, v.preventable, v.reactionTime, v.badasScore, v.findings]);
    const csv = [headers, ...csvData].map(row => row.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `badas-video-analysis-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
  };

  const downloadDriverSummaryCSV = () => {
    const filtered = getFilteredDriverSummary();
    const headers = ['Driver', 'Videos Analyzed', 'Avg Risk Score', 'Preventable', 'Non-Preventable', 'Avg Reaction Time', 'Avg BADAS Score'];
    const csvData = filtered.map(d => [d.driver, d.videosAnalyzed, d.avgRiskScore, d.preventable, d.nonPreventable, d.avgReactionTime, d.avgBADASScore]);
    const csv = [headers, ...csvData].map(row => row.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `badas-driver-summary-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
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
              <Award className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">BADAS Video Intelligence Analysis</h1>
              <p className="text-sm text-gray-600 mt-1.5 max-w-3xl leading-tight">
                Analyzes insurer-provided dashcam footage to determine risk scores, preventability, and driver reaction time. Supports underwriting decisions, claims investigation, and coaching feedback with instant, high-quality analysis. No new equipment installation required.
              </p>
            </div>
          </div>

          <div className="flex flex-col items-end gap-3">
            <div className="flex items-center gap-3">
              <span className="px-3 py-1 bg-[#5b4b9d] text-white text-xs font-semibold rounded-full">ACTIVE</span>
              <span className="text-sm font-semibold text-gray-700">$X/driver/session</span>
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
                  <div className="flex items-start gap-2"><span className="text-[#5b4b9d]">•</span><span><strong>Dashcam Video Upload:</strong> Customer uploads incident/event videos from their fleet</span></div>
                  <div className="flex items-start gap-2"><span className="text-[#5b4b9d]">•</span><span><strong>Video Sources:</strong> Any dashcam system - no specific hardware required</span></div>
                  <div className="flex items-start gap-2"><span className="text-[#5b4b9d]">•</span><span><strong>Analysis Types:</strong> Risk scoring, preventability, reaction time assessment</span></div>
                </div>
              </div>
              <div>
                <h5 className="text-xs font-semibold text-gray-800 mb-2">How Data Associates to Drivers:</h5>
                <div className="space-y-1.5 text-xs text-gray-700">
                  <div className="flex items-start gap-2"><span className="text-[#5b4b9d]">1.</span><span>Assign drivers to vehicles using Manage Drivers</span></div>
                  <div className="flex items-start gap-2"><span className="text-[#5b4b9d]">2.</span><span>Upload video and select which driver was involved</span></div>
                  <div className="flex items-start gap-2"><span className="text-[#5b4b9d]">3.</span><span>BADAS analyzes video and attributes results to that driver</span></div>
                  <div className="flex items-start gap-2"><span className="text-[#5b4b9d]">4.</span><span>All BADAS scores and findings linked to driver profile</span></div>
                </div>
              </div>
            </div>
          </div>
        )}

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

        {showUploadData && (
          <div className="mt-4 p-4 bg-white rounded-lg border border-purple-200">
            <h4 className="text-sm font-semibold text-gray-900 mb-3">Upload Dashcam Video for BADAS Analysis</h4>
            <div className="p-3 border border-gray-200 rounded-lg">
              <h5 className="text-xs font-semibold text-gray-800 mb-2">Upload Incident/Event Video</h5>
              <div className="grid grid-cols-2 gap-2">
                <select value={selectedDriver} onChange={(e) => setSelectedDriver(e.target.value)} className="px-3 py-2 border border-gray-300 rounded text-xs">
                  {drivers.map(d => (<option key={d.id}>{d.name}</option>))}
                </select>
                <label className="flex items-center justify-center gap-2 px-3 py-2 border border-purple-300 rounded hover:bg-purple-50 cursor-pointer">
                  <Upload className="w-3 h-3 text-[#5b4b9d]" />
                  <span className="text-xs font-medium text-[#5b4b9d]">Upload Video (MP4/AVI)</span>
                  <input type="file" className="hidden" accept=".mp4,.avi,.mov" />
                </label>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard title="Videos Analyzed" value={data.summary.videosAnalyzed} subtitle="incidents" icon={Award} />
        <MetricCard title="Avg Risk Score" value={data.summary.avgRiskScore} subtitle="/100" icon={TrendingUp} />
        <MetricCard title="Preventable Incidents" value={`${data.summary.preventableIncidents}/${data.summary.videosAnalyzed}`} subtitle="ratio" icon={AlertTriangle} />
        <MetricCard title="Avg Reaction Time" value={data.summary.avgReactionTime} subtitle="average" icon={TrendingUp} />
      </div>

      {/* Real-World Video Analysis Results */}
      <div className="bg-white border border-purple-200 rounded-xl p-6 shadow-lg">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Real-World Dashcam Video Analysis</h3>
            <p className="text-xs text-gray-600 mt-1">BADAS analysis of actual driving events from insurer-provided dashcam footage</p>
          </div>
          <div className="flex gap-2">
            <select
              value={videoFilters.eventType}
              onChange={(e) => setVideoFilters({...videoFilters, eventType: e.target.value})}
              className="px-4 py-2 border border-gray-300 rounded-lg text-sm"
            >
              <option>All Event Types</option>
              <option>Rear-end collision</option>
              <option>Hard braking</option>
              <option>Lane change</option>
              <option>Sharp turn</option>
              <option>Following too close</option>
              <option>Emergency braking</option>
            </select>
            
            <select
              value={videoFilters.driver}
              onChange={(e) => setVideoFilters({...videoFilters, driver: e.target.value})}
              className="px-4 py-2 border border-gray-300 rounded-lg text-sm"
            >
              <option>All Drivers</option>
              {drivers.map(d => (<option key={d.id}>{d.name}</option>))}
            </select>
            
            <select
              value={videoFilters.timeRange}
              onChange={(e) => setVideoFilters({...videoFilters, timeRange: e.target.value})}
              className="px-4 py-2 border border-gray-300 rounded-lg text-sm"
            >
              <option>All Time</option>
              <option>Last 7 Days</option>
              <option>Last 30 Days</option>
              <option>Last 3 Months</option>
              <option>This Year</option>
            </select>
            
            <button onClick={downloadVideoAnalysisCSV} className="flex items-center gap-2 px-4 py-2 bg-[#5b4b9d] text-white rounded-lg text-sm font-semibold hover:bg-[#6d5ba7]">
              <Download className="w-4 h-4" />
              Download CSV
            </button>
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 text-xs font-semibold text-gray-600 uppercase w-10"></th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-gray-600 uppercase">Video ID</th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-gray-600 uppercase">Driver</th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-gray-600 uppercase">Date</th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-gray-600 uppercase">Event Type</th>
                <th className="text-center py-3 px-4 text-xs font-semibold text-gray-600 uppercase">Risk Score</th>
                <th className="text-center py-3 px-4 text-xs font-semibold text-gray-600 uppercase">Preventable?</th>
                <th className="text-center py-3 px-4 text-xs font-semibold text-gray-600 uppercase">Reaction Time</th>
                <th className="text-center py-3 px-4 text-xs font-semibold text-gray-600 uppercase">BADAS Score</th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-gray-600 uppercase">Findings</th>
              </tr>
            </thead>
            <tbody>
              {getFilteredVideos().map((video, index) => (
                <React.Fragment key={video.id}>
                <tr className="border-b border-gray-100 hover:bg-purple-50 transition-colors">
                  <td className="py-3 px-4">
                    <button 
                      onClick={() => setExpandedVideoRow(expandedVideoRow === video.id ? null : video.id)}
                      className="p-1 hover:bg-purple-100 rounded"
                    >
                      {expandedVideoRow === video.id ? 
                        <ChevronDown className="w-4 h-4 text-[#5b4b9d]" /> : 
                        <ChevronRight className="w-4 h-4 text-gray-400" />
                      }
                    </button>
                  </td>
                  <td className="py-3 px-4 font-mono text-xs text-gray-700">{video.id}</td>
                  <td className="py-3 px-4 font-medium text-gray-900">{video.driver}</td>
                  <td className="py-3 px-4 text-sm text-gray-700">{video.date}</td>
                  <td className="py-3 px-4 text-sm text-gray-700">{video.eventType}</td>
                  <td className="py-3 px-4 text-center">
                    <div className="flex items-center justify-center gap-2">
                      <div className="w-16 h-2 rounded-full bg-gray-200 overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-green-500 via-yellow-500 to-red-500" style={{ width: `${video.riskScore}%` }} />
                      </div>
                      <span className="text-sm font-bold">{video.riskScore}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-center">
                    <span className={`inline-block px-3 py-1 text-xs font-semibold rounded-full border ${
                      video.preventable === 'Yes' ? 'bg-red-100 text-red-700 border-red-300' : 'bg-green-100 text-green-700 border-green-300'
                    }`}>
                      {video.preventable}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-center text-sm font-medium text-gray-900">{video.reactionTime}</td>
                  <td className="py-3 px-4 text-center">
                    <span className="text-lg font-bold text-gray-900">{video.badasScore}</span>
                    <span className="text-xs text-gray-500">/100</span>
                  </td>
                  <td className="py-3 px-4 text-xs text-gray-600">{video.findings}</td>
                </tr>
                
                {/* Expanded Row - Show Video Player */}
                {expandedVideoRow === video.id && (
                  <tr>
                    <td colSpan="10" className="bg-purple-50 border-b border-gray-200">
                      <div className="p-6">
                        <div className="flex items-center justify-between mb-3">
                          <h4 className="text-sm font-semibold text-gray-900">BADAS Video Analysis: {video.id}</h4>
                        </div>
                        
                        <div className="bg-gray-900 rounded-lg overflow-hidden shadow-md" style={{height: '540px'}}>
                          <video 
                            controls 
                            preload="metadata"
                            className="w-full h-full object-contain"
                            style={{backgroundColor: '#1f2937'}}
                            autoPlay
                          >
                            <source src={`/${video.videoFile}`} type="video/mp4" />
                            Your browser does not support the video tag.
                          </video>
                        </div>
                        
                        <div className="mt-3 p-3 bg-white border border-purple-200 rounded">
                          <p className="text-sm text-gray-800">
                            <strong>Video ID:</strong> {video.id} • 
                            <strong className="ml-3">BADAS Analysis:</strong> {video.findings}
                          </p>
                        </div>
                      </div>
                    </td>
                  </tr>
                )}
                </React.Fragment>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Driver-Level Summary Results */}
      <div className="bg-white border border-purple-200 rounded-xl p-6 shadow-lg">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">BADAS Analysis Results by Driver</h3>
            <p className="text-xs text-gray-600 mt-1">Aggregated BADAS intelligence metrics per driver across all analyzed videos</p>
          </div>
          <div className="flex gap-2">
            <select
              value={driverSummaryFilters.driver}
              onChange={(e) => setDriverSummaryFilters({...driverSummaryFilters, driver: e.target.value})}
              className="px-4 py-2 border border-gray-300 rounded-lg text-sm"
            >
              <option>All Drivers</option>
              {drivers.map(d => (<option key={d.id}>{d.name}</option>))}
            </select>
            
            <select
              value={driverSummaryFilters.timeRange}
              onChange={(e) => setDriverSummaryFilters({...driverSummaryFilters, timeRange: e.target.value})}
              className="px-4 py-2 border border-gray-300 rounded-lg text-sm"
            >
              <option>All Time</option>
              <option>Last 7 Days</option>
              <option>Last 30 Days</option>
              <option>Last 3 Months</option>
              <option>This Year</option>
            </select>
            
            <button onClick={downloadDriverSummaryCSV} className="flex items-center gap-2 px-4 py-2 bg-[#5b4b9d] text-white rounded-lg text-sm font-semibold hover:bg-[#6d5ba7]">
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
                <th className="text-center py-3 px-4 text-xs font-semibold text-gray-600 uppercase">Videos Analyzed</th>
                <th className="text-center py-3 px-4 text-xs font-semibold text-gray-600 uppercase">Avg Risk Score</th>
                <th className="text-center py-3 px-4 text-xs font-semibold text-gray-600 uppercase">Preventable</th>
                <th className="text-center py-3 px-4 text-xs font-semibold text-gray-600 uppercase">Non-Preventable</th>
                <th className="text-center py-3 px-4 text-xs font-semibold text-gray-600 uppercase">Avg Reaction Time</th>
                <th className="text-center py-3 px-4 text-xs font-semibold text-gray-600 uppercase">Avg BADAS Score</th>
              </tr>
            </thead>
            <tbody>
              {getFilteredDriverSummary().map((driver, index) => (
                <tr key={index} className="border-b border-gray-100 hover:bg-purple-50 transition-colors">
                  <td className="py-3 px-4 font-medium text-gray-900">{driver.driver}</td>
                  <td className="py-3 px-4 text-center text-gray-900 font-medium">{driver.videosAnalyzed}</td>
                  <td className="py-3 px-4 text-center">
                    {driver.avgRiskScore > 0 ? (
                      <div className="flex items-center justify-center gap-2">
                        <div className="w-16 h-2 rounded-full bg-gray-200 overflow-hidden">
                          <div className="h-full bg-gradient-to-r from-green-500 via-yellow-500 to-red-500" style={{ width: `${driver.avgRiskScore}%` }} />
                        </div>
                        <span className="text-sm font-bold">{driver.avgRiskScore}</span>
                      </div>
                    ) : (
                      <span className="text-sm text-gray-400">-</span>
                    )}
                  </td>
                  <td className="py-3 px-4 text-center">
                    <span className="text-sm font-semibold text-red-600">{driver.preventable}</span>
                  </td>
                  <td className="py-3 px-4 text-center">
                    <span className="text-sm font-semibold text-green-600">{driver.nonPreventable}</span>
                  </td>
                  <td className="py-3 px-4 text-center text-sm font-medium text-gray-900">{driver.avgReactionTime}</td>
                  <td className="py-3 px-4 text-center">
                    {driver.avgBADASScore > 0 ? (
                      <>
                        <span className="text-lg font-bold text-gray-900">{driver.avgBADASScore}</span>
                        <span className="text-xs text-gray-500">/100</span>
                      </>
                    ) : (
                      <span className="text-sm text-gray-400">-</span>
                    )}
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

export default TrainingScoring;
