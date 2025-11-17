// Nexar Services Dummy Data Generator

// ========================================
// SERVICE 1: RISK SCORING & DRIVER BEHAVIOR
// ========================================

export const generateRiskScoringData = () => {
  return {
    summary: {
      fleetAvgRiskScore: 68,
      highRiskDrivers: 2,
      totalDrivers: 5,
      eventsThisMonth: 47,
      riskTrend: -5, // negative is improvement
    },
    recentEvents: [
      { id: 'E001', driver: 'John Smith', vehicle: 'V-101', eventType: 'Hard Braking', severity: 'High', timestamp: '2024-10-22 14:23:15', location: 'I-95 N, Mile 142', speed: '68 mph', gForce: '-0.9g', duration: '2.1s', videoAvailable: true, details: 'Sudden deceleration from 68 to 35 mph in 2.1s' },
      { id: 'E002', driver: 'John Smith', vehicle: 'V-101', eventType: 'Speeding', severity: 'Medium', timestamp: '2024-10-22 13:45:32', location: 'Route 1, Newark', speed: '72 mph', gForce: 'N/A', duration: '3.2 mi', videoAvailable: true, details: 'Exceeded speed limit by 17 mph for 3.2 miles' },
      { id: 'E003', driver: 'Sarah Johnson', vehicle: 'V-102', eventType: 'Hard Braking', severity: 'Medium', timestamp: '2024-10-22 11:18:47', location: 'NJ Turnpike, Exit 7', speed: '55 mph', gForce: '-0.7g', duration: '2.8s', videoAvailable: true, details: 'Sudden deceleration from 55 to 22 mph in 2.8s' },
      { id: 'E004', driver: 'John Smith', vehicle: 'V-101', eventType: 'Harsh Acceleration', severity: 'Medium', timestamp: '2024-10-22 09:33:21', location: 'Local - Center City', speed: '25 mph', gForce: '0.6g', duration: '3.5s', videoAvailable: false, details: 'Rapid acceleration 0 to 45 mph in 3.5s' },
      { id: 'E005', driver: 'David Wilson', vehicle: 'V-102', eventType: 'Distraction', severity: 'High', timestamp: '2024-10-21 16:55:09', location: 'I-76 Downtown', speed: '58 mph', gForce: 'N/A', duration: '4.2s', videoAvailable: true, details: 'Eyes off road for 4.2 seconds' },
      { id: 'E006', driver: 'Sarah Johnson', vehicle: 'V-102', eventType: 'Hard Braking', severity: 'Low', timestamp: '2024-10-21 15:12:33', location: 'Route 130 Industrial', speed: '42 mph', gForce: '-0.5g', duration: '3.1s', videoAvailable: false, details: 'Deceleration from 42 to 15 mph in 3.1s' },
      { id: 'E007', driver: 'Mike Davis', vehicle: 'V-103', eventType: 'Harsh Acceleration', severity: 'Medium', timestamp: '2024-10-21 12:44:18', location: 'I-295 Loop', speed: '35 mph', gForce: '0.7g', duration: '4.2s', videoAvailable: true, details: 'Rapid acceleration from 15 to 50 mph in 4.2s' },
      { id: 'E008', driver: 'John Smith', vehicle: 'V-101', eventType: 'Speeding', severity: 'High', timestamp: '2024-10-21 10:27:55', location: 'I-95 N, Mile 155', speed: '78 mph', gForce: 'N/A', duration: '5.8 mi', videoAvailable: true, details: 'Exceeded speed limit by 23 mph for 5.8 miles' },
      { id: 'E009', driver: 'John Smith', vehicle: 'V-101', eventType: 'Sharp Cornering', severity: 'Medium', timestamp: '2024-10-20 17:08:42', location: 'Local Delivery Route', speed: '38 mph', gForce: '0.8g', duration: '1.8s', videoAvailable: false, details: 'Lateral G-force 0.8g during turn' },
      { id: 'E010', driver: 'Sarah Johnson', vehicle: 'V-102', eventType: 'Hard Braking', severity: 'Medium', timestamp: '2024-10-20 14:51:26', location: 'PA-63 Suburban', speed: '48 mph', gForce: '-0.6g', duration: '2.5s', videoAvailable: true, details: 'Deceleration from 48 to 18 mph in 2.5s' },
      { id: 'E011', driver: 'Emily Chen', vehicle: 'V-101', eventType: 'Speeding', severity: 'Low', timestamp: '2024-10-20 10:15:22', location: 'Highway 202 North', speed: '67 mph', gForce: 'N/A', duration: '1.5 mi', videoAvailable: true, details: 'Exceeded speed limit by 12 mph for 1.5 miles' },
      { id: 'E012', driver: 'Mike Davis', vehicle: 'V-103', eventType: 'Hard Braking', severity: 'Medium', timestamp: '2024-10-19 16:42:11', location: 'I-76 Downtown Exit', speed: '62 mph', gForce: '-0.8g', duration: '2.4s', videoAvailable: true, details: 'Sudden deceleration from 62 to 28 mph in 2.4s' },
      { id: 'E013', driver: 'John Smith', vehicle: 'V-101', eventType: 'Distraction', severity: 'High', timestamp: '2024-10-19 14:28:35', location: 'Route 1 Corridor', speed: '65 mph', gForce: 'N/A', duration: '5.1s', videoAvailable: true, details: 'Eyes off road for 5.1 seconds while checking device' },
      { id: 'E014', driver: 'David Wilson', vehicle: 'V-102', eventType: 'Harsh Acceleration', severity: 'Low', timestamp: '2024-10-19 11:55:48', location: 'Local - Residential', speed: '28 mph', gForce: '0.5g', duration: '4.8s', videoAvailable: false, details: 'Acceleration from 10 to 40 mph in 4.8s' },
      { id: 'E015', driver: 'Sarah Johnson', vehicle: 'V-102', eventType: 'Sharp Cornering', severity: 'High', timestamp: '2024-10-19 09:12:19', location: 'I-295 Loop Exit', speed: '45 mph', gForce: '0.9g', duration: '2.2s', videoAvailable: true, details: 'High lateral G-force 0.9g during sharp turn' },
      { id: 'E016', driver: 'John Smith', vehicle: 'V-101', eventType: 'Speeding', severity: 'High', timestamp: '2024-10-18 17:33:07', location: 'I-95 N, Mile 148', speed: '82 mph', gForce: 'N/A', duration: '7.2 mi', videoAvailable: true, details: 'Exceeded speed limit by 27 mph for 7.2 miles' },
      { id: 'E017', driver: 'Emily Chen', vehicle: 'V-101', eventType: 'Hard Braking', severity: 'Low', timestamp: '2024-10-18 15:07:42', location: 'PA-63 Suburban', speed: '38 mph', gForce: '-0.4g', duration: '3.5s', videoAvailable: false, details: 'Gradual deceleration from 38 to 10 mph in 3.5s' },
      { id: 'E018', driver: 'Mike Davis', vehicle: 'V-103', eventType: 'Harsh Acceleration', severity: 'Medium', timestamp: '2024-10-18 13:44:53', location: 'NJ Turnpike South', speed: '42 mph', gForce: '0.6g', duration: '3.8s', videoAvailable: true, details: 'Rapid acceleration from 20 to 55 mph in 3.8s' },
      { id: 'E019', driver: 'Sarah Johnson', vehicle: 'V-102', eventType: 'Distraction', severity: 'Medium', timestamp: '2024-10-18 10:22:18', location: 'Route 130 Industrial', speed: '52 mph', gForce: 'N/A', duration: '3.8s', videoAvailable: true, details: 'Looking away from road for 3.8 seconds' },
      { id: 'E020', driver: 'John Smith', vehicle: 'V-101', eventType: 'Hard Braking', severity: 'High', timestamp: '2024-10-17 16:18:29', location: 'I-95 N, Mile 138', speed: '71 mph', gForce: '-1.0g', duration: '1.9s', videoAvailable: true, details: 'Emergency braking from 71 to 32 mph in 1.9s' },
      { id: 'E021', driver: 'David Wilson', vehicle: 'V-102', eventType: 'Speeding', severity: 'Medium', timestamp: '2024-10-17 14:05:44', location: 'Route 1, Newark', speed: '68 mph', gForce: 'N/A', duration: '2.8 mi', videoAvailable: false, details: 'Exceeded speed limit by 13 mph for 2.8 miles' },
      { id: 'E022', driver: 'Mike Davis', vehicle: 'V-103', eventType: 'Sharp Cornering', severity: 'Low', timestamp: '2024-10-17 11:41:15', location: 'Local Delivery Route', speed: '32 mph', gForce: '0.6g', duration: '2.1s', videoAvailable: false, details: 'Moderate cornering with 0.6g lateral force' },
      { id: 'E023', driver: 'Sarah Johnson', vehicle: 'V-102', eventType: 'Hard Braking', severity: 'Medium', timestamp: '2024-10-17 09:27:38', location: 'I-76 Downtown', speed: '58 mph', gForce: '-0.7g', duration: '2.6s', videoAvailable: true, details: 'Sudden deceleration from 58 to 25 mph in 2.6s' },
      { id: 'E024', driver: 'Emily Chen', vehicle: 'V-101', eventType: 'Harsh Acceleration', severity: 'Low', timestamp: '2024-10-16 17:52:03', location: 'PA-63 Suburban', speed: '35 mph', gForce: '0.5g', duration: '4.5s', videoAvailable: false, details: 'Moderate acceleration from 15 to 42 mph in 4.5s' },
      { id: 'E025', driver: 'John Smith', vehicle: 'V-101', eventType: 'Distraction', severity: 'High', timestamp: '2024-10-16 15:33:47', location: 'I-95 N, Mile 152', speed: '68 mph', gForce: 'N/A', duration: '4.8s', videoAvailable: true, details: 'Eyes off road for 4.8 seconds at highway speed' }
    ],
    driverLeaderboard: [
      {
        id: 'D001',
        name: 'John Smith',
        riskScore: 85,
        riskLevel: 'High',
        trend: 'up',
        trendValue: '+8%',
        eventsCount: 23,
        eventsPerMile: 0.18,
        riskFactors: { hardBraking: 35, harshAcceleration: 30, speeding: 25, distraction: 10 }
      },
      {
        id: 'D002',
        name: 'Sarah Johnson',
        riskScore: 72,
        riskLevel: 'Medium',
        trend: 'down',
        trendValue: '-3%',
        eventsCount: 14,
        eventsPerMile: 0.12,
        riskFactors: { hardBraking: 40, harshAcceleration: 25, speeding: 30, distraction: 5 }
      },
      {
        id: 'D003',
        name: 'Mike Davis',
        riskScore: 64,
        riskLevel: 'Medium',
        trend: 'stable',
        trendValue: '0%',
        eventsCount: 8,
        eventsPerMile: 0.09,
        riskFactors: { hardBraking: 30, harshAcceleration: 35, speeding: 25, distraction: 10 }
      },
      {
        id: 'D004',
        name: 'Emily Chen',
        riskScore: 52,
        riskLevel: 'Low',
        trend: 'down',
        trendValue: '-12%',
        eventsCount: 2,
        eventsPerMile: 0.03,
        riskFactors: { hardBraking: 25, harshAcceleration: 20, speeding: 45, distraction: 10 }
      },
      {
        id: 'D005',
        name: 'David Wilson',
        riskScore: 67,
        riskLevel: 'Medium',
        trend: 'up',
        trendValue: '+5%',
        eventsCount: 0,
        eventsPerMile: 0.00,
        riskFactors: { hardBraking: 35, harshAcceleration: 30, speeding: 20, distraction: 15 }
      }
    ],
    riskScoreTrend: [
      { date: 'Oct 1', 'John Smith': 77, 'Sarah Johnson': 75, 'Mike Davis': 64, 'Emily Chen': 64, 'David Wilson': 62 },
      { date: 'Oct 8', 'John Smith': 80, 'Sarah Johnson': 73, 'Mike Davis': 66, 'Emily Chen': 60, 'David Wilson': 64 },
      { date: 'Oct 15', 'John Smith': 83, 'Sarah Johnson': 74, 'Mike Davis': 62, 'Emily Chen': 56, 'David Wilson': 65 },
      { date: 'Oct 22', 'John Smith': 85, 'Sarah Johnson': 72, 'Mike Davis': 64, 'Emily Chen': 52, 'David Wilson': 67 }
    ],
    heatmapData: {
      regions: [
        // Northeast (Mix of green, yellow, orange, red)
        { state: 'Pennsylvania', city: 'Philadelphia', lat: 39.9526, lng: -75.1652, totalEvents: 15, hardBraking: 6, speeding: 5, harshAcceleration: 3, distraction: 1, sharpCornering: 0 },
        { state: 'Pennsylvania', city: 'Pittsburgh', lat: 40.4406, lng: -79.9959, totalEvents: 8, hardBraking: 3, speeding: 3, harshAcceleration: 2, distraction: 0, sharpCornering: 0 },
        { state: 'New Jersey', city: 'Newark', lat: 40.7357, lng: -74.1724, totalEvents: 12, hardBraking: 5, speeding: 4, harshAcceleration: 2, distraction: 1, sharpCornering: 0 },
        { state: 'New Jersey', city: 'Jersey City', lat: 40.7178, lng: -74.0431, totalEvents: 6, hardBraking: 2, speeding: 2, harshAcceleration: 1, distraction: 1, sharpCornering: 0 },
        { state: 'New York', city: 'New York City', lat: 40.7128, lng: -74.0060, totalEvents: 18, hardBraking: 7, speeding: 6, harshAcceleration: 4, distraction: 1, sharpCornering: 0 },
        { state: 'New York', city: 'Buffalo', lat: 42.8864, lng: -78.8784, totalEvents: 5, hardBraking: 2, speeding: 2, harshAcceleration: 1, distraction: 0, sharpCornering: 0 },
        { state: 'Massachusetts', city: 'Boston', lat: 42.3601, lng: -71.0589, totalEvents: 10, hardBraking: 4, speeding: 3, harshAcceleration: 2, distraction: 1, sharpCornering: 0 },
        { state: 'Connecticut', city: 'Hartford', lat: 41.7658, lng: -72.6734, totalEvents: 4, hardBraking: 2, speeding: 1, harshAcceleration: 1, distraction: 0, sharpCornering: 0 },
        { state: 'Rhode Island', city: 'Providence', lat: 41.8240, lng: -71.4128, totalEvents: 3, hardBraking: 1, speeding: 1, harshAcceleration: 1, distraction: 0, sharpCornering: 0 },
        { state: 'Delaware', city: 'Wilmington', lat: 39.7391, lng: -75.5398, totalEvents: 4, hardBraking: 2, speeding: 1, harshAcceleration: 1, distraction: 0, sharpCornering: 0 },
        { state: 'Maryland', city: 'Baltimore', lat: 39.2904, lng: -76.6122, totalEvents: 9, hardBraking: 4, speeding: 3, harshAcceleration: 2, distraction: 0, sharpCornering: 0 },
        
        // Southeast (More variety)
        { state: 'Virginia', city: 'Richmond', lat: 37.5407, lng: -77.4360, totalEvents: 9, hardBraking: 4, speeding: 3, harshAcceleration: 2, distraction: 0, sharpCornering: 0 },
        { state: 'North Carolina', city: 'Charlotte', lat: 35.2271, lng: -80.8431, totalEvents: 8, hardBraking: 3, speeding: 3, harshAcceleration: 2, distraction: 0, sharpCornering: 0 },
        { state: 'North Carolina', city: 'Raleigh', lat: 35.7796, lng: -78.6382, totalEvents: 6, hardBraking: 2, speeding: 2, harshAcceleration: 1, distraction: 1, sharpCornering: 0 },
        { state: 'South Carolina', city: 'Charleston', lat: 32.7765, lng: -79.9311, totalEvents: 5, hardBraking: 2, speeding: 2, harshAcceleration: 1, distraction: 0, sharpCornering: 0 },
        { state: 'Georgia', city: 'Atlanta', lat: 33.7490, lng: -84.3880, totalEvents: 13, hardBraking: 5, speeding: 4, harshAcceleration: 3, distraction: 1, sharpCornering: 0 },
        { state: 'Florida', city: 'Miami', lat: 25.7617, lng: -80.1918, totalEvents: 11, hardBraking: 4, speeding: 4, harshAcceleration: 2, distraction: 1, sharpCornering: 0 },
        { state: 'Florida', city: 'Orlando', lat: 28.5383, lng: -81.3792, totalEvents: 9, hardBraking: 4, speeding: 3, harshAcceleration: 2, distraction: 0, sharpCornering: 0 },
        { state: 'Florida', city: 'Tampa', lat: 27.9506, lng: -82.4572, totalEvents: 8, hardBraking: 3, speeding: 3, harshAcceleration: 2, distraction: 0, sharpCornering: 0 },
        
        // Midwest (Better spread)
        { state: 'Ohio', city: 'Cleveland', lat: 41.4993, lng: -81.6944, totalEvents: 7, hardBraking: 3, speeding: 2, harshAcceleration: 2, distraction: 0, sharpCornering: 0 },
        { state: 'Ohio', city: 'Columbus', lat: 39.9612, lng: -82.9988, totalEvents: 9, hardBraking: 4, speeding: 3, harshAcceleration: 2, distraction: 0, sharpCornering: 0 },
        { state: 'Michigan', city: 'Detroit', lat: 42.3314, lng: -83.0458, totalEvents: 11, hardBraking: 5, speeding: 4, harshAcceleration: 2, distraction: 0, sharpCornering: 0 },
        { state: 'Illinois', city: 'Chicago', lat: 41.8781, lng: -87.6298, totalEvents: 16, hardBraking: 6, speeding: 5, harshAcceleration: 4, distraction: 1, sharpCornering: 0 },
        { state: 'Indiana', city: 'Indianapolis', lat: 39.7684, lng: -86.1581, totalEvents: 7, hardBraking: 3, speeding: 2, harshAcceleration: 2, distraction: 0, sharpCornering: 0 },
        { state: 'Wisconsin', city: 'Milwaukee', lat: 43.0389, lng: -87.9065, totalEvents: 5, hardBraking: 2, speeding: 2, harshAcceleration: 1, distraction: 0, sharpCornering: 0 },
        { state: 'Minnesota', city: 'Minneapolis', lat: 44.9778, lng: -93.2650, totalEvents: 6, hardBraking: 2, speeding: 2, harshAcceleration: 1, distraction: 1, sharpCornering: 0 },
        { state: 'Missouri', city: 'St. Louis', lat: 38.6270, lng: -90.1994, totalEvents: 8, hardBraking: 3, speeding: 3, harshAcceleration: 2, distraction: 0, sharpCornering: 0 },
        { state: 'Kansas', city: 'Kansas City', lat: 39.0997, lng: -94.5786, totalEvents: 5, hardBraking: 2, speeding: 2, harshAcceleration: 1, distraction: 0, sharpCornering: 0 },
        
        // South (Better variety)
        { state: 'Texas', city: 'Houston', lat: 29.7604, lng: -95.3698, totalEvents: 14, hardBraking: 6, speeding: 5, harshAcceleration: 3, distraction: 0, sharpCornering: 0 },
        { state: 'Texas', city: 'Dallas', lat: 32.7767, lng: -96.7970, totalEvents: 12, hardBraking: 5, speeding: 4, harshAcceleration: 3, distraction: 0, sharpCornering: 0 },
        { state: 'Texas', city: 'Austin', lat: 30.2672, lng: -97.7431, totalEvents: 9, hardBraking: 4, speeding: 3, harshAcceleration: 2, distraction: 0, sharpCornering: 0 },
        { state: 'Texas', city: 'San Antonio', lat: 29.4241, lng: -98.4936, totalEvents: 8, hardBraking: 3, speeding: 3, harshAcceleration: 2, distraction: 0, sharpCornering: 0 },
        { state: 'Louisiana', city: 'New Orleans', lat: 29.9511, lng: -90.0715, totalEvents: 10, hardBraking: 4, speeding: 3, harshAcceleration: 2, distraction: 1, sharpCornering: 0 },
        { state: 'Tennessee', city: 'Nashville', lat: 36.1627, lng: -86.7816, totalEvents: 7, hardBraking: 3, speeding: 2, harshAcceleration: 2, distraction: 0, sharpCornering: 0 },
        { state: 'Tennessee', city: 'Memphis', lat: 35.1495, lng: -90.0490, totalEvents: 6, hardBraking: 2, speeding: 2, harshAcceleration: 1, distraction: 1, sharpCornering: 0 },
        { state: 'Kentucky', city: 'Louisville', lat: 38.2527, lng: -85.7585, totalEvents: 5, hardBraking: 2, speeding: 2, harshAcceleration: 1, distraction: 0, sharpCornering: 0 },
        { state: 'Alabama', city: 'Birmingham', lat: 33.5186, lng: -86.8104, totalEvents: 6, hardBraking: 2, speeding: 2, harshAcceleration: 1, distraction: 1, sharpCornering: 0 },
        { state: 'Mississippi', city: 'Jackson', lat: 32.2988, lng: -90.1848, totalEvents: 4, hardBraking: 2, speeding: 1, harshAcceleration: 1, distraction: 0, sharpCornering: 0 },
        
        // West (Mix of all colors)
        { state: 'California', city: 'Los Angeles', lat: 34.0522, lng: -118.2437, totalEvents: 18, hardBraking: 7, speeding: 6, harshAcceleration: 4, distraction: 1, sharpCornering: 0 },
        { state: 'California', city: 'San Francisco', lat: 37.7749, lng: -122.4194, totalEvents: 13, hardBraking: 5, speeding: 4, harshAcceleration: 3, distraction: 1, sharpCornering: 0 },
        { state: 'California', city: 'San Diego', lat: 32.7157, lng: -117.1611, totalEvents: 10, hardBraking: 4, speeding: 3, harshAcceleration: 2, distraction: 1, sharpCornering: 0 },
        { state: 'California', city: 'Sacramento', lat: 38.5816, lng: -121.4944, totalEvents: 7, hardBraking: 3, speeding: 2, harshAcceleration: 2, distraction: 0, sharpCornering: 0 },
        { state: 'Washington', city: 'Seattle', lat: 47.6062, lng: -122.3321, totalEvents: 10, hardBraking: 4, speeding: 3, harshAcceleration: 2, distraction: 1, sharpCornering: 0 },
        { state: 'Oregon', city: 'Portland', lat: 45.5152, lng: -122.6784, totalEvents: 8, hardBraking: 3, speeding: 3, harshAcceleration: 2, distraction: 0, sharpCornering: 0 },
        { state: 'Nevada', city: 'Las Vegas', lat: 36.1699, lng: -115.1398, totalEvents: 9, hardBraking: 4, speeding: 3, harshAcceleration: 2, distraction: 0, sharpCornering: 0 },
        { state: 'Arizona', city: 'Phoenix', lat: 33.4484, lng: -112.0740, totalEvents: 11, hardBraking: 4, speeding: 4, harshAcceleration: 2, distraction: 1, sharpCornering: 0 },
        { state: 'Colorado', city: 'Denver', lat: 39.7392, lng: -104.9903, totalEvents: 8, hardBraking: 3, speeding: 3, harshAcceleration: 2, distraction: 0, sharpCornering: 0 },
        { state: 'Utah', city: 'Salt Lake City', lat: 40.7608, lng: -111.8910, totalEvents: 5, hardBraking: 2, speeding: 2, harshAcceleration: 1, distraction: 0, sharpCornering: 0 },
        { state: 'New Mexico', city: 'Albuquerque', lat: 35.0844, lng: -106.6504, totalEvents: 4, hardBraking: 2, speeding: 1, harshAcceleration: 1, distraction: 0, sharpCornering: 0 },
        
        // Mountain States (Green/Yellow)
        { state: 'Montana', city: 'Billings', lat: 45.7833, lng: -108.5007, totalEvents: 2, hardBraking: 1, speeding: 1, harshAcceleration: 0, distraction: 0, sharpCornering: 0 },
        { state: 'Wyoming', city: 'Cheyenne', lat: 41.1400, lng: -104.8202, totalEvents: 2, hardBraking: 1, speeding: 1, harshAcceleration: 0, distraction: 0, sharpCornering: 0 },
        { state: 'Idaho', city: 'Boise', lat: 43.6150, lng: -116.2023, totalEvents: 3, hardBraking: 1, speeding: 1, harshAcceleration: 1, distraction: 0, sharpCornering: 0 },
        
        // South Central (Yellow/Orange)
        { state: 'Oklahoma', city: 'Oklahoma City', lat: 35.4676, lng: -97.5164, totalEvents: 6, hardBraking: 2, speeding: 2, harshAcceleration: 1, distraction: 1, sharpCornering: 0 },
        { state: 'Arkansas', city: 'Little Rock', lat: 34.7465, lng: -92.2896, totalEvents: 4, hardBraking: 2, speeding: 1, harshAcceleration: 1, distraction: 0, sharpCornering: 0 },
        
        // Northwest (Green/Yellow)
        { state: 'Iowa', city: 'Des Moines', lat: 41.5868, lng: -93.6250, totalEvents: 4, hardBraking: 2, speeding: 1, harshAcceleration: 1, distraction: 0, sharpCornering: 0 },
        { state: 'Nebraska', city: 'Omaha', lat: 41.2565, lng: -95.9345, totalEvents: 5, hardBraking: 2, speeding: 2, harshAcceleration: 1, distraction: 0, sharpCornering: 0 },
        { state: 'South Dakota', city: 'Sioux Falls', lat: 43.5460, lng: -96.7313, totalEvents: 2, hardBraking: 1, speeding: 1, harshAcceleration: 0, distraction: 0, sharpCornering: 0 },
        { state: 'North Dakota', city: 'Fargo', lat: 46.8772, lng: -96.7898, totalEvents: 1, hardBraking: 1, speeding: 0, harshAcceleration: 0, distraction: 0, sharpCornering: 0 }
      ],
      eventsByDriver: {
        'John Smith': [
          { state: 'Pennsylvania', city: 'Philadelphia', lat: 39.9526, lng: -75.1652, events: 5 },
          { state: 'New Jersey', city: 'Newark', lat: 40.7357, lng: -74.1724, events: 4 },
          { state: 'New York', city: 'New York City', lat: 40.7128, lng: -74.0060, events: 6 },
          { state: 'Maryland', city: 'Baltimore', lat: 39.2904, lng: -76.6122, events: 3 },
          { state: 'Virginia', city: 'Richmond', lat: 37.5407, lng: -77.4360, events: 3 },
          { state: 'Georgia', city: 'Atlanta', lat: 33.7490, lng: -84.3880, events: 4 },
          { state: 'Texas', city: 'Dallas', lat: 32.7767, lng: -96.7970, events: 5 },
          { state: 'Illinois', city: 'Chicago', lat: 41.8781, lng: -87.6298, events: 6 },
          { state: 'California', city: 'Los Angeles', lat: 34.0522, lng: -118.2437, events: 7 }
        ],
        'Sarah Johnson': [
          { state: 'Pennsylvania', city: 'Pittsburgh', lat: 40.4406, lng: -79.9959, events: 3 },
          { state: 'Ohio', city: 'Columbus', lat: 39.9612, lng: -82.9988, events: 3 },
          { state: 'Michigan', city: 'Detroit', lat: 42.3314, lng: -83.0458, events: 4 },
          { state: 'Wisconsin', city: 'Milwaukee', lat: 43.0389, lng: -87.9065, events: 2 },
          { state: 'Minnesota', city: 'Minneapolis', lat: 44.9778, lng: -93.2650, events: 2 },
          { state: 'Colorado', city: 'Denver', lat: 39.7392, lng: -104.9903, events: 3 },
          { state: 'Washington', city: 'Seattle', lat: 47.6062, lng: -122.3321, events: 4 },
          { state: 'Oregon', city: 'Portland', lat: 45.5152, lng: -122.6784, events: 3 }
        ],
        'Mike Davis': [
          { state: 'Florida', city: 'Miami', lat: 25.7617, lng: -80.1918, events: 4 },
          { state: 'Florida', city: 'Orlando', lat: 28.5383, lng: -81.3792, events: 3 },
          { state: 'Florida', city: 'Tampa', lat: 27.9506, lng: -82.4572, events: 3 },
          { state: 'North Carolina', city: 'Charlotte', lat: 35.2271, lng: -80.8431, events: 3 },
          { state: 'South Carolina', city: 'Charleston', lat: 32.7765, lng: -79.9311, events: 2 },
          { state: 'Tennessee', city: 'Nashville', lat: 36.1627, lng: -86.7816, events: 3 }
        ],
        'Emily Chen': [
          { state: 'California', city: 'San Francisco', lat: 37.7749, lng: -122.4194, events: 5 },
          { state: 'California', city: 'San Diego', lat: 32.7157, lng: -117.1611, events: 4 },
          { state: 'California', city: 'Sacramento', lat: 38.5816, lng: -121.4944, events: 3 },
          { state: 'Arizona', city: 'Phoenix', lat: 33.4484, lng: -112.0740, events: 4 },
          { state: 'Nevada', city: 'Las Vegas', lat: 36.1699, lng: -115.1398, events: 3 }
        ],
        'David Wilson': [
          { state: 'Massachusetts', city: 'Boston', lat: 42.3601, lng: -71.0589, events: 4 },
          { state: 'Connecticut', city: 'Hartford', lat: 41.7658, lng: -72.6734, events: 2 },
          { state: 'Rhode Island', city: 'Providence', lat: 41.8240, lng: -71.4128, events: 1 },
          { state: 'New York', city: 'Buffalo', lat: 42.8864, lng: -78.8784, events: 2 },
          { state: 'Texas', city: 'Houston', lat: 29.7604, lng: -95.3698, events: 5 },
          { state: 'Texas', city: 'Austin', lat: 30.2672, lng: -97.7431, events: 3 }
        ]
      }
    }
  };
};

