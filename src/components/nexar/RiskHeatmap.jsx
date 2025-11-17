import React, { useEffect, useRef, useState } from 'react';
import { MapContainer, TileLayer, CircleMarker, Popup, Polyline, useMap } from 'react-leaflet';
import { cellToBoundary, latLngToCell } from 'h3-js';
import 'leaflet/dist/leaflet.css';

// Component to update map view when center/zoom changes
function ChangeView({ center, zoom }) {
  const map = useMap();
  useEffect(() => {
    map.setView(center, zoom);
  }, [center, zoom, map]);
  return null;
}

const RiskHeatmap = ({ data, eventType, driver, center, zoom, gpsRoute, useContextualLegend }) => {
  const mapCenter = center || [39.8283, -98.5795];
  const mapZoom = zoom || 4;
  
  // Get legend content based on risk dimension
  const getLegendContent = () => {
    const legends = {
      'Overall Risk': {
        title: 'Overall Risk Score',
        levels: [
          { color: '#e5e7eb', label: 'No Data', description: 'Insufficient data' },
          { color: '#86efac', label: 'Low', description: 'Safe conditions, minimal incidents' },
          { color: '#fde047', label: 'Medium', description: 'Moderate risk, normal conditions' },
          { color: '#fb923c', label: 'High', description: 'Elevated risk, caution needed' },
          { color: '#ef4444', label: 'Very High', description: 'Dangerous area, high incident rate' }
        ]
      },
      'Weather Risk': {
        title: 'Weather Risk',
        levels: [
          { color: '#e5e7eb', label: 'No Data', description: 'No weather data' },
          { color: '#86efac', label: 'Low', description: 'Good drainage, handles weather well' },
          { color: '#fde047', label: 'Medium', description: 'Some rain/fog incidents' },
          { color: '#fb923c', label: 'High', description: 'Wet roads, reduced visibility' },
          { color: '#ef4444', label: 'Very High', description: 'Severe weather, fog, poor visibility' }
        ]
      },
      'Time of Day Risk': {
        title: 'Time of Day Risk',
        levels: [
          { color: '#e5e7eb', label: 'No Data', description: 'Insufficient time data' },
          { color: '#86efac', label: 'Low', description: 'Off-peak hours, light traffic' },
          { color: '#fde047', label: 'Medium', description: 'Moderate traffic periods' },
          { color: '#fb923c', label: 'High', description: 'Rush hour approaching' },
          { color: '#ef4444', label: 'Very High', description: 'Peak rush hour, heavy congestion' }
        ]
      },
      'Day/Night Risk': {
        title: 'Day/Night Risk',
        levels: [
          { color: '#e5e7eb', label: 'No Data', description: 'No lighting data' },
          { color: '#86efac', label: 'Low', description: 'Daytime, excellent visibility' },
          { color: '#fde047', label: 'Medium', description: 'Dawn/dusk periods' },
          { color: '#fb923c', label: 'High', description: 'Night operations, reduced visibility' },
          { color: '#ef4444', label: 'Very High', description: 'Late night, poor lighting, fatigue risk' }
        ]
      },
      'Road Type Risk': {
        title: 'Road Type Risk',
        levels: [
          { color: '#e5e7eb', label: 'No Data', description: 'Unknown road type' },
          { color: '#86efac', label: 'Low', description: 'Residential, low speed limits' },
          { color: '#fde047', label: 'Medium', description: 'Urban streets, moderate traffic' },
          { color: '#fb923c', label: 'High', description: 'Highways, higher speeds' },
          { color: '#ef4444', label: 'Very High', description: 'Interstates, high-speed merging' }
        ]
      },
      'Hard Braking Risk': {
        title: 'Hard Braking Risk',
        levels: [
          { color: '#e5e7eb', label: 'No Data', description: 'No braking data' },
          { color: '#86efac', label: 'Low', description: 'Smooth traffic flow' },
          { color: '#fde047', label: 'Medium', description: 'Occasional hard stops' },
          { color: '#fb923c', label: 'High', description: 'Frequent hard braking events' },
          { color: '#ef4444', label: 'Very High', description: 'Constant stop-and-go, sudden stops' }
        ]
      },
      'Speeding Risk': {
        title: 'Speeding Risk',
        levels: [
          { color: '#e5e7eb', label: 'No Data', description: 'No speed data' },
          { color: '#86efac', label: 'Low', description: 'Drivers follow speed limits' },
          { color: '#fde047', label: 'Medium', description: 'Moderate speeding observed' },
          { color: '#fb923c', label: 'High', description: 'Frequent speeding violations' },
          { color: '#ef4444', label: 'Very High', description: 'Excessive speeding, high-speed crashes' }
        ]
      },
      'Harsh Acceleration Risk': {
        title: 'Harsh Acceleration Risk',
        levels: [
          { color: '#e5e7eb', label: 'No Data', description: 'No acceleration data' },
          { color: '#86efac', label: 'Low', description: 'Smooth acceleration patterns' },
          { color: '#fde047', label: 'Medium', description: 'Some aggressive starts' },
          { color: '#fb923c', label: 'High', description: 'Frequent rapid acceleration' },
          { color: '#ef4444', label: 'Very High', description: 'Constant aggressive driving' }
        ]
      },
      'Sharp Turn Risk': {
        title: 'Sharp Turn Risk',
        levels: [
          { color: '#e5e7eb', label: 'No Data', description: 'No turn data' },
          { color: '#86efac', label: 'Low', description: 'Gentle curves, safe turns' },
          { color: '#fde047', label: 'Medium', description: 'Some sharp corners' },
          { color: '#fb923c', label: 'High', description: 'Frequent sharp turns, high G-force' },
          { color: '#ef4444', label: 'Very High', description: 'Dangerous curves, rollover risk' }
        ]
      }
    };
    
    return legends[eventType] || legends['Overall Risk'];
  };

  const getColorForCount = (count) => {
    if (count === 0) return '#e5e7eb';
    if (count <= 2) return '#86efac';
    if (count <= 5) return '#fde047';
    if (count <= 10) return '#fb923c';
    return '#ef4444';
  };

  return (
    <div className="relative w-full h-full" style={{ minHeight: '500px' }}>
      <MapContainer
        center={mapCenter}
        zoom={mapZoom}
        style={{ height: '100%', width: '100%', borderRadius: '8px' }}
        scrollWheelZoom={true}
      >
        <ChangeView center={mapCenter} zoom={mapZoom} />
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        
        {data.map((region, index) => {
          const eventCount = region.displayEvents !== undefined ? region.displayEvents : region.totalEvents || region.events || 0;
          
          return (
            <CircleMarker
              key={index}
              center={[region.lat, region.lng]}
              radius={Math.sqrt(eventCount) * 5}
              fillColor={getColorForCount(eventCount)}
              color="#fff"
              weight={2}
              opacity={0.8}
              fillOpacity={0.6}
            >
              <Popup>
                <div className="text-sm">
                  <div className="font-bold text-gray-900 mb-2">{region.state}</div>
                  <div className="space-y-1 text-xs">
                    <div><strong>Total Events:</strong> {eventCount}</div>
                    {region.hardBraking !== undefined && (
                      <>
                        <div><strong>Hard Braking:</strong> {region.hardBraking}</div>
                        <div><strong>Speeding:</strong> {region.speeding}</div>
                        <div><strong>Harsh Acceleration:</strong> {region.harshAcceleration}</div>
                        <div><strong>Distraction:</strong> {region.distraction}</div>
                        <div><strong>Sharp Cornering:</strong> {region.sharpCornering}</div>
                      </>
                    )}
                  </div>
                </div>
              </Popup>
            </CircleMarker>
          );
        })}

        {/* GPS Route Points (dots only, no connecting line) */}
        {gpsRoute && gpsRoute.length > 0 && (
          <>
            {/* Show markers at key points along route */}
            {gpsRoute.filter((_, idx) => idx % 20 === 0).map((point, idx) => (
              <CircleMarker
                key={`route-${idx}`}
                center={[point.lat, point.lng]}
                radius={8}
                fillColor={point.risk > 70 ? '#ef4444' : point.risk > 50 ? '#f59e0b' : '#10b981'}
                color="#fff"
                weight={2}
                opacity={1}
                fillOpacity={0.9}
              >
                <Popup>
                  <div className="text-xs">
                    <div className="font-bold mb-1">{point.timestamp}</div>
                    <div>Speed: {point.speed} mph</div>
                    <div>Risk Score: {point.risk}</div>
                    <div>{point.dayNight} • {point.weather}</div>
                  </div>
                </Popup>
              </CircleMarker>
            ))}
          </>
        )}
      </MapContainer>
      
      {/* Legend Overlay */}
      {useContextualLegend ? (
        // Contextual legend with descriptions (for Route Risk service)
        <div className="absolute bottom-4 right-4 bg-white p-3 rounded-lg border border-gray-300 shadow-lg z-[1000] max-w-xs">
          <div className="text-xs font-semibold text-gray-700 mb-2">{getLegendContent().title}</div>
          <div className="space-y-1.5 text-xs">
            {getLegendContent().levels.map((level, idx) => (
              <div key={idx} className="flex items-start gap-2">
                <div className="w-4 h-4 rounded-full border border-white flex-shrink-0 mt-0.5" style={{backgroundColor: level.color}}></div>
                <div className="flex-1">
                  <div className="font-semibold text-gray-900">{level.label}</div>
                  <div className="text-gray-600 text-[10px] leading-tight">{level.description}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        // Simple legend for event counts (for Risk Scoring service)
        <div className="absolute bottom-4 right-4 bg-white p-3 rounded-lg border border-gray-300 shadow-lg z-[1000]">
          <div className="text-xs font-semibold text-gray-700 mb-2">Event Intensity</div>
          <div className="space-y-1 text-xs">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-gray-200 rounded-full border border-white"></div>
              <span>0 events</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full border border-white" style={{backgroundColor: '#86efac'}}></div>
              <span>1-2 events</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full border border-white" style={{backgroundColor: '#fde047'}}></div>
              <span>3-5 events</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full border border-white" style={{backgroundColor: '#fb923c'}}></div>
              <span>6-10 events</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-red-500 rounded-full border border-white"></div>
              <span>11+ events</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default RiskHeatmap;

