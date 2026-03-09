# 🚀 Quick Start Guide - Shelf IQ Dashboard

## Installation & Setup

1. **Navigate to project directory**
   ```bash
   cd shelf-iq-dashboard
   ```

2. **Install dependencies** (if not already done)
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   - Navigate to: `http://localhost:5173`

## 📱 Navigation Guide

### Sidebar Menu (10 Pages)

1. **Overview** - Executive dashboard with KPIs and trends
2. **Shelf Intelligence** - Core USP with shelf optimization
3. **Inventory & Replenishment** - Stock management and alerts
4. **Demand & Forecasting** - AI-powered predictions
5. **Cross-Sell Insights** - Product association analysis
6. **AI Retail Copilot** - ChatGPT-like assistant
7. **What-If Simulator** - Test scenarios before implementation
8. **AR Shelf Simulator** - Visual drag & drop layout
9. **Store Performance** - Multi-store comparison
10. **Settings** - Integrations and user management

## 🎯 Key Features to Demo

### For Investors
- **Overview Page**: Show KPIs and AI recommendations
- **What-If Simulator**: Demonstrate scenario testing
- **AI Copilot**: Interactive Q&A with charts
- **AR Simulator**: Visual shelf layout optimization

### For Store Managers
- **Inventory Page**: Stock alerts and auto-replenishment
- **Shelf Intelligence**: Placement suggestions
- **Demand Forecasting**: Predict stock needs

### For Category Managers
- **Cross-Sell Page**: Product associations
- **Demand Page**: Seasonal trends
- **Store Performance**: Compare locations

## 🎨 UI Highlights

- **Gradient Sidebar**: Dark blue gradient (#1e293b → #0f172a)
- **Color-Coded Cards**: Blue, Purple, Green, Orange, Red, Cyan
- **Interactive Charts**: Hover for details
- **Smooth Animations**: Hover effects on cards
- **Responsive Design**: Works on all screen sizes

## 💡 Interactive Elements

### AI Copilot
- Click suggested queries or type your own
- Get instant AI responses with charts
- See confidence scores and recommendations

### What-If Simulator
- Select product and action type
- Adjust parameters (price, position, etc.)
- Click "Run Simulation" to see impact

### AR Simulator
- Drag products from left panel
- Drop on shelf slots
- See real-time metrics update

## 🔧 Customization

### Change Colors
Edit color variables in respective CSS files:
- Primary: `#3b82f6`
- Purple: `#8b5cf6`
- Green: `#10b981`

### Add New Products
Update data arrays in page components:
- `Overview.jsx` - revenueData, storeData
- `Inventory.jsx` - alerts, depletionData
- `ShelfIntelligence.jsx` - shelfData

### Modify Charts
Charts use Recharts library:
- LineChart for trends
- BarChart for comparisons
- AreaChart for stacked data
- RadarChart for multi-metrics

## 📊 Sample Data

All pages use realistic sample data:
- Revenue: ₹9,800 - ₹15,200 per shelf
- ROI Scores: 6.2 - 9.2
- Stock-out rates: 3.2% - 8.2%
- Confidence scores: 72% - 95%

## 🚀 Production Build

```bash
# Build for production
npm run build

# Preview production build
npm run preview
```

Build output will be in `dist/` folder.

## 🐛 Troubleshooting

### Port already in use
```bash
# Kill process on port 5173
npx kill-port 5173

# Or use different port
npm run dev -- --port 3000
```

### Dependencies issues
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

## 📝 Notes

- All pages are fully functional with sample data
- Charts are interactive (hover for tooltips)
- Sidebar navigation works across all pages
- Responsive design adapts to screen size
- No backend required - pure frontend demo

## 🎓 Learning Resources

- React: https://react.dev
- Vite: https://vitejs.dev
- Recharts: https://recharts.org
- Lucide Icons: https://lucide.dev

---

**Ready to explore!** Start with the Overview page and navigate through the sidebar. 🎉