// ========================================
// SERVICE 2: ROUTE & ROAD SEGMENT RISK
// ========================================

export const generateRouteRiskData = () => {
  // Generate GPS tracks for each driver (showing route with 30-second intervals)
  const generateGPSRoute = (startLat, startLng, endLat, endLng, durationMinutes, driverName, startHour) => {
    const points = [];
    const totalPoints = Math.floor(durationMinutes * 2); // 30-second intervals
    
    for (let i = 0; i <= totalPoints; i++) {
      const progress = i / totalPoints;
      const lat = startLat + (endLat - startLat) * progress;
      const lng = startLng + (endLng - startLng) * progress;
      
      const minutesElapsed = i * 0.5;
      const currentHour = startHour + Math.floor(minutesElapsed / 60);
      const mins = Math.floor(minutesElapsed % 60);
      const secs = Math.floor((minutesElapsed % 1) * 60);
      
      const isDayTime = currentHour >= 6 && currentHour < 20;
      const isRushHour = (currentHour >= 7 && currentHour <= 9) || (currentHour >= 16 && currentHour <= 19);
      
      // Vary speed and risk based on progress and conditions
      let speed = 45 + Math.sin(progress * Math.PI * 4) * 20; // Varies 25-65 mph
      let baseRisk = 40 + Math.sin(progress * Math.PI * 3) * 25; // Varies 15-65
      
      if (isRushHour) baseRisk += 15;
      if (!isDayTime) baseRisk -= 10;
      
      const weather = Math.random() > 0.8 ? 'Rain' : Math.random() > 0.95 ? 'Fog' : 'Clear';
      if (weather === 'Rain') baseRisk += 12;
      if (weather === 'Fog') baseRisk += 18;
      
      const roadTypes = ['Interstate', 'Highway', 'Urban Street', 'Residential', 'Rural Road'];
      const roadType = roadTypes[Math.floor(Math.random() * roadTypes.length)];
      if (roadType === 'Interstate' || roadType === 'Highway') baseRisk += 8;
      
      points.push({
        timestamp: `${String(Math.floor(startHour + minutesElapsed / 60)).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`,
        lat: parseFloat(lat.toFixed(6)),
        lng: parseFloat(lng.toFixed(6)),
        speed: Math.round(speed),
        risk: Math.min(95, Math.max(15, Math.round(baseRisk))),
        dayNight: isDayTime ? 'Day' : 'Night',
        weather,
        hour: currentHour % 24,
        roadType
      });
    }
    
    return points;
  };

  return {
    summary: {
      highRiskRoutes: 3,
      avgRouteRiskScore: 42,
      nuclearVerdictZones: 1,
      saferRouteSuggestions: 7
    },
    
    // GPS Route Tracks per Driver
    driverGPSRoutes: {
      'John Smith': generateGPSRoute(39.9526, -75.1652, 40.7357, -74.1724, 90, 'John Smith', 8),
      'Sarah Johnson': generateGPSRoute(40.4406, -79.9959, 39.9612, -82.9988, 120, 'Sarah Johnson', 14),
      'Mike Davis': generateGPSRoute(25.7617, -80.1918, 28.5383, -81.3792, 180, 'Mike Davis', 6),
      'Emily Chen': generateGPSRoute(37.7749, -122.4194, 34.0522, -118.2437, 360, 'Emily Chen', 10),
      'David Wilson': generateGPSRoute(42.3601, -71.0589, 40.7128, -74.0060, 240, 'David Wilson', 7)
    },

    // Enhanced location risk data with multi-dimensional risk factors
    locationRiskDetails: [
      { 
        location: 'New York City', state: 'New York', lat: 40.7128, lng: -74.0060,
        overallRisk: 72,
        riskByTime: {
          '0-6': { risk: 38, incidents: 12, description: 'Midnight-6AM: Low traffic, drunk driving risk' },
          '6-10': { risk: 75, incidents: 52, description: '6-10AM: Morning rush hour, high congestion' },
          '10-16': { risk: 58, incidents: 38, description: '10AM-4PM: Moderate traffic, delivery vehicles' },
          '16-20': { risk: 85, incidents: 68, description: '4-8PM: Evening rush, highest risk period' },
          '20-24': { risk: 45, incidents: 22, description: '8PM-Midnight: Decreasing traffic' }
        },
        riskByDayNight: {
          day: { risk: 70, incidents: 158, percentage: 78, description: '6AM-8PM operations' },
          night: { risk: 42, incidents: 44, percentage: 22, description: '8PM-6AM operations' }
        },
        riskByWeather: {
          clear: { risk: 62, incidents: 125, percentage: 62, description: 'Normal conditions' },
          rain: { risk: 85, incidents: 58, percentage: 29, description: 'Wet roads, reduced visibility' },
          snow: { risk: 92, incidents: 12, percentage: 6, description: 'Slippery conditions, heavy braking' },
          fog: { risk: 78, incidents: 7, percentage: 3, description: 'Low visibility' }
        },
        totalIncidents: 202
      },
      {
        location: 'Los Angeles', state: 'California', lat: 34.0522, lng: -118.2437,
        overallRisk: 75,
        riskByTime: {
          '0-6': { risk: 42, incidents: 15, description: 'Late night, some drunk driving' },
          '6-10': { risk: 78, incidents: 58, description: 'Morning commute, freeway congestion' },
          '10-16': { risk: 68, incidents: 45, description: 'Midday traffic, heat stress' },
          '16-20': { risk: 88, incidents: 75, description: 'Worst traffic period in LA' },
          '20-24': { risk: 52, incidents: 28, description: 'Evening traffic easing' }
        },
        riskByDayNight: {
          day: { risk: 75, incidents: 165, percentage: 75 },
          night: { risk: 48, incidents: 56, percentage: 25 }
        },
        riskByWeather: {
          clear: { risk: 72, incidents: 185, percentage: 84 },
          rain: { risk: 90, incidents: 32, percentage: 14 },
          snow: { risk: 0, incidents: 0, percentage: 0 },
          fog: { risk: 82, incidents: 4, percentage: 2 }
        },
        totalIncidents: 221
      },
      {
        location: 'Chicago', state: 'Illinois', lat: 41.8781, lng: -87.6298,
        overallRisk: 68,
        riskByTime: {
          '0-6': { risk: 35, incidents: 10, description: 'Very low traffic' },
          '6-10': { risk: 72, incidents: 48, description: 'Morning rush, lake-effect conditions' },
          '10-16': { risk: 55, incidents: 32, description: 'Moderate midday traffic' },
          '16-20': { risk: 78, incidents: 58, description: 'Evening rush hour' },
          '20-24': { risk: 42, incidents: 18, description: 'Night traffic' }
        },
        riskByDayNight: {
          day: { risk: 68, incidents: 128, percentage: 77 },
          night: { risk: 40, incidents: 38, percentage: 23 }
        },
        riskByWeather: {
          clear: { risk: 58, incidents: 88, percentage: 53 },
          rain: { risk: 78, incidents: 42, percentage: 25 },
          snow: { risk: 88, incidents: 32, percentage: 19 },
          fog: { risk: 70, incidents: 4, percentage: 2 }
        },
        totalIncidents: 166
      }
    ],
    
    topRiskyRoutes: [
      { route: 'I-95 N (Mile 140-165)', riskScore: 78, incidents: 12, milesDriven: 245, riskLevel: 'High', city: 'Philadelphia' },
      { route: 'Route 1 Corridor', riskScore: 72, incidents: 8, milesDriven: 180, riskLevel: 'High', city: 'Newark' },
      { route: 'I-76 Downtown Exit', riskScore: 68, incidents: 6, milesDriven: 95, riskLevel: 'Medium', city: 'Philadelphia' },
      { route: 'NJ Turnpike South', riskScore: 55, incidents: 4, milesDriven: 320, riskLevel: 'Medium', city: 'Trenton' },
      { route: 'Local Delivery - Center City', riskScore: 52, incidents: 5, milesDriven: 140, riskLevel: 'Medium', city: 'Philadelphia' },
      { route: 'I-295 Loop', riskScore: 45, incidents: 2, milesDriven: 210, riskLevel: 'Low', city: 'Camden' },
      { route: 'Route 130 Industrial', riskScore: 38, incidents: 1, milesDriven: 165, riskLevel: 'Low', city: 'Burlington' },
      { route: 'PA-63 Suburban', riskScore: 32, incidents: 1, milesDriven: 88, riskLevel: 'Low', city: 'Lansdale' },
      { route: 'Local - Residential Areas', riskScore: 28, incidents: 0, milesDriven: 125, riskLevel: 'Low', city: 'Various' },
      { route: 'Highway 202 North', riskScore: 24, incidents: 0, milesDriven: 200, riskLevel: 'Low', city: 'King of Prussia' }
    ],
    riskByRegion: [
      { region: 'Philadelphia Downtown', riskScore: 68 },
      { region: 'Newark Area', riskScore: 62 },
      { region: 'Trenton/Camden', riskScore: 48 },
      { region: 'Suburban Routes', riskScore: 35 },
      { region: 'Rural Areas', riskScore: 22 }
    ]
  };
};

