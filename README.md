# Shelf IQ Dashboard

A modern, AI-powered retail intelligence dashboard built with React and Vite. Complete implementation with all 10 pages fully functional.

## ✨ Features

### 📊 Overview Dashboard
- KPI cards (Revenue, Sales Efficiency, Stock-Out Rate, etc.)
- Interactive revenue trend charts
- Store comparison analytics
- AI recommendations panel with confidence scores

### 🧠 Shelf Intelligence
- Performance tables with color-coded badges
- Shelf utilization heatmap
- AI placement suggestions with impact metrics
- Advanced filtering and sorting

### 📦 Inventory & Replenishment
- Stock alerts (Critical, Warning, Overstock)
- Stock depletion velocity charts
- Auto-reorder timeline
- SKU risk probability analysis
- Auto-replenishment settings panel

### 📈 Demand & Forecasting
- AI-powered demand forecast (Prophet & LSTM)
- Seasonal impact calendar
- External factors analysis (weather, festivals)
- AI-generated insights cards

### 🛒 Cross-Sell & Product Insights
- Association rules table (Apriori & FP-Growth)
- Combo optimization suggestions
- Top performing bundles
- Lift score and confidence metrics

### 💬 AI Retail Copilot
- ChatGPT-like interface
- Natural language queries
- Auto-generated charts and insights
- Confidence scores and recommendations
- Suggested queries for quick access

### 🧪 What-If Simulator
- Test price changes
- Simulate shelf position changes
- Add/remove promotions
- Real-time impact analysis
- Revenue, visibility, and demand forecasting

### 🕶️ AR Shelf Simulator
- Visual drag & drop interface
- 3D shelf view
- SKU management panel
- Real-time metrics (visibility, profit, traffic)
- Layout optimization score

### 🏬 Store Performance
- Multi-store leaderboard
- Performance comparison charts
- Radar chart analytics
- Underperforming store alerts

### ⚙️ Settings & Integrations
- POS, ERP, Camera integration status
- System health monitoring
- Notification preferences
- User roles & access control
- Security settings

## 🎨 Design Features

- **Modern UI** - Clean, professional design inspired by enterprise SaaS
- **Beautiful Colors** - Gradient backgrounds and color-coded elements
- **Smooth Animations** - Hover effects and transitions
- **Responsive** - Works on desktop, tablet, and mobile
- **Accessibility** - Proper contrast and readable fonts

## 🛠️ Tech Stack

- **React 18** - Modern React with hooks
- **Vite** - Fast build tool and dev server
- **Recharts** - Beautiful, responsive charts
- **Lucide React** - Modern icon library
- **CSS3** - Custom styling with gradients and animations

## 🚀 Getting Started

### Installation

```bash
cd shelf-iq-dashboard
npm install
```

### Development

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## 📁 Project Structure

```
shelf-iq-dashboard/
├── src/
│   ├── components/
│   │   ├── Sidebar.jsx          # Navigation sidebar
│   │   ├── KPICard.jsx          # Reusable KPI cards
│   │   └── AIRecommendation.jsx # AI recommendation cards
│   ├── pages/
│   │   ├── Overview.jsx         # Executive dashboard
│   │   ├── ShelfIntelligence.jsx # Shelf optimization
│   │   ├── Inventory.jsx        # Stock management
│   │   ├── Demand.jsx           # Forecasting
│   │   ├── CrossSell.jsx        # Product insights
│   │   ├── Copilot.jsx          # AI assistant
│   │   ├── WhatIf.jsx           # Scenario simulator
│   │   ├── ARSimulator.jsx      # 3D shelf layout
│   │   ├── StorePerformance.jsx # Multi-store analytics
│   │   └── Settings.jsx         # Configuration
│   ├── App.jsx                  # Main app component
│   ├── App.css                  # App styles
│   ├── main.jsx                 # Entry point
│   └── index.css                # Global styles
├── index.html
├── vite.config.js
└── package.json
```

## 🎨 Color Palette

- **Primary Blue**: #3b82f6
- **Purple**: #8b5cf6
- **Green**: #10b981
- **Orange**: #f59e0b
- **Red**: #ef4444
- **Cyan**: #06b6d4
- **Dark Sidebar**: #1e293b → #0f172a (gradient)
- **Light Background**: #f5f7fa

## 🔑 Key Components

### Navigation
- Fixed sidebar with gradient background
- 10 navigation items with icons
- Active state highlighting

### Charts
- Line charts for trends
- Bar charts for comparisons
- Area charts for depletion
- Radar charts for multi-metric analysis

### Interactive Elements
- Drag & drop for AR simulator
- Range sliders for what-if scenarios
- Toggle switches for settings
- Real-time chat interface

## 📱 Responsive Design

- Desktop: Full layout with sidebar
- Tablet: Adjusted grid layouts
- Mobile: Stacked layout, collapsible sidebar

## 🎯 Use Cases

- **CEO View**: High-level KPIs and store comparison
- **Store Manager**: Stock alerts and shelf suggestions
- **Category Manager**: Demand forecasting and cross-sell analysis


