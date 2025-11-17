import React, { useState } from 'react';
import { LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ReferenceLine } from 'recharts';
import { Users, TrendingUp, CheckCircle, UserCheck, HelpCircle, Download, ChevronDown, ChevronRight } from 'lucide-react';

const DriverCoaching = () => {
  const [showDataSourcesHelp, setShowDataSourcesHelp] = useState(false);
  const [expandedDriver, setExpandedDriver] = useState(null);
  const [showStartSession, setShowStartSession] = useState(null);
  
  // Filters
  const [coachingFilters, setCoachingFilters] = useState({
    driver: 'All Drivers',
    timeRange: 'All Time'
  });
  
  // Filters for sessions history table
  const [sessionFilters, setSessionFilters] = useState({
    driver: 'All Drivers',
    timeRange: 'All Time'
  });
  
  // Coaching sessions state
  const [coachingSessions, setCoachingSessions] = useState([
    { id: 'S001', driver: 'John Smith', topic: 'Hard Braking Reduction', duration: '30 Days', status: 'In Progress', startDate: '2024-11-10', completionDate: null, feedbackMethod: 'Video Conference', notes: 'Focus on anticipating stops earlier' },
    { id: 'S002', driver: 'Sarah Johnson', topic: 'Rush Hour Safety', duration: '14 Days', status: 'Scheduled', startDate: '2024-11-20', completionDate: null, feedbackMethod: 'In-Person Session', notes: 'Review traffic pattern management' },
    { id: 'S003', driver: 'David Wilson', topic: 'Distraction Management', duration: '21 Days', status: 'Completed', startDate: '2024-10-15', completionDate: '2024-11-05', feedbackMethod: 'Email Report', notes: 'Cell phone usage reduction successful' },
    { id: 'S004', driver: 'John Smith', topic: 'Speeding on Highways', duration: '14 Days', status: 'Completed', startDate: '2024-10-01', completionDate: '2024-10-14', feedbackMethod: 'Mobile App', notes: 'Showed good improvement' },
    { id: 'S005', driver: 'Mike Davis', topic: 'General Safety Review', duration: '7 Days', status: 'Completed', startDate: '2024-09-15', completionDate: '2024-09-22', feedbackMethod: 'In-Person Session', notes: 'Maintain current standards' }
  ]);

  // Coaching data per driver
  const coachingData = [
    {
      driver: 'John Smith',
      currentScore: 68,
      goalScore: 85,
      riskLevel: 'High',
      focusAreas: 'Hard braking, Speeding, High-risk routes',
      eventsThisMonth: 23,
      improvementNeeded: 17,
      areasNeedCoaching: ['High-risk routes'],
      sessionsCompleted: ['Hard braking (S001)', 'Speeding (S004)'],
      eventBreakdown: [
        { type: 'Hard Braking', count: 10, percentage: 43 },
        { type: 'Speeding', count: 7, percentage: 30 },
        { type: 'Harsh Acceleration', count: 4, percentage: 17 },
        { type: 'Sharp Cornering', count: 2, percentage: 9 }
      ],
      progressData: [
        { month: 'Dec 23', score: 55, goal: 85, prevYear: 52 },
        { month: 'Jan 24', score: 58, goal: 85, prevYear: 53 },
        { month: 'Feb 24', score: 60, goal: 85, prevYear: 54 },
        { month: 'Mar 24', score: 59, goal: 85, prevYear: 52 },
        { month: 'Apr 24', score: 62, goal: 85, prevYear: 54 },
        { month: 'May 24', score: 64, goal: 85, prevYear: 55 },
        { month: 'Jun 24', score: 63, goal: 85, prevYear: 53 },
        { month: 'Jul 24', score: 65, goal: 85, prevYear: 54 },
        { month: 'Aug 24', score: 66, goal: 85, prevYear: 55 },
        { month: 'Sep 24', score: 67, goal: 85, prevYear: 54 },
        { month: 'Oct 24', score: 68, goal: 85, prevYear: 55 },
        { month: 'Nov 24', score: 68, goal: 85, prevYear: 55 }
      ]
    },
    {
      driver: 'Sarah Johnson',
      currentScore: 78,
      goalScore: 85,
      riskLevel: 'Medium',
      focusAreas: 'Rush hour driving, Hard braking',
      eventsThisMonth: 14,
      improvementNeeded: 7,
      areasNeedCoaching: ['Rush hour driving', 'Hard braking'],
      sessionsCompleted: ['Rush Hour Safety (S002 - scheduled)'],
      eventBreakdown: [
        { type: 'Hard Braking', count: 8, percentage: 57 },
        { type: 'Harsh Acceleration', count: 4, percentage: 29 },
        { type: 'Sharp Cornering', count: 2, percentage: 14 }
      ],
      progressData: [
        { month: 'Dec 23', score: 72, goal: 85, prevYear: 68 },
        { month: 'Jan 24', score: 73, goal: 85, prevYear: 69 },
        { month: 'Feb 24', score: 74, goal: 85, prevYear: 70 },
        { month: 'Mar 24', score: 75, goal: 85, prevYear: 70 },
        { month: 'Apr 24', score: 76, goal: 85, prevYear: 71 },
        { month: 'May 24', score: 76, goal: 85, prevYear: 71 },
        { month: 'Jun 24', score: 77, goal: 85, prevYear: 72 },
        { month: 'Jul 24', score: 77, goal: 85, prevYear: 72 },
        { month: 'Aug 24', score: 78, goal: 85, prevYear: 72 },
        { month: 'Sep 24', score: 78, goal: 85, prevYear: 72 },
        { month: 'Oct 24', score: 78, goal: 85, prevYear: 72 },
        { month: 'Nov 24', score: 78, goal: 85, prevYear: 72 }
      ]
    },
    {
      driver: 'Mike Davis',
      currentScore: 82,
      goalScore: 85,
      riskLevel: 'Low',
      focusAreas: 'None significant',
      eventsThisMonth: 8,
      improvementNeeded: 3,
      areasNeedCoaching: [],
      sessionsCompleted: ['General Safety Review (S005)'],
      eventBreakdown: [
        { type: 'Hard Braking', count: 5, percentage: 62 },
        { type: 'Sharp Cornering', count: 3, percentage: 38 }
      ],
      progressData: [
        { month: 'Dec 23', score: 78, goal: 85, prevYear: 75 },
        { month: 'Jan 24', score: 79, goal: 85, prevYear: 76 },
        { month: 'Feb 24', score: 80, goal: 85, prevYear: 77 },
        { month: 'Mar 24', score: 80, goal: 85, prevYear: 77 },
        { month: 'Apr 24', score: 81, goal: 85, prevYear: 78 },
        { month: 'May 24', score: 81, goal: 85, prevYear: 78 },
        { month: 'Jun 24', score: 82, goal: 85, prevYear: 78 },
        { month: 'Jul 24', score: 82, goal: 85, prevYear: 78 },
        { month: 'Aug 24', score: 82, goal: 85, prevYear: 78 },
        { month: 'Sep 24', score: 82, goal: 85, prevYear: 78 },
        { month: 'Oct 24', score: 82, goal: 85, prevYear: 78 },
        { month: 'Nov 24', score: 82, goal: 85, prevYear: 78 }
      ]
    },
    {
      driver: 'Emily Chen',
      currentScore: 88,
      goalScore: 85,
      riskLevel: 'Low',
      focusAreas: 'Maintain current performance',
      eventsThisMonth: 2,
      improvementNeeded: 0,
      areasNeedCoaching: [],
      sessionsCompleted: [],
      eventBreakdown: [
        { type: 'Hard Braking', count: 1, percentage: 50 },
        { type: 'Harsh Acceleration', count: 1, percentage: 50 }
      ],
      progressData: [
        { month: 'Dec 23', score: 85, goal: 85, prevYear: 82 },
        { month: 'Jan 24', score: 86, goal: 85, prevYear: 83 },
        { month: 'Feb 24', score: 86, goal: 85, prevYear: 84 },
        { month: 'Mar 24', score: 87, goal: 85, prevYear: 84 },
        { month: 'Apr 24', score: 87, goal: 85, prevYear: 85 },
        { month: 'May 24', score: 88, goal: 85, prevYear: 85 },
        { month: 'Jun 24', score: 88, goal: 85, prevYear: 85 },
        { month: 'Jul 24', score: 88, goal: 85, prevYear: 85 },
        { month: 'Aug 24', score: 88, goal: 85, prevYear: 85 },
        { month: 'Sep 24', score: 88, goal: 85, prevYear: 85 },
        { month: 'Oct 24', score: 88, goal: 85, prevYear: 85 },
        { month: 'Nov 24', score: 88, goal: 85, prevYear: 85 }
      ]
    },
    {
      driver: 'David Wilson',
      currentScore: 72,
      goalScore: 85,
      riskLevel: 'Medium',
      focusAreas: 'Distraction management',
      eventsThisMonth: 12,
      improvementNeeded: 13,
      areasNeedCoaching: [],
      sessionsCompleted: ['Distraction Management (S003)'],
      eventBreakdown: [
        { type: 'Distraction', count: 6, percentage: 50 },
        { type: 'Hard Braking', count: 4, percentage: 33 },
        { type: 'Speeding', count: 2, percentage: 17 }
      ],
      progressData: [
        { month: 'Dec 23', score: 68, goal: 85, prevYear: 65 },
        { month: 'Jan 24', score: 69, goal: 85, prevYear: 65 },
        { month: 'Feb 24', score: 70, goal: 85, prevYear: 66 },
        { month: 'Mar 24', score: 70, goal: 85, prevYear: 66 },
        { month: 'Apr 24', score: 71, goal: 85, prevYear: 67 },
        { month: 'May 24', score: 71, goal: 85, prevYear: 67 },
        { month: 'Jun 24', score: 72, goal: 85, prevYear: 68 },
        { month: 'Jul 24', score: 72, goal: 85, prevYear: 68 },
        { month: 'Aug 24', score: 72, goal: 85, prevYear: 68 },
        { month: 'Sep 24', score: 72, goal: 85, prevYear: 68 },
        { month: 'Oct 24', score: 72, goal: 85, prevYear: 68 },
        { month: 'Nov 24', score: 72, goal: 85, prevYear: 68 }
      ]
    }
  ];

  const getFilteredCoaching = () => {
    let filtered = coachingData;
    
    if (coachingFilters.driver !== 'All Drivers') {
      filtered = filtered.filter(d => d.driver === coachingFilters.driver);
    }
    
    return filtered;
  };

  const getFilteredSessions = () => {
    let filtered = coachingSessions;
    
    if (sessionFilters.driver !== 'All Drivers') {
      filtered = filtered.filter(s => s.driver === sessionFilters.driver);
    }
    
    return filtered;
  };

  const downloadCoachingCSV = () => {
    const filtered = getFilteredCoaching();
    const headers = ['Driver', 'Current Score', 'Goal Score', 'Risk Level', 'Focus Areas', 'Events This Month', 'Improvement Needed'];
    const csvData = filtered.map(d => [d.driver, d.currentScore, d.goalScore, d.riskLevel, d.focusAreas, d.eventsThisMonth, d.improvementNeeded]);
    const csv = [headers, ...csvData].map(row => row.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `driver-coaching-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
  };

  const downloadSessionsCSV = () => {
    const filtered = getFilteredSessions();
    const headers = ['Session ID', 'Driver', 'Topic', 'Duration', 'Status', 'Start Date', 'Completion', 'Feedback Method', 'Notes'];
    const csvData = filtered.map(s => [s.id, s.driver, s.topic, s.duration, s.status, s.startDate, s.completionDate || 'Ongoing', s.feedbackMethod, s.notes]);
    const csv = [headers, ...csvData].map(row => row.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `coaching-sessions-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
  };

  const getRiskLevelColor = (level) => {
    if (level === 'High') return 'bg-red-100 text-red-700 border-red-300';
    if (level === 'Medium') return 'bg-yellow-100 text-yellow-700 border-yellow-300';
    return 'bg-green-100 text-green-700 border-green-300';
  };

  const COLORS = ['#ef4444', '#f59e0b', '#3b82f6', '#8b5cf6', '#10b981'];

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
              <UserCheck className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">Driver Coaching Recommendation Engine</h1>
              <p className="text-sm text-gray-600 mt-1.5 max-w-3xl leading-tight">
                Identifies risky behavior and most problematic drivers from detected events. Enables targeted coaching by highlighting specific areas for improvement across drivers, driving habits, and high-risk locations. Tracks progress toward safety goals with measurable outcomes.
              </p>
            </div>
          </div>

          <div className="flex flex-col items-end gap-3">
            <div className="flex items-center gap-3">
              <span className="px-3 py-1 bg-[#5b4b9d] text-white text-xs font-semibold rounded-full">ACTIVE</span>
              <span className="text-sm font-semibold text-gray-700">$X/vehicle/month</span>
            </div>
            
            <button
              onClick={() => setShowDataSourcesHelp(!showDataSourcesHelp)}
              className={`flex items-center gap-1 px-3 py-2 rounded-lg text-xs font-semibold transition-all ${
                showDataSourcesHelp ? 'bg-[#5b4b9d] text-white' : 'bg-white border border-purple-300 text-[#5b4b9d] hover:bg-purple-50'
              }`}
              title="Data Sources & Setup Info"
            >
              <HelpCircle className="w-4 h-4" />
            </button>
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
                  <div className="flex items-start gap-2"><span className="text-[#5b4b9d]">•</span><span><strong>Risk Events:</strong> Automatically pulled from Risk Scoring service</span></div>
                  <div className="flex items-start gap-2"><span className="text-[#5b4b9d]">•</span><span><strong>Collision Events:</strong> From FNOL Detection & Collision Risk service</span></div>
                  <div className="flex items-start gap-2"><span className="text-[#5b4b9d]">•</span><span><strong>Route Data:</strong> From Route Risk service (high-risk locations)</span></div>
                </div>
              </div>
              <div>
                <h5 className="text-xs font-semibold text-gray-800 mb-2">How Coaching Works:</h5>
                <div className="space-y-1.5 text-xs text-gray-700">
                  <div className="flex items-start gap-2"><span className="text-[#5b4b9d]">1.</span><span>Data from other services identifies risky behaviors and patterns</span></div>
                  <div className="flex items-start gap-2"><span className="text-[#5b4b9d]">2.</span><span>System highlights specific improvement areas (habits, locations)</span></div>
                  <div className="flex items-start gap-2"><span className="text-[#5b4b9d]">3.</span><span>Track progress toward safety goals over time</span></div>
                  <div className="flex items-start gap-2"><span className="text-[#5b4b9d]">4.</span><span>Measure coaching effectiveness with before/after metrics</span></div>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard title="Drivers Needing Coaching" value={coachingData.filter(d => d.areasNeedCoaching.length > 0).length} subtitle="drivers" icon={Users} />
        <MetricCard title="Active Sessions" value={coachingSessions.filter(s => s.status === 'In Progress').length} subtitle="ongoing" icon={UserCheck} />
        <MetricCard title="Completed Sessions" value={coachingSessions.filter(s => s.status === 'Completed').length} subtitle="finished" icon={CheckCircle} />
        <MetricCard title="Total Sessions" value={coachingSessions.length} subtitle="all time" icon={TrendingUp} />
      </div>

      {/* Driver Coaching Progress Table */}
      <div className="bg-white border border-purple-200 rounded-xl p-6 shadow-lg">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Driver Coaching Progress</h3>
            <p className="text-xs text-gray-600 mt-1">Click to expand and view 12-month progress toward safety goals</p>
          </div>
          <div className="flex gap-2">
            <select
              value={coachingFilters.driver}
              onChange={(e) => setCoachingFilters({...coachingFilters, driver: e.target.value})}
              className="px-4 py-2 border border-gray-300 rounded-lg text-sm"
            >
              <option>All Drivers</option>
              {coachingData.map((d, idx) => (<option key={idx}>{d.driver}</option>))}
            </select>
            
            <select
              value={coachingFilters.timeRange}
              onChange={(e) => setCoachingFilters({...coachingFilters, timeRange: e.target.value})}
              className="px-4 py-2 border border-gray-300 rounded-lg text-sm"
            >
              <option>All Time</option>
              <option>Last 7 Days</option>
              <option>Last 30 Days</option>
              <option>Last 3 Months</option>
              <option>This Year</option>
            </select>
            
            <button onClick={downloadCoachingCSV} className="flex items-center gap-2 px-4 py-2 bg-[#5b4b9d] text-white rounded-lg text-sm font-semibold hover:bg-[#6d5ba7]">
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
                <th className="text-left py-3 px-4 text-xs font-semibold text-gray-600 uppercase">Driver</th>
                <th className="text-center py-3 px-4 text-xs font-semibold text-gray-600 uppercase">Current Score</th>
                <th className="text-center py-3 px-4 text-xs font-semibold text-gray-600 uppercase">Goal Score</th>
                <th className="text-center py-3 px-4 text-xs font-semibold text-gray-600 uppercase">Gap</th>
                <th className="text-center py-3 px-4 text-xs font-semibold text-gray-600 uppercase">Risk Level</th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-gray-600 uppercase">Areas Need Coaching</th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-gray-600 uppercase">Sessions Completed</th>
                <th className="text-center py-3 px-4 text-xs font-semibold text-gray-600 uppercase">Events This Month</th>
                <th className="text-center py-3 px-4 text-xs font-semibold text-gray-600 uppercase">Action</th>
              </tr>
            </thead>
            <tbody>
              {getFilteredCoaching().map((driver, index) => (
                <React.Fragment key={index}>
                  <tr className="border-b border-gray-100 hover:bg-purple-50 transition-colors">
                    <td className="py-3 px-4">
                      <button 
                        onClick={() => setExpandedDriver(expandedDriver === driver.driver ? null : driver.driver)}
                        className="p-1 hover:bg-purple-100 rounded"
                      >
                        {expandedDriver === driver.driver ? 
                          <ChevronDown className="w-4 h-4 text-[#5b4b9d]" /> : 
                          <ChevronRight className="w-4 h-4 text-gray-400" />
                        }
                      </button>
                    </td>
                    <td className="py-3 px-4 font-medium text-gray-900">{driver.driver}</td>
                    <td className="py-3 px-4 text-center">
                      <span className="text-lg font-bold text-gray-900">{driver.currentScore}</span>
                      <span className="text-xs text-gray-500">/100</span>
                    </td>
                    <td className="py-3 px-4 text-center">
                      <span className="text-lg font-bold text-gray-900">{driver.goalScore}</span>
                      <span className="text-xs text-gray-500">/100</span>
                    </td>
                    <td className="py-3 px-4 text-center">
                      <span className={`text-sm font-semibold ${driver.currentScore < driver.goalScore ? 'text-red-600' : 'text-green-600'}`}>
                        {driver.currentScore < driver.goalScore ? `-${driver.goalScore - driver.currentScore}` : '✓ Met'}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-center">
                      <span className={`inline-block px-3 py-1 text-xs font-semibold rounded-full border ${getRiskLevelColor(driver.riskLevel)}`}>
                        {driver.riskLevel}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      {driver.areasNeedCoaching.length > 0 ? (
                        <div className="space-y-1">
                          {driver.areasNeedCoaching.map((area, idx) => (
                            <span key={idx} className="inline-block px-2 py-1 bg-red-50 text-red-700 border border-red-200 rounded text-xs font-medium mr-1">
                              {area}
                            </span>
                          ))}
                        </div>
                      ) : (
                        <span className="text-sm text-green-600 font-medium">✓ All areas coached</span>
                      )}
                    </td>
                    <td className="py-3 px-4">
                      {driver.sessionsCompleted.length > 0 ? (
                        <div className="space-y-1">
                          {driver.sessionsCompleted.map((session, idx) => (
                            <div key={idx} className="text-xs text-gray-700 flex items-center gap-1">
                              <CheckCircle className="w-3 h-3 text-green-600" />
                              {session}
                            </div>
                          ))}
                        </div>
                      ) : (
                        <span className="text-sm text-gray-400">None yet</span>
                      )}
                    </td>
                    <td className="py-3 px-4 text-center text-gray-900 font-medium">{driver.eventsThisMonth}</td>
                    <td className="py-3 px-4 text-center">
                      <button
                        onClick={() => setShowStartSession(showStartSession === driver.driver ? null : driver.driver)}
                        className="px-3 py-1.5 bg-[#5b4b9d] text-white text-xs font-semibold rounded hover:bg-[#6d5ba7] transition-all"
                      >
                        Start Coaching
                      </button>
                    </td>
                  </tr>
                  
                  {/* Start Coaching Session Form */}
                  {showStartSession === driver.driver && (
                    <tr>
                      <td colSpan="10" className="bg-gradient-to-r from-purple-50 to-blue-50 border-b border-purple-200">
                        <div className="p-5">
                          <h5 className="text-sm font-semibold text-[#5b4b9d] mb-4">Start Coaching Session for {driver.driver}</h5>
                          
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                            {/* Recommended Topics */}
                            <div>
                              <label className="text-xs font-semibold text-[#5b4b9d] mb-2 block">Recommended Topics (Based on Focus Areas)</label>
                              <select className="w-full px-3 py-2 border border-purple-300 rounded text-sm focus:border-[#5b4b9d] focus:ring-1 focus:ring-[#5b4b9d]">
                                <option>Select recommended topic...</option>
                                {driver.focusAreas.split(', ').map((area, idx) => (
                                  <option key={idx}>{area} Training</option>
                                ))}
                              </select>
                            </div>
                            
                            {/* Manual Topic */}
                            <div>
                              <label className="text-xs font-semibold text-[#5b4b9d] mb-2 block">Or Enter Manual Topic</label>
                              <input type="text" placeholder="e.g., Defensive Driving Techniques" className="w-full px-3 py-2 border border-purple-300 rounded text-sm focus:border-[#5b4b9d] focus:ring-1 focus:ring-[#5b4b9d]" />
                            </div>
                          </div>
                          
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                            {/* Duration */}
                            <div>
                              <label className="text-xs font-semibold text-[#5b4b9d] mb-2 block">Session Duration</label>
                              <div className="flex gap-2">
                                <input 
                                  type="number" 
                                  placeholder="Enter number..." 
                                  min="1"
                                  className="flex-1 px-3 py-2 border border-purple-300 rounded text-sm focus:border-[#5b4b9d] focus:ring-1 focus:ring-[#5b4b9d]"
                                />
                                <select className="px-3 py-2 border border-purple-300 rounded text-sm focus:border-[#5b4b9d] focus:ring-1 focus:ring-[#5b4b9d]">
                                  <option>Hours</option>
                                  <option>Days</option>
                                  <option>Weeks</option>
                                </select>
                              </div>
                            </div>
                            
                            {/* Scheduled Start */}
                            <div>
                              <label className="text-xs font-semibold text-[#5b4b9d] mb-2 block">Start Date</label>
                              <input type="date" className="w-full px-3 py-2 border border-purple-300 rounded text-sm focus:border-[#5b4b9d] focus:ring-1 focus:ring-[#5b4b9d]" defaultValue={new Date().toISOString().split('T')[0]} />
                            </div>
                            
                            {/* Feedback Method */}
                            <div>
                              <label className="text-xs font-semibold text-[#5b4b9d] mb-2 block">Feedback Method</label>
                              <select className="w-full px-3 py-2 border border-purple-300 rounded text-sm focus:border-[#5b4b9d] focus:ring-1 focus:ring-[#5b4b9d]">
                                <option>In-Person Session</option>
                                <option>Video Conference</option>
                                <option>Email Report</option>
                                <option>Mobile App Notification</option>
                              </select>
                            </div>
                          </div>
                          
                          <div className="mb-4">
                            <label className="text-xs font-semibold text-[#5b4b9d] mb-2 block">Session Notes (Optional)</label>
                            <textarea 
                              placeholder="Add notes about coaching plan, specific goals, or areas to emphasize..."
                              className="w-full px-3 py-2 border border-purple-300 rounded text-sm focus:border-[#5b4b9d] focus:ring-1 focus:ring-[#5b4b9d]"
                              rows="2"
                            ></textarea>
                          </div>
                          
                          <div className="flex gap-2">
                            <button className="px-4 py-2 bg-[#5b4b9d] text-white rounded text-sm font-semibold hover:bg-[#6d5ba7]">
                              Create Coaching Session
                            </button>
                            <button 
                              onClick={() => setShowStartSession(null)}
                              className="px-4 py-2 bg-gray-200 text-gray-700 rounded text-sm font-semibold hover:bg-gray-300"
                            >
                              Cancel
                            </button>
                          </div>
                        </div>
                      </td>
                    </tr>
                  )}
                  
                  {/* Expanded Row - Show 12-Month Progress & Event Breakdown */}
                  {expandedDriver === driver.driver && (
                    <tr>
                      <td colSpan="10" className="bg-purple-50 border-b border-gray-200">
                        <div className="p-6">
                          <h4 className="text-sm font-semibold text-gray-900 mb-4">{driver.driver}'s Coaching Insights</h4>
                          
                          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                            {/* Left: 12-Month Progress Timeline */}
                            <div className="bg-white border border-purple-200 rounded-lg p-4">
                              <h5 className="text-sm font-semibold text-gray-900 mb-3">12-Month Progress Toward Safety Goal</h5>
                              <ResponsiveContainer width="100%" height={280}>
                                <LineChart data={driver.progressData}>
                                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                                  <XAxis dataKey="month" stroke="#6b7280" style={{ fontSize: '10px' }} />
                                  <YAxis stroke="#6b7280" style={{ fontSize: '10px' }} domain={[0, 100]} />
                                  <Tooltip />
                                  <Legend wrapperStyle={{ fontSize: '10px' }} />
                                  <ReferenceLine y={driver.goalScore} stroke="#10b981" strokeWidth={2} strokeDasharray="5 5" label={{ value: `Goal: ${driver.goalScore}`, position: 'right', fill: '#10b981', fontSize: 10 }} />
                                  <Line type="monotone" dataKey="score" stroke="#5b4b9d" strokeWidth={3} name="This Year (2023-24)" dot={{ fill: '#5b4b9d', r: 3 }} />
                                  <Line type="monotone" dataKey="prevYear" stroke="#94a3b8" strokeWidth={2} strokeDasharray="3 3" name="Last Year (2022-23)" dot={{ fill: '#94a3b8', r: 2 }} />
                                </LineChart>
                              </ResponsiveContainer>
                              
                              <div className="mt-3 grid grid-cols-3 gap-2">
                                <div className="p-2 bg-gray-50 rounded text-center">
                                  <div className="text-xs text-gray-600">Start</div>
                                  <div className="text-lg font-bold text-gray-900">{driver.progressData[0].score}</div>
                                </div>
                                <div className="p-2 bg-gray-50 rounded text-center">
                                  <div className="text-xs text-gray-600">Current</div>
                                  <div className="text-lg font-bold text-gray-900">{driver.currentScore}</div>
                                </div>
                                <div className="p-2 bg-green-50 rounded text-center">
                                  <div className="text-xs text-gray-600">Gained</div>
                                  <div className="text-lg font-bold text-green-600">+{driver.currentScore - driver.progressData[0].score}</div>
                                </div>
                              </div>
                            </div>

                            {/* Right: Event Type Breakdown */}
                            <div className="bg-white border border-purple-200 rounded-lg p-4">
                              <h5 className="text-sm font-semibold text-gray-900 mb-3">Event Type Distribution</h5>
                              <ResponsiveContainer width="100%" height={340}>
                                <PieChart>
                                  <Pie 
                                    data={driver.eventBreakdown} 
                                    cx="50%" 
                                    cy="50%" 
                                    labelLine={false}
                                    label={({ type, percentage }) => `${type}: ${percentage}%`}
                                    outerRadius={110}
                                    fill="#8884d8"
                                    dataKey="percentage"
                                  >
                                    {driver.eventBreakdown.map((entry, index) => (
                                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                  </Pie>
                                  <Tooltip 
                                    formatter={(value, name, props) => [`${props.payload.count} events (${value}%)`, props.payload.type]}
                                  />
                                </PieChart>
                              </ResponsiveContainer>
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

      {/* Coaching Sessions History */}
      <div className="bg-white border border-purple-200 rounded-xl p-6 shadow-lg">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Coaching Sessions History</h3>
            <p className="text-xs text-gray-600 mt-1">Detailed tracking of all coaching sessions and their outcomes</p>
          </div>
          <div className="flex gap-2">
            <select
              value={sessionFilters.driver}
              onChange={(e) => setSessionFilters({...sessionFilters, driver: e.target.value})}
              className="px-4 py-2 border border-gray-300 rounded-lg text-sm"
            >
              <option>All Drivers</option>
              {coachingData.map((d, idx) => (<option key={idx}>{d.driver}</option>))}
            </select>
            
            <select
              value={sessionFilters.timeRange}
              onChange={(e) => setSessionFilters({...sessionFilters, timeRange: e.target.value})}
              className="px-4 py-2 border border-gray-300 rounded-lg text-sm"
            >
              <option>All Time</option>
              <option>Last 7 Days</option>
              <option>Last 30 Days</option>
              <option>Last 3 Months</option>
              <option>This Year</option>
            </select>
            
            <button onClick={downloadSessionsCSV} className="flex items-center gap-2 px-4 py-2 bg-[#5b4b9d] text-white rounded-lg text-sm font-semibold hover:bg-[#6d5ba7]">
              <Download className="w-4 h-4" />
              Download CSV
            </button>
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 text-xs font-semibold text-gray-600 uppercase">Session ID</th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-gray-600 uppercase">Driver</th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-gray-600 uppercase">Topic</th>
                <th className="text-center py-3 px-4 text-xs font-semibold text-gray-600 uppercase">Duration</th>
                <th className="text-center py-3 px-4 text-xs font-semibold text-gray-600 uppercase">Status</th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-gray-600 uppercase">Start Date</th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-gray-600 uppercase">Completion</th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-gray-600 uppercase">Feedback Method</th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-gray-600 uppercase">Notes</th>
              </tr>
            </thead>
            <tbody>
              {getFilteredSessions().map((session, index) => (
                <tr key={session.id} className="border-b border-gray-100 hover:bg-purple-50 transition-colors">
                  <td className="py-3 px-4 font-mono text-xs text-gray-700">{session.id}</td>
                  <td className="py-3 px-4 font-medium text-gray-900">{session.driver}</td>
                  <td className="py-3 px-4 text-sm text-gray-700">{session.topic}</td>
                  <td className="py-3 px-4 text-center text-sm text-gray-700">{session.duration}</td>
                  <td className="py-3 px-4 text-center">
                    <span className={`px-3 py-1 text-xs font-semibold rounded ${
                      session.status === 'Completed' ? 'bg-green-100 text-green-700' :
                      session.status === 'In Progress' ? 'bg-yellow-100 text-yellow-700' :
                      'bg-blue-100 text-blue-700'
                    }`}>
                      {session.status}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-700">{session.startDate}</td>
                  <td className="py-3 px-4 text-sm text-gray-700">{session.completionDate || '-'}</td>
                  <td className="py-3 px-4 text-sm text-gray-700">{session.feedbackMethod}</td>
                  <td className="py-3 px-4 text-xs text-gray-600">{session.notes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default DriverCoaching;