// ========================================
// SERVICE 3: PREDICTIVE COLLISION LIKELIHOOD
// ========================================

export const generatePredictiveCollisionData = () => {
  return {
    summary: {
      highCollisionRiskDrivers: 1,
      predictionsThisMonth: 8,
      incidentsPrevented: 2,
      modelAccuracy: 87
    },
    collisionRiskQueue: [
      { 
        driver: 'John Smith', 
        collisionProbability: 78, 
        riskFactors: 'Hard braking, Speeding, High-risk routes',
        recommendedAction: 'Immediate coaching + Route change',
        priority: 'Critical',
        daysUntilLikelyIncident: 7
      },
      { 
        driver: 'Sarah Johnson', 
        collisionProbability: 42, 
        riskFactors: 'Hard braking, Rush hour driving',
        recommendedAction: 'Scheduled coaching session',
        priority: 'Medium',
        daysUntilLikelyIncident: 18
      },
      { 
        driver: 'David Wilson', 
        collisionProbability: 38, 
        riskFactors: 'Distraction indicators',
        recommendedAction: 'Monitor + Training module',
        priority: 'Medium',
        daysUntilLikelyIncident: 22
      },
      { 
        driver: 'Mike Davis', 
        collisionProbability: 22, 
        riskFactors: 'Occasional harsh acceleration',
        recommendedAction: 'Continue monitoring',
        priority: 'Low',
        daysUntilLikelyIncident: 45
      },
      { 
        driver: 'Emily Chen', 
        collisionProbability: 12, 
        riskFactors: 'None significant',
        recommendedAction: 'No action needed',
        priority: 'Low',
        daysUntilLikelyIncident: 90
      }
    ],
    predictionTrend: [
      { date: 'Oct 1', confidence: 82, predictions: 6 },
      { date: 'Oct 8', confidence: 85, predictions: 7 },
      { date: 'Oct 15', confidence: 88, predictions: 8 },
      { date: 'Oct 22', confidence: 87, predictions: 8 }
    ],
    interventionEffectiveness: [
      { category: 'Before Intervention', incidents: 8 },
      { category: 'After Intervention', incidents: 3 }
    ]
  };
};

