# Nexar AI & Data-Powered Services for Fleet Safety & Insurance

A comprehensive web portal showcasing Nexar's suite of AI-powered services for fleet management, driver safety, and insurance underwriting.

## 🚀 Live Demo

Access the portal at: `http://localhost:3000`

## 📊 Services Included

### Risk Management (3 Services)

1. **Risk Scoring & Driver Behavior Intelligence**
   - Analyzes telematics and video data to identify risky drivers
   - Driver risk scores, event-level detail with filters
   - Interactive US heatmap with 156+ location points
   - Multi-dimensional risk factor breakdowns

2. **Route & Road Segment Risk Intelligence**
   - Query any location (state, road, corridor, ZIP code) for instant risk scores
   - Analyze risk across 8 dimensions (weather, time of day, road type, etc.)
   - Interactive heatmaps with 100+ data points
   - Driver-specific route intelligence
   - API-based insights using Nexar's aggregated dashcam network data

3. **FNOL Detection & Collision Risk**
   - Detects collision, near-miss, and risky driving events from telematics
   - Analyzes event risk across multiple dimensions
   - Assigns collision probability to each driver
   - Optional video validation

### Claims (1 Service)

4. **Collision Reconstruction**
   - Request-based workflow with video upload
   - Comprehensive crash timeline and liability analysis
   - Speed & trajectory modeling
   - Expandable rows with video player and charts
   - Track projected vs actual cost saved

### Program (2 Services)

5. **BADAS Video Intelligence Analysis**
   - Analyzes dashcam footage for risk scoring and preventability
   - Expandable video segments (8-second clips)
   - Multi-dimensional risk analysis
   - Driver reaction time assessment

6. **Driver Coaching Recommendation Engine**
   - Identifies risky behavior and problematic drivers
   - Highlights specific improvement areas
   - 12-month progress tracking with year-over-year comparison
   - Session management with detailed form
   - Event type distribution analysis

## 🛠️ Tech Stack

- **React** - UI framework
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Styling
- **Recharts** - Data visualizations
- **Leaflet** - Interactive maps
- **H3-js** - Geospatial indexing
- **Lucide React** - Icons

## 📦 Installation

```bash
# Clone the repository
git clone https://github.com/ricmatos/nocamservices.git
cd nocamservices

# Install dependencies
npm install

# Start development server
npm run dev
```

## 🎯 Key Features

### Interactive Visualizations
- **US Heatmaps** with 156+ location data points
- **Risk dimension filters** (8 types: weather, time, road type, etc.)
- **Line charts** showing trends and progress
- **Pie charts** for event distribution
- **Progress bars** and metrics

### Data Management
- **Filters** on all tables (Event Type, Driver, Time Range)
- **Download CSV** functionality across all services
- **Pagination** on large datasets
- **Search** and filter capabilities

### Purple Nexar Theme
- Consistent branding with `#5b4b9d` purple
- Professional shadows and transitions
- Responsive design
- Hover states and interactions

### Smart Features
- **(?) Help buttons** explaining data sources
- **Manage Drivers** functionality
- **Upload Data** panels
- **Expandable rows** with detailed insights
- **Video players** with segmented content

## 📁 Project Structure

```
nocamservices/
├── src/
│   ├── components/
│   │   ├── nexar/              # All Nexar service components
│   │   │   ├── RiskScoring.jsx
│   │   │   ├── RouteRisk.jsx
│   │   │   ├── CollisionDetectionRisk.jsx
│   │   │   ├── CollisionReconstruction.jsx
│   │   │   ├── TrainingScoring.jsx
│   │   │   ├── DriverCoaching.jsx
│   │   │   └── RiskHeatmap.jsx
│   │   └── ...
│   ├── data/
│   │   └── nexarServicesData.js  # Mock data for all services
│   ├── App.jsx
│   └── index.css
├── public/
│   ├── v001_segment.mp4          # Video segments for BADAS
│   ├── v002_segment.mp4
│   └── ...
├── icons/
│   └── services.png
├── package.json
├── vite.config.js
└── tailwind.config.js
```

## 🎨 Design System

### Colors
- **Primary Purple**: `#5b4b9d`
- **Hover Purple**: `#6d5ba7`
- **Backgrounds**: Purple gradients (`from-purple-50 to-purple-100`)
- **Borders**: `border-purple-200`, `border-purple-300`

### Typography
- **Headers**: `text-xl font-bold`
- **Descriptions**: `text-sm leading-tight`
- **Tables**: `text-xs uppercase` for headers

## 🔄 Development

```bash
# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 📱 Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)

## 🎯 Use Cases

- **Fleet Managers**: Track driver safety and coaching progress
- **Insurance Underwriters**: Assess risk using aggregated data
- **Claims Investigators**: Reconstruct collisions with video evidence
- **Safety Directors**: Identify improvement areas and measure ROI

## 📧 Contact

For questions or demo requests, visit: [Nexar.com](https://nexar.com)

---

**Built with Nexar's AI-powered dashcam network data**
