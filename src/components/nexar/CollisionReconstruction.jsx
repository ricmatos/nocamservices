import React, { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Video, Clock, DollarSign, CheckCircle, Upload, Users, Trash2, HelpCircle, ChevronDown, ChevronRight, Download, Plus } from 'lucide-react';

const CollisionReconstruction = () => {
  const [showDataSourcesHelp, setShowDataSourcesHelp] = useState(false);
  const [showManageDrivers, setShowManageDrivers] = useState(false);
  const [showUploadData, setShowUploadData] = useState(false);
  const [showNewRequest, setShowNewRequest] = useState(false);
  const [expandedRow, setExpandedRow] = useState(null);
  const [driverFilter, setDriverFilter] = useState('All Drivers');
  const [timeFilter, setTimeFilter] = useState('All Time');
  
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

  const [reconstructions, setReconstructions] = useState([
    {
      id: 'REC-2024-1021',
      date: '2024-10-21',
      vehicle: 'V-101',
      driver: 'John Smith',
      status: 'Concluded',
      projectedCost: 45000,
      actualCostSaved: 12500,
      turnaroundTime: '18 hrs',
      liabilityOutcome: 'Not At Fault - Other party 100%',
      videoFile: 'incident_1021.mp4',
      hasOutput: true
    },
    {
      id: 'REC-2024-0908',
      date: '2024-09-08',
      vehicle: 'V-103',
      driver: 'Mike Davis',
      status: 'Concluded',
      projectedCost: 28000,
      actualCostSaved: 8200,
      turnaroundTime: '24 hrs',
      liabilityOutcome: 'Shared - 30% at fault',
      videoFile: 'incident_0908.mp4',
      hasOutput: true
    },
    {
      id: 'REC-2024-1115',
      date: '2024-11-15',
      vehicle: 'V-102',
      driver: 'Sarah Johnson',
      status: 'In Process',
      projectedCost: 32000,
      actualCostSaved: null,
      turnaroundTime: 'In progress',
      liabilityOutcome: 'Under review',
      videoFile: 'incident_1115.mp4',
      hasOutput: false
    },
    {
      id: 'REC-2024-1018',
      date: '2024-10-18',
      vehicle: 'V-101',
      driver: 'John Smith',
      status: 'Concluded',
      projectedCost: 52000,
      actualCostSaved: 15800,
      turnaroundTime: '22 hrs',
      liabilityOutcome: 'Not At Fault - Clear evidence',
      videoFile: 'incident_1018.mp4',
      hasOutput: true
    },
    {
      id: 'REC-2024-1112',
      date: '2024-11-12',
      vehicle: 'V-102',
      driver: 'David Wilson',
      status: 'Pending',
      projectedCost: 38000,
      actualCostSaved: null,
      turnaroundTime: 'Queued',
      liabilityOutcome: 'Not started',
      videoFile: 'incident_1112.mp4',
      hasOutput: false
    }
  ]);

  const updateCostSaved = (id, value) => {
    setReconstructions(reconstructions.map(r => 
      r.id === id ? { ...r, actualCostSaved: parseFloat(value) || null } : r
    ));
  };

  const downloadReport = (recon) => {
    // Generate PDF report download
    const reportText = `Collision Reconstruction Report
Request ID: ${recon.id}
Date: ${recon.date}
Driver: ${recon.driver}
Vehicle: ${recon.vehicle}
Liability Outcome: ${recon.liabilityOutcome}
Projected Cost: $${recon.projectedCost.toLocaleString()}
Cost Saved: $${(recon.actualCostSaved || 0).toLocaleString()}
Turnaround: ${recon.turnaroundTime}
`;
    
    const blob = new Blob([reportText], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${recon.id}_reconstruction_report.txt`;
    a.click();
  };

  const downloadReconstructionsCSV = () => {
    const filtered = reconstructions.filter(r => driverFilter === 'All Drivers' || r.driver === driverFilter);
    const headers = ['Request ID', 'Date', 'Driver', 'Vehicle', 'Status', 'Projected Cost', 'Cost Saved', 'Turnaround', 'Liability Outcome'];
    const csvData = filtered.map(r => [r.id, r.date, r.driver, r.vehicle, r.status, r.projectedCost, r.actualCostSaved || 0, r.turnaroundTime, r.liabilityOutcome]);
    const csv = [headers, ...csvData].map(row => row.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `reconstruction-requests-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
  };

  // Calculate KPIs from actual data
  const completedReconstructions = reconstructions.filter(r => r.status === 'Concluded');
  const totalCostSaved = completedReconstructions.reduce((sum, r) => sum + (r.actualCostSaved || 0), 0);
  const avgCostSaved = completedReconstructions.length > 0 ? Math.round(totalCostSaved / completedReconstructions.length) : 0;
  const avgTurnaround = completedReconstructions.length > 0 ? 
    Math.round(completedReconstructions.reduce((sum, r) => sum + parseInt(r.turnaroundTime), 0) / completedReconstructions.length) : 0;
  const liabilitySuccess = completedReconstructions.length > 0 ? 
    Math.round((completedReconstructions.filter(r => r.liabilityOutcome.includes('Not At Fault')).length / completedReconstructions.length) * 100) : 0;

  const getStatusColor = (status) => {
    if (status === 'Concluded') return 'bg-green-100 text-green-700 border-green-300';
    if (status === 'In Process') return 'bg-yellow-100 text-yellow-700 border-yellow-300';
    return 'bg-gray-100 text-gray-700 border-gray-300';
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
              <Video className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">Collision Reconstruction</h1>
              <p className="text-sm text-gray-600 mt-1.5 max-w-3xl leading-tight">
                Builds comprehensive crash timeline and liability story using telematics and video data. Supports claims defense and litigation mitigation with detailed reconstruction analysis and speed/trajectory modeling.
              </p>
            </div>
          </div>

          <div className="flex flex-col items-end gap-3">
            <div className="flex items-center gap-3">
              <span className="px-3 py-1 bg-[#5b4b9d] text-white text-xs font-semibold rounded-full">ACTIVE</span>
              <span className="text-sm font-semibold text-gray-700">$X/incident</span>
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
                onClick={() => setShowNewRequest(!showNewRequest)}
                className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-semibold transition-all ${
                  showNewRequest ? 'bg-[#5b4b9d] text-white' : 'bg-white border border-purple-300 text-[#5b4b9d] hover:bg-purple-50'
                }`}
              >
                <Plus className="w-4 h-4" />
                New Request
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
                  <div className="flex items-start gap-2"><span className="text-[#5b4b9d]">•</span><span><strong>Incident Video:</strong> Upload dashcam footage from collision</span></div>
                  <div className="flex items-start gap-2"><span className="text-[#5b4b9d]">•</span><span><strong>Telematics Data:</strong> Speed, GPS, acceleration data before/during/after crash</span></div>
                  <div className="flex items-start gap-2"><span className="text-[#5b4b9d]">•</span><span><strong>Claim Info:</strong> Projected costs, parties involved</span></div>
                </div>
              </div>
              <div>
                <h5 className="text-xs font-semibold text-gray-800 mb-2">How It Works:</h5>
                <div className="space-y-1.5 text-xs text-gray-700">
                  <div className="flex items-start gap-2"><span className="text-[#5b4b9d]">1.</span><span>Submit reconstruction request with video + data</span></div>
                  <div className="flex items-start gap-2"><span className="text-[#5b4b9d]">2.</span><span>Nexar analyzes video, builds timeline, models speed/trajectory</span></div>
                  <div className="flex items-start gap-2"><span className="text-[#5b4b9d]">3.</span><span>Receive complete reconstruction report with liability determination</span></div>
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

        {/* New Reconstruction Request */}
        {showNewRequest && (
          <div className="mt-4 p-4 bg-white rounded-lg border border-purple-200">
            <h4 className="text-sm font-semibold text-gray-900 mb-3">Submit New Reconstruction Request</h4>
            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <select className="px-3 py-2 border border-gray-300 rounded text-sm">
                  <option>Select Driver</option>
                  {drivers.map(d => (<option key={d.id}>{d.name}</option>))}
                </select>
                <select className="px-3 py-2 border border-gray-300 rounded text-sm">
                  <option>Select Vehicle</option>
                  <option>V-101</option>
                  <option>V-102</option>
                  <option>V-103</option>
                </select>
              </div>
              <input type="number" placeholder="Projected Claim Cost ($)" className="w-full px-3 py-2 border border-gray-300 rounded text-sm" />
              <label className="flex items-center justify-center gap-2 px-4 py-8 border-2 border-dashed border-purple-300 rounded-lg hover:border-[#5b4b9d] hover:bg-purple-50 cursor-pointer">
                <Upload className="w-5 h-5 text-[#5b4b9d]" />
                <span className="text-sm font-medium">Upload Incident Video & Telematics Data</span>
                <input type="file" className="hidden" accept=".mp4,.avi,.mov,.csv,.json" multiple />
              </label>
              <button className="w-full px-4 py-3 bg-[#5b4b9d] text-white rounded-lg font-semibold hover:bg-[#6d5ba7]">
                Submit Reconstruction Request
              </button>
            </div>
          </div>
        )}
      </div>

      {/* KPIs - Calculate from real data */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard title="Reconstructions Completed" value={completedReconstructions.length} subtitle="incidents" icon={CheckCircle} />
        <MetricCard title="Avg Cost Saved" value={`$${avgCostSaved.toLocaleString()}`} subtitle="per case" icon={DollarSign} />
        <MetricCard title="Avg Turnaround Time" value={`${avgTurnaround} hrs`} subtitle="processing" icon={Clock} />
        <MetricCard title="Liability Success" value={`${liabilitySuccess}%`} subtitle="favorable outcomes" icon={CheckCircle} />
      </div>

      {/* Reconstruction Requests Timeline */}
      <div className="bg-white border border-purple-200 rounded-xl p-6 shadow-lg">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Reconstruction Requests</h3>
            <p className="text-xs text-gray-600 mt-1">Timeline of reconstruction requests - click concluded cases to view detailed analysis</p>
          </div>
          <div className="flex gap-2">
            <select
              value={driverFilter}
              onChange={(e) => setDriverFilter(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg text-sm"
            >
              <option>All Drivers</option>
              {drivers.map(d => (
                <option key={d.id}>{d.name}</option>
              ))}
            </select>
            <select
              value={timeFilter}
              onChange={(e) => setTimeFilter(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg text-sm"
            >
              <option>All Time</option>
              <option>Last 7 Days</option>
              <option>Last 30 Days</option>
              <option>Last 3 Months</option>
              <option>This Year</option>
            </select>
            <button onClick={downloadReconstructionsCSV} className="flex items-center gap-2 px-4 py-2 bg-[#5b4b9d] text-white rounded-lg text-sm font-semibold hover:bg-[#6d5ba7]">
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
                <th className="text-left py-3 px-4 text-xs font-semibold text-gray-600 uppercase">Request ID</th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-gray-600 uppercase">Date</th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-gray-600 uppercase">Driver</th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-gray-600 uppercase">Vehicle</th>
                <th className="text-center py-3 px-4 text-xs font-semibold text-gray-600 uppercase">Status</th>
                <th className="text-center py-3 px-4 text-xs font-semibold text-gray-600 uppercase">Projected Cost</th>
                <th className="text-center py-3 px-4 text-xs font-semibold text-gray-600 uppercase">Cost Saved</th>
                <th className="text-center py-3 px-4 text-xs font-semibold text-gray-600 uppercase">Turnaround</th>
              </tr>
            </thead>
            <tbody>
              {reconstructions.filter(r => driverFilter === 'All Drivers' || r.driver === driverFilter).map((recon, index) => (
                <React.Fragment key={recon.id}>
                  <tr className="border-b border-gray-100 hover:bg-purple-50 transition-colors">
                    <td className="py-3 px-4">
                      {recon.status === 'Concluded' ? (
                        <button 
                          onClick={() => setExpandedRow(expandedRow === recon.id ? null : recon.id)}
                          className="p-1 hover:bg-purple-100 rounded"
                        >
                          {expandedRow === recon.id ? 
                            <ChevronDown className="w-4 h-4 text-[#5b4b9d]" /> : 
                            <ChevronRight className="w-4 h-4 text-gray-400" />
                          }
                        </button>
                      ) : (
                        <div className="w-4 h-4"></div>
                      )}
                    </td>
                    <td className="py-3 px-4 font-medium text-gray-900">{recon.id}</td>
                    <td className="py-3 px-4 text-sm text-gray-700">{recon.date}</td>
                    <td className="py-3 px-4 text-sm text-gray-700">{recon.driver}</td>
                    <td className="py-3 px-4 text-sm text-gray-700">{recon.vehicle}</td>
                    <td className="py-3 px-4 text-center">
                      <span className={`inline-block px-3 py-1 text-xs font-semibold rounded-full border ${getStatusColor(recon.status)}`}>
                        {recon.status}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-center text-sm font-medium text-gray-900">${recon.projectedCost.toLocaleString()}</td>
                    <td className="py-3 px-4 text-center">
                      {recon.status === 'Concluded' ? (
                        <div className="flex items-center justify-center gap-1">
                          <span className="text-sm font-medium text-gray-600">$</span>
                          <input
                            type="number"
                            value={recon.actualCostSaved || ''}
                            onChange={(e) => updateCostSaved(recon.id, e.target.value)}
                            placeholder="0"
                            className="w-20 px-2 py-1 border border-gray-300 rounded text-sm text-center font-medium text-gray-900"
                          />
                        </div>
                      ) : (
                        <span className="text-sm text-gray-400">-</span>
                      )}
                    </td>
                    <td className="py-3 px-4 text-center text-sm text-gray-900">{recon.turnaroundTime}</td>
                  </tr>
                  
                  {/* Expanded Row - Show Reconstruction Output */}
                  {expandedRow === recon.id && recon.status === 'Concluded' && (
                    <tr>
                      <td colSpan="9" className="bg-purple-50 border-b border-gray-200">
                        <div className="p-6">
                          <div className="flex items-center justify-between mb-4">
                            <h4 className="text-sm font-semibold text-gray-900">Reconstruction Analysis: {recon.id}</h4>
                            <button 
                              onClick={() => downloadReport(recon)}
                              className="flex items-center gap-2 px-4 py-2 bg-[#5b4b9d] text-white rounded-lg text-sm font-semibold hover:bg-[#6d5ba7]"
                            >
                              <Download className="w-4 h-4" />
                              Download Report
                            </button>
                          </div>
                          
                          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                            {/* Video Player */}
                            <div className="space-y-3">
                              <h5 className="text-sm font-semibold text-gray-800">Reconstructed Video Evidence</h5>
                              <div className="bg-gray-900 rounded-lg overflow-hidden shadow-md relative" style={{height: '400px'}}>
                                <video 
                                  controls 
                                  preload="metadata"
                                  className="w-full h-full object-cover"
                                  style={{backgroundColor: '#1f2937'}}
                                >
                                  <source src="/sample_14_extrapolated.mp4" type="video/mp4" />
                                  Your browser does not support the video tag.
                                </video>
                              </div>
                              <div className="p-3 bg-white border border-purple-200 rounded text-xs text-gray-800">
                                <strong>Analysis:</strong> {recon.liabilityOutcome}. Evidence supports claims defense.
                              </div>
                            </div>

                            {/* Speed/Trajectory Chart */}
                            <div className="space-y-3">
                              <h5 className="text-sm font-semibold text-gray-800">Speed & Trajectory Analysis</h5>
                              <ResponsiveContainer width="100%" height={400}>
                                <LineChart data={[
                                  { time: 'T-10s', speed: 45, otherParty: 52 },
                                  { time: 'T-8s', speed: 44, otherParty: 52 },
                                  { time: 'T-6s', speed: 42, otherParty: 51 },
                                  { time: 'T-4s', speed: 38, otherParty: 50 },
                                  { time: 'T-2s', speed: 28, otherParty: 48 },
                                  { time: 'T-0s', speed: 0, otherParty: 22 }
                                ]}>
                                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                                  <XAxis dataKey="time" stroke="#6b7280" style={{ fontSize: '10px' }} />
                                  <YAxis stroke="#6b7280" style={{ fontSize: '10px' }} />
                                  <Tooltip />
                                  <Legend wrapperStyle={{ fontSize: '10px' }} />
                                  <Line type="monotone" dataKey="speed" stroke="#10b981" strokeWidth={2} name={`Your Vehicle (${recon.vehicle})`} />
                                  <Line type="monotone" dataKey="otherParty" stroke="#ef4444" strokeWidth={2} name="Other Party" />
                                </LineChart>
                              </ResponsiveContainer>
                              <div className="p-3 bg-white border border-gray-200 rounded text-xs text-gray-700">
                                <strong>Key Findings:</strong> Your vehicle decelerated properly over 6 seconds. Other party maintained speed until impact. Clear evidence of fault determination.
                              </div>
                            </div>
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
    </div>
  );
};

export default CollisionReconstruction;