// ========================================
// SERVICE 4: DRIVER COACHING RECOMMENDATIONS
// ========================================

export const generateDriverCoachingData = () => {
  return {
    summary: {
      driversNeedingCoaching: 3,
      coachingSessions: 12,
      avgImprovement: 15,
      completionRate: 92
    },
    coachingQueue: [
      {
        driver: 'John Smith',
        focusArea: 'Hard Braking & Speeding',
        priority: 'High',
        recommendedScenarios: 'Following distance, Speed management',
        status: 'Scheduled',
        scheduledDate: '2024-10-25',
        currentScore: 85,
        targetScore: 70
      },
      {
        driver: 'Sarah Johnson',
        focusArea: 'Hard Braking',
        priority: 'Medium',
        recommendedScenarios: 'Anticipatory driving, Smooth stops',
        status: 'In Progress',
        scheduledDate: '2024-10-23',
        currentScore: 72,
        targetScore: 65
      },
      {
        driver: 'David Wilson',
        focusArea: 'Distraction Management',
        priority: 'Medium',
        recommendedScenarios: 'Focus techniques, Device management',
        status: 'Scheduled',
        scheduledDate: '2024-10-26',
        currentScore: 67,
        targetScore: 60
      },
      {
        driver: 'Mike Davis',
        focusArea: 'Harsh Acceleration',
        priority: 'Low',
        recommendedScenarios: 'Smooth acceleration techniques',
        status: 'Completed',
        scheduledDate: '2024-10-20',
        currentScore: 64,
        targetScore: 60
      },
      {
        driver: 'Emily Chen',
        focusArea: 'Maintenance',
        priority: 'Low',
        recommendedScenarios: 'Continue best practices',
        status: 'N/A',
        scheduledDate: null,
        currentScore: 52,
        targetScore: 50
      }
    ],
    coachingEffectiveness: [
      { date: 'Sep 22', avgRiskScore: 75 },
      { date: 'Sep 29', avgRiskScore: 73 },
      { date: 'Oct 6', avgRiskScore: 70 },
      { date: 'Oct 13', avgRiskScore: 68 },
      { date: 'Oct 20', avgRiskScore: 64 }
    ],
    focusAreaDistribution: [
      { category: 'Hard Braking', percentage: 35 },
      { category: 'Speeding', percentage: 25 },
      { category: 'Harsh Acceleration', percentage: 20 },
      { category: 'Distraction', percentage: 15 },
      { category: 'Other', percentage: 5 }
    ]
  };
};

