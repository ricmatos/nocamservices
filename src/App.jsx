import React, { useState } from 'react';
import { Menu, Wrench, Activity, MapPin, Target, UserCheck, AlertTriangle, Video, Shield, TrendingDown, Award, LayoutGrid, List } from 'lucide-react';
import Dashboard from './components/Dashboard';
import Vehicles from './components/Vehicles';
import Alerts from './components/Alerts';
import ChatBot from './components/ChatBot';
import { generateFleetMetrics, generateVehicleData } from './data/dummyData';

// Nexar Services Components
import RiskScoring from './components/nexar/RiskScoring';
import RouteRisk from './components/nexar/RouteRisk';
import CollisionDetectionRisk from './components/nexar/CollisionDetectionRisk';
import DriverCoaching from './components/nexar/DriverCoaching';
import CollisionReconstruction from './components/nexar/CollisionReconstruction';
import FraudDetection from './components/nexar/FraudDetection';
import SafetyAnalytics from './components/nexar/SafetyAnalytics';
import TrainingScoring from './components/nexar/TrainingScoring';

// Import icon images
import activityIcon from '../icons/activity.png';
import incidentsIcon from '../icons/incidents.png';
import geofencesIcon from '../icons/geofences.png';
import reportsIcon from '../icons/reports.png';
import nexarLogo from '../icons/nexar.png';
import servicesIcon from '../icons/services.png';

