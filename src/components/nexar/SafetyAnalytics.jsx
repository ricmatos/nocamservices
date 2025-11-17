import React, { useState } from 'react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { TrendingDown, DollarSign, Target, Upload, Users, Trash2 } from 'lucide-react';
import { generateSafetyAnalyticsData } from '../../data/nexarServicesData';

const SafetyAnalytics = () => {
  const data = generateSafetyAnalyticsData();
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

  const BeforeAfterCard = ({ title, before, after, improvement, unit = '' }) => (
    <div className="bg-white border border-purple-200 rounded-xl p-4">
      <h4 className="text-sm font-semibold text-gray-700 mb-3">{title}</h4>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <p className="text-xs text-gray-500 mb-1">Before</p>
          <p className="text-xl font-bold text-gray-900">{before}{unit}</p>
        </div>
        <div>
          <p className="text-xs text-gray-500 mb-1">After</p>
          <p className="text-xl font-bold text-green-600">{after}{unit}</p>
        </div>
      </div>
      <div className="mt-3 pt-3 border-t border-gray-200">
        <p className="text-xs text-green-700 font-semibold">
          {improvement > 0 ? '↓' : '↑'} {Math.abs(improvement)}% Improvement
        </p>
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
              <Target className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">Safety Program Performance Analytics</h1>
              <p className="text-xs text-gray-600 mt-1.5 max-w-2xl">
                Measures effectiveness of safety initiatives with quantifiable improvement data. Helps fleets prove ROI to insurers and justifies safety program spend.
              </p>
            </div>
          </div>

          <div className="flex flex-col items-end gap-3">
            <div className="flex items-center gap-3">
              <span className="px-3 py-1 bg-[#5b4b9d] text-white text-xs font-semibold rounded-full">ACTIVE</span>
              <span className="text-sm font-semibold text-gray-700">$X annually</span>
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
                Upload Program Data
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
            <h4 className="text-sm font-semibold text-gray-900 mb-3">Upload Pre/Post Program Data</h4>
            <div className="p-3 border border-gray-200 rounded-lg">
              <div className="grid grid-cols-2 gap-2">
                <select value={selectedDriver} onChange={(e) => setSelectedDriver(e.target.value)} className="px-3 py-2 border border-gray-300 rounded text-xs">
                  <option>Entire Fleet</option>
                  {drivers.map(d => (<option key={d.id}>{d.name}</option>))}
                </select>
                <label className="flex items-center justify-center gap-2 px-3 py-2 border border-purple-300 rounded hover:bg-purple-50 cursor-pointer">
                  <Upload className="w-3 h-3 text-[#5b4b9d]" />
                  <span className="text-xs font-medium text-[#5b4b9d]">Upload CSV/Reports</span>
                  <input type="file" className="hidden" accept=".csv,.json,.pdf" />
                </label>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard title="Program Duration" value={data.summary.programDuration} subtitle="days" icon={Target} />
        <MetricCard title="Cost Reduction" value={`$${data.summary.costReduction.toLocaleString()}`} subtitle="saved" icon={DollarSign} />
        <MetricCard title="Risk Score Improvement" value={`${Math.abs(data.summary.riskScoreImprovement)}%`} subtitle="reduction" icon={TrendingDown} />
        <MetricCard title="ROI" value={`${data.summary.roi}%`} subtitle="return" icon={DollarSign} />
      </div>

      {/* Before vs After Comparison */}
      <div className="bg-white border border-purple-200 rounded-xl p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Before vs After Program Metrics</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <BeforeAfterCard title="Avg Incidents/Month" before={data.beforeAfterMetrics.before.avgIncidentsPerMonth} after={data.beforeAfterMetrics.after.avgIncidentsPerMonth} improvement={68} />
          <BeforeAfterCard title="Avg Risk Score" before={data.beforeAfterMetrics.before.avgRiskScore} after={data.beforeAfterMetrics.after.avgRiskScore} improvement={12} />
          <BeforeAfterCard title="Fuel Efficiency" before={data.beforeAfterMetrics.before.avgFuelEfficiency} after={data.beforeAfterMetrics.after.avgFuelEfficiency} improvement={-10} unit=" mpg" />
          <BeforeAfterCard title="Idle Time" before={data.beforeAfterMetrics.before.avgIdleTime} after={data.beforeAfterMetrics.after.avgIdleTime} improvement={22} unit="%" />
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white border border-purple-200 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Safety Metrics Trend Over Time</h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={data.safetyTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="date" stroke="#6b7280" style={{ fontSize: '11px' }} />
              <YAxis stroke="#6b7280" style={{ fontSize: '11px' }} />
              <Tooltip />
              <Legend wrapperStyle={{ fontSize: '11px' }} />
              <Line type="monotone" dataKey="riskScore" stroke="#f59e0b" strokeWidth={2} name="Risk Score" />
              <Line type="monotone" dataKey="incidents" stroke="#ef4444" strokeWidth={2} name="Incidents" />
              <Line type="monotone" dataKey="fuelEff" stroke="#10b981" strokeWidth={2} name="Fuel Eff (mpg)" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white border border-purple-200 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">ROI Breakdown</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={[
              { category: 'Program Cost', amount: -data.roiBreakdown.programCost },
              { category: 'Incident Reduction', amount: data.roiBreakdown.savings.incidentReduction },
              { category: 'Fuel Savings', amount: data.roiBreakdown.savings.fuelSavings },
              { category: 'Insurance Reduction', amount: data.roiBreakdown.savings.insurancePremiumReduction }
            ]}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="category" stroke="#6b7280" style={{ fontSize: '10px' }} angle={-15} textAnchor="end" height={80} />
              <YAxis stroke="#6b7280" style={{ fontSize: '11px' }} />
              <Tooltip formatter={(value) => `$${Math.abs(value).toLocaleString()}`} />
              <Bar dataKey="amount" fill="#f59e0b" radius={[4, 4, 0, 0]} name="Amount ($)" />
            </BarChart>
          </ResponsiveContainer>
          <div className="mt-4 p-3 bg-yellow-50 border border-purple-200 rounded-lg">
            <div className="flex justify-between items-center">
              <span className="text-sm font-semibold text-gray-700">Net Benefit:</span>
              <span className="text-lg font-bold text-green-600">${data.roiBreakdown.netBenefit.toLocaleString()}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SafetyAnalytics;