// ========================================
// SERVICE 5: FNOL & COLLISION DETECTION
// ========================================

export const generateFNOLData = () => {
  return {
    summary: {
      fnolEventsThisMonth: 1,
      avgDetectionTime: 2, // minutes
      falsePositiveRate: 4,
      avgSeverity: 'High'
    },
    recentFNOLEvents: [
      {
        eventId: 'FNOL-2024-1021',
        dateTime: '2024-10-21 14:32',
        vehicle: 'V-101 (Ford Transit)',
        driver: 'John Smith',
        severity: 'High',
        location: 'I-95 N, Mile 142',
        status: 'Under Review',
        responseTime: '2 min',
        description: 'Rear-end collision, moderate damage'
      },
      {
        eventId: 'FNOL-2024-0915',
        dateTime: '2024-09-15 09:18',
        vehicle: 'V-102 (Chevy Silverado)',
        driver: 'Sarah Johnson',
        severity: 'Low',
        location: 'Route 1, Newark',
        status: 'Closed',
        responseTime: '1 min',
        description: 'Minor parking lot incident'
      },
      {
        eventId: 'FNOL-2024-0908',
        dateTime: '2024-09-08 16:45',
        vehicle: 'V-103 (Ram ProMaster)',
        driver: 'Mike Davis',
        severity: 'Medium',
        location: 'NJ Turnpike, Exit 7',
        status: 'Closed',
        responseTime: '3 min',
        description: 'Side-swipe, no injuries'
      }
    ],
    fnolOverTime: [
      { date: 'Jul', critical: 0, high: 1, medium: 1, low: 1 },
      { date: 'Aug', critical: 0, high: 0, medium: 1, low: 2 },
      { date: 'Sep', critical: 0, high: 0, medium: 1, low: 1 },
      { date: 'Oct', critical: 0, high: 1, medium: 0, low: 0 }
    ],
    severityDistribution: [
      { category: 'Critical', count: 0, percentage: 0 },
      { category: 'High', count: 2, percentage: 40 },
      { category: 'Medium', count: 2, percentage: 40 },
      { category: 'Low', count: 1, percentage: 20 }
    ]
  };
};