function App() {
  const [activeSidebarTab, setActiveSidebarTab] = useState('Services');
  const [activeSubTab, setActiveSubTab] = useState('Risk Scoring');
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [servicesViewMode, setServicesViewMode] = useState('grid'); // 'tabs' or 'grid' - default to grid

  const sidebarItems = [
    { id: 'Activity', name: 'Activity', icon: activityIcon, isImage: true },
    { id: 'Incidents', name: 'Incidents', icon: incidentsIcon, isImage: true },
    { id: 'Geofences', name: 'Geofences', icon: geofencesIcon, isImage: true },
    { id: 'Reports', name: 'Reports', icon: reportsIcon, isImage: true },
    { id: 'Telematics', name: 'Telematics', icon: Wrench, isImage: false },
    { id: 'Services', name: 'Services', icon: servicesIcon, isImage: true },
  ];

  const telematicsSubTabs = ['Dashboard', 'Vehicles', 'Alerts'];
  
  const servicesConfig = [
    { id: 'Risk Scoring', name: 'Risk Scoring & Driver Behavior Intelligence', tabName: 'Risk Scoring', icon: Activity, color: 'bg-[#5b4b9d]', category: 'Risk Management' },
    { id: 'Route Risk', name: 'Route & Road Segment Risk Intelligence', tabName: 'Route Risk', icon: MapPin, color: 'bg-[#5b4b9d]', category: 'Risk Management' },
    { id: 'FNOL Detection', name: 'FNOL Detection & Collision Risk', tabName: 'FNOL & Collision Risk', icon: AlertTriangle, color: 'bg-[#5b4b9d]', category: 'Risk Management' },
    { id: 'Reconstruction', name: 'Collision Reconstruction', tabName: 'Collision Reconstruction', icon: Video, color: 'bg-[#5b4b9d]', category: 'Claims' },
    // { id: 'Fraud Detection', name: 'Claims Fraud Pattern Detection', tabName: 'Fraud Detection', icon: Shield, color: 'bg-[#5b4b9d]', category: 'Claims' },
    // { id: 'Safety Analytics', name: 'Safety Program Performance Analytics', tabName: 'Safety Analytics', icon: TrendingDown, color: 'bg-[#5b4b9d]', category: 'Program' },
    { id: 'Training Scoring', name: 'BADAS Video Intelligence Analysis', tabName: 'BADAS Analysis', icon: Award, color: 'bg-[#5b4b9d]', category: 'Program' },
    { id: 'Driver Coaching', name: 'Driver Coaching Recommendation Engine', tabName: 'Driver Coaching', icon: UserCheck, color: 'bg-[#5b4b9d]', category: 'Program' }
  ];

  const renderContent = () => {
    if (activeSidebarTab === 'Telematics') {
      switch (activeSubTab) {
        case 'Dashboard':
          return <Dashboard isChatOpen={isChatOpen} />;
        case 'Vehicles':
          return <Vehicles />;
        case 'Alerts':
          return <Alerts />;
        default:
          return <Dashboard isChatOpen={isChatOpen} />;
      }
    }
    
    if (activeSidebarTab === 'Services') {
      // Grid View - Show all services as cards
      if (servicesViewMode === 'grid') {
        return (
          <div className="max-w-7xl mx-auto flex items-center justify-center min-h-full py-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {servicesConfig.map((service) => {
                const Icon = service.icon;
                return (
                  <button
                    key={service.id}
                    onClick={() => {
                      setActiveSubTab(service.id);
                      setServicesViewMode('tabs');
                    }}
                    className="bg-white border-2 border-gray-200 rounded-xl p-8 hover:border-[#5b4b9d] hover:shadow-xl transition-all text-left group min-h-[160px]"
                  >
                    <div className="flex items-start justify-between mb-5">
                      <div className={`p-4 ${service.color} rounded-lg group-hover:scale-110 transition-transform`}>
                        <Icon className="w-10 h-10 text-white" />
                      </div>
                      <span className="text-xs font-semibold px-3 py-1.5 rounded-full bg-purple-100 text-purple-700">
                        {service.category}
                      </span>
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 leading-tight group-hover:text-[#5b4b9d] transition-colors">
                      {service.name}
                    </h3>
                  </button>
                );
              })}
            </div>
          </div>
        );
      }

      // Tabs View - Show selected service
      switch (activeSubTab) {
        case 'Risk Scoring':
          return <RiskScoring />;
        case 'Route Risk':
          return <RouteRisk />;
        case 'FNOL Detection':
          return <CollisionDetectionRisk />;
        case 'Reconstruction':
          return <CollisionReconstruction />;
        case 'Fraud Detection':
          return <FraudDetection />;
        case 'Safety Analytics':
          return <SafetyAnalytics />;
        case 'Training Scoring':
          return <TrainingScoring />;
        case 'Driver Coaching':
          return <DriverCoaching />;
        default:
          return <RiskScoring />;
      }
    }

    // Default for other tabs
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-center">
          <div className="text-6xl mb-4">🚧</div>
          <h2 className="text-2xl font-semibold text-gray-700 mb-2">{activeSidebarTab}</h2>
          <p className="text-gray-500">This section is coming soon</p>
        </div>
      </div>
    );
  };

  return (
    <div className="flex h-screen bg-[#f5f5f5] text-slate-800 overflow-hidden">
      {/* Sidebar - Nexar Style */}
      <div className="w-[72px] bg-[#5b4b9d] flex flex-col items-center py-4 space-y-2">
        {/* Logo */}
        <div className="mb-4">
          <img 
            src={nexarLogo} 
            alt="Nexar Logo" 
            className="w-6 h-6 object-contain"
          />
        </div>

        {/* Navigation Items */}
        {sidebarItems.map((item) => {
          const isActive = activeSidebarTab === item.id;
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => {
                setActiveSidebarTab(item.id);
                // Set default sub-tab based on selected tab
                if (item.id === 'Telematics') {
                  setActiveSubTab('Dashboard');
                } else if (item.id === 'Services') {
                  setActiveSubTab('Risk Scoring');
                  setServicesViewMode('grid'); // Start with grid view
                }
              }}
              className={`w-14 h-14 rounded-lg flex flex-col items-center justify-center transition-colors relative ${
                isActive ? 'bg-[#6d5ba7] text-white' : 'text-white/60 hover:text-white hover:bg-[#6d5ba7]/40'
              }`}
            >
              {item.isImage ? (
                <img 
                  src={item.icon} 
                  alt={item.name}
                  className={`${item.id === 'Services' ? 'w-7 h-7' : 'w-6 h-6'} mb-0.5 object-contain ${!isActive ? 'opacity-60' : 'opacity-100'} ${item.id === 'Services' ? 'brightness-0 invert' : ''}`}
                  style={item.id === 'Services' ? { filter: 'brightness(0) invert(1)' } : {}}
                />
              ) : (
                <Icon className="w-6 h-6 mb-0.5" strokeWidth={1.5} />
              )}
              <span className="text-[9px] font-medium">{item.name}</span>
              {isActive && (
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-10 bg-white rounded-r"></div>
              )}
            </button>
          );
        })}

        {/* More button at bottom */}
        <div className="flex-1"></div>
        <button className="w-14 h-14 rounded-lg flex flex-col items-center justify-center text-white/60 hover:text-white hover:bg-[#6d5ba7]/40 transition-colors">
          <Menu className="w-6 h-6 mb-0.5" strokeWidth={1.5} />
          <span className="text-[9px] font-medium">More</span>
        </button>
      </div>

      {/* Main Content Area */}
      <div 
        className="flex-1 flex flex-col overflow-hidden transition-all duration-300"
        style={{
          marginRight: isChatOpen ? 'calc(33.333% + 0px)' : '0'
        }}
      >
        {/* Telematics Sub-Tabs */}
        {activeSidebarTab === 'Telematics' && (
          <div className="bg-white border-b border-gray-200 px-6 flex gap-1">
            {telematicsSubTabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveSubTab(tab)}
                className={`px-4 py-3 text-sm font-medium transition-colors relative ${
                  activeSubTab === tab
                    ? 'text-[#5b4b9d]'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                {tab}
                {activeSubTab === tab && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#5b4b9d]"></div>
                )}
              </button>
            ))}
          </div>
        )}

        {/* Services Sub-Tabs */}
        {activeSidebarTab === 'Services' && servicesViewMode === 'tabs' && (
          <div className="bg-white border-b border-gray-200 px-6 flex gap-1 overflow-x-auto">
            {servicesConfig.map((service) => {
              const Icon = service.icon;
              return (
                <button
                  key={service.id}
                  onClick={() => setActiveSubTab(service.id)}
                  className={`px-4 py-3 text-sm font-medium transition-colors relative whitespace-nowrap flex items-center gap-2 ${
                    activeSubTab === service.id
                      ? 'text-[#5b4b9d]'
                      : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {service.tabName}
                  {activeSubTab === service.id && (
                    <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#5b4b9d]"></div>
                  )}
                </button>
              );
            })}
            {/* View Toggle Button */}
            <div className="ml-auto flex items-center gap-2 px-4">
              <button
                onClick={() => setServicesViewMode('grid')}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                title="Grid View"
              >
                <LayoutGrid className="w-4 h-4 text-gray-500" />
              </button>
            </div>
          </div>
        )}

        {/* Services Grid View Header */}
        {activeSidebarTab === 'Services' && servicesViewMode === 'grid' && (
          <div className="bg-white border-b border-gray-200 px-6 py-3 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-gray-900">Nexar AI & Data-Powered Services for Safety & Insurance</h2>
            <button
              onClick={() => setServicesViewMode('tabs')}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              title="Tabs View"
            >
              <List className="w-4 h-4 text-gray-500" />
            </button>
          </div>
        )}

        {/* Main Content */}
        <div className="flex-1 overflow-auto bg-[#f5f5f5] p-6">
          {renderContent()}
        </div>
      </div>

      {/* AI Chatbot - Available only on Telematics */}
      {activeSidebarTab === 'Telematics' && (
        <ChatBot 
          fleetData={generateFleetMetrics()}
          vehicleData={generateVehicleData()}
          currentPage={activeSubTab}
          onOpenChange={setIsChatOpen}
        />
      )}
    </div>
  );
}

export default App;