// ========================================
// SERVICE 6: COLLISION RECONSTRUCTION
// ========================================

export const generateCollisionReconstructionData = () => {
  return {
    summary: {
      reconstructionsCompleted: 1,
      avgCostSaved: 12500,
      avgTurnaroundTime: 24, // hours
      liabilityDeterminations: 100 // percentage
    },
    recentReconstructions: [
      {
        incidentId: 'REC-2024-1021',
        date: '2024-10-21',
        vehicle: 'V-101 (Ford Transit)',
        driver: 'John Smith',
        costSaved: 12500,
        status: 'Completed',
        liabilityOutcome: 'Not At Fault - Other party 100%',
        turnaroundTime: '18 hrs'
      },
      {
        incidentId: 'REC-2024-0908',
        date: '2024-09-08',
        vehicle: 'V-103 (Ram ProMaster)',
        driver: 'Mike Davis',
        costSaved: 8200,
        status: 'Completed',
        liabilityOutcome: 'Shared - 30% at fault',
        turnaroundTime: '24 hrs'
      }
    ],
    sampleSpeedData: [
      { time: '0s', speed: 45, otherParty: 52 },
      { time: '1s', speed: 44, otherParty: 52 },
      { time: '2s', speed: 42, otherParty: 50 },
      { time: '3s', speed: 38, otherParty: 48 },
      { time: '4s', speed: 30, otherParty: 45 },
      { time: '5s', speed: 18, otherParty: 38 },
      { time: '6s', speed: 0, otherParty: 22 },
      { time: '7s', speed: 0, otherParty: 0 }
    ]
  };
};

// ========================================
// SERVICE 7: CLAIMS FRAUD PATTERN DETECTION
// ========================================

export const generateFraudDetectionData = () => {
  return {
    summary: {
      fraudAlerts: 0,
      claimsReviewed: 3,
      potentialFraudBlocked: 0,
      detectionAccuracy: 94
    },
    fraudAlertQueue: [
      // Currently no active fraud alerts for this fleet
    ],
    historicalFraudPatterns: [
      { pattern: 'Staged Collision', count: 0 },
      { pattern: 'Exaggerated Injury', count: 0 },
      { pattern: 'Phantom Vehicle', count: 0 },
      { pattern: 'False Damage Claims', count: 0 }
    ],
    fraudTrend: [
      { date: 'Jul', alerts: 0 },
      { date: 'Aug', alerts: 0 },
      { date: 'Sep', alerts: 0 },
      { date: 'Oct', alerts: 0 }
    ],
    reviewedClaims: [
      {
        claimId: 'CLM-2024-1021',
        date: '2024-10-21',
        fraudScore: 12,
        status: 'Clear - No fraud indicators',
        indicators: 'None'
      },
      {
        claimId: 'CLM-2024-0915',
        date: '2024-09-15',
        fraudScore: 8,
        status: 'Clear - No fraud indicators',
        indicators: 'None'
      },
      {
        claimId: 'CLM-2024-0908',
        date: '2024-09-08',
        fraudScore: 15,
        status: 'Clear - No fraud indicators',
        indicators: 'None'
      }
    ]
  };
};

// ========================================
// SERVICE 8: SAFETY PROGRAM PERFORMANCE ANALYTICS
// ========================================

export const generateSafetyAnalyticsData = () => {
  return {
    summary: {
      programDuration: 90, // days
      costReduction: 2840,
      riskScoreImprovement: -12, // negative is improvement
      roi: 340 // percentage
    },
    beforeAfterMetrics: {
      before: {
        avgIncidentsPerMonth: 2.5,
        avgRiskScore: 77,
        avgFuelEfficiency: 18.2,
        avgIdleTime: 28.5
      },
      after: {
        avgIncidentsPerMonth: 0.8,
        avgRiskScore: 68,
        avgFuelEfficiency: 20.1,
        avgIdleTime: 22.3
      }
    },
    safetyTrend: [
      { date: 'Jul 22', incidents: 3, riskScore: 77, fuelEff: 18.2 },
      { date: 'Aug 22', incidents: 2, riskScore: 74, fuelEff: 19.0 },
      { date: 'Sep 22', incidents: 1, riskScore: 70, fuelEff: 19.8 },
      { date: 'Oct 22', incidents: 1, riskScore: 68, fuelEff: 20.1 }
    ],
    roiBreakdown: {
      programCost: 1200,
      savings: {
        incidentReduction: 1800,
        fuelSavings: 640,
        insurancePremiumReduction: 400
      },
      totalSavings: 2840,
      netBenefit: 1640
    }
  };
};

// ========================================
// SERVICE 9: BADAS TRAINING SCORING
// ========================================

export const generateTrainingScoringData = () => {
  return {
    summary: {
      videosAnalyzed: 12,
      avgRiskScore: 68,
      preventableIncidents: 8,
      avgReactionTime: '1.0s',
      driversAnalyzed: 5
    },
    driverSummary: [
      { driver: 'John Smith', videosAnalyzed: 2, avgRiskScore: 78, preventable: 1, nonPreventable: 1, avgReactionTime: '1.0s', avgBADASScore: 62 },
      { driver: 'Sarah Johnson', videosAnalyzed: 2, avgRiskScore: 42, preventable: 0, nonPreventable: 2, avgReactionTime: '1.1s', avgBADASScore: 82 },
      { driver: 'Mike Davis', videosAnalyzed: 1, avgRiskScore: 62, preventable: 1, nonPreventable: 0, avgReactionTime: '1.0s', avgBADASScore: 62 },
      { driver: 'David Wilson', videosAnalyzed: 1, avgRiskScore: 71, preventable: 1, nonPreventable: 0, avgReactionTime: '0.9s', avgBADASScore: 55 },
      { driver: 'Emily Chen', videosAnalyzed: 0, avgRiskScore: 0, preventable: 0, nonPreventable: 0, avgReactionTime: '-', avgBADASScore: 0 }
    ],
    realWorldVideoAnalysis: [
      { id: 'V001', driver: 'John Smith', date: '2024-10-21', eventType: 'Rear-end collision', riskScore: 82, preventable: 'No', reactionTime: '1.2s', badasScore: 65, findings: 'Driver braked appropriately, other party at fault', videoFile: 'v001_segment.mp4' },
      { id: 'V002', driver: 'John Smith', date: '2024-10-22', eventType: 'Hard braking', riskScore: 75, preventable: 'Yes', reactionTime: '0.8s', badasScore: 58, findings: 'Late recognition of hazard, excessive speed', videoFile: 'v002_segment.mp4' },
      { id: 'V003', driver: 'Sarah Johnson', date: '2024-10-19', eventType: 'Lane change', riskScore: 45, preventable: 'No', reactionTime: '1.5s', badasScore: 78, findings: 'Proper mirror check, safe execution', videoFile: 'v003_segment.mp4' },
      { id: 'V004', driver: 'Mike Davis', date: '2024-10-18', eventType: 'Sharp turn', riskScore: 62, preventable: 'Yes', reactionTime: '1.0s', badasScore: 62, findings: 'Excessive speed into turn, could have slowed earlier', videoFile: 'v004_segment.mp4' },
      { id: 'V005', driver: 'David Wilson', date: '2024-10-17', eventType: 'Following too close', riskScore: 71, preventable: 'Yes', reactionTime: '0.9s', badasScore: 55, findings: 'Insufficient following distance at highway speed', videoFile: 'v005_segment.mp4' },
      { id: 'V006', driver: 'Sarah Johnson', date: '2024-10-16', eventType: 'Emergency braking', riskScore: 38, preventable: 'No', reactionTime: '0.6s', badasScore: 85, findings: 'Excellent reaction time, proper defensive driving', videoFile: 'v006_segment.mp4' }
    ],
    trainingResults: [
      {
        driver: 'John Smith',
        sessionDate: '2024-10-15',
        badasScore: 68,
        improvement: '+8',
        scenariosCompleted: 12,
        weakAreas: 'Following distance, Speed judgment',
        status: 'Completed'
      },
      {
        driver: 'Sarah Johnson',
        sessionDate: '2024-10-18',
        badasScore: 82,
        improvement: '+10',
        scenariosCompleted: 15,
        weakAreas: 'Emergency braking response',
        status: 'Completed'
      },
      {
        driver: 'Mike Davis',
        sessionDate: '2024-10-20',
        badasScore: 85,
        improvement: '+15',
        scenariosCompleted: 14,
        weakAreas: 'None significant',
        status: 'Completed'
      },
      {
        driver: 'David Wilson',
        sessionDate: '2024-10-22',
        badasScore: 76,
        improvement: '+12',
        scenariosCompleted: 13,
        weakAreas: 'Distraction management',
        status: 'Completed'
      },
      {
        driver: 'Emily Chen',
        sessionDate: null,
        badasScore: null,
        improvement: null,
        scenariosCompleted: 0,
        weakAreas: null,
        status: 'Scheduled for Oct 28'
      }
    ],
    scoreTrend: [
      { date: 'Oct 15', avgScore: 68 },
      { date: 'Oct 18', avgScore: 75 },
      { date: 'Oct 20', avgScore: 78 },
      { date: 'Oct 22', avgScore: 78 }
    ],
    effectivenessByScenario: [
      { scenario: 'Emergency Braking', avgScore: 82 },
      { scenario: 'Lane Changes', avgScore: 80 },
      { scenario: 'Following Distance', avgScore: 75 },
      { scenario: 'Speed Judgment', avgScore: 72 },
      { scenario: 'Distraction Response', avgScore: 78 }
    ]
  };
};

// Export all data generators
export default {
  generateRiskScoringData,
  generateRouteRiskData,
  generatePredictiveCollisionData,
  generateDriverCoachingData,
  generateFNOLData,
  generateCollisionReconstructionData,
  generateFraudDetectionData,
  generateSafetyAnalyticsData,
  generateTrainingScoringData
};

