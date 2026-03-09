# 📱 Pages Guide - Visual Overview

## 🎯 Navigation Structure

```
┌─────────────────────────────────────────────────────────────┐
│  🧠 Shelf IQ                                                 │
├─────────────────────────────────────────────────────────────┤
│  📊 Overview                          ← You are here        │
│  🧠 Shelf Intelligence                                       │
│  📦 Inventory & Replenishment                               │
│  📈 Demand & Forecasting                                    │
│  🛒 Cross-Sell Insights                                     │
│  ✨ AI Retail Copilot                                       │
│  🧪 What-If Simulator                                       │
│  🕶️ AR Shelf Simulator                                      │
│  🏬 Store Performance                                       │
│  ⚙️ Settings                                                │
└─────────────────────────────────────────────────────────────┘
```

## 📊 Page 1: Overview

**Purpose**: Executive dashboard with high-level KPIs

**Layout**:
```
┌─────────────────────────────────────────────────────────────┐
│  Overview                    [All Stores ▼] [Last 30 Days ▼]│
├─────────────────────────────────────────────────────────────┤
│  ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐    │
│  │ ₹12K │ │ 78%  │ │ 5.2% │ │ 18%  │ │  12  │ │ 8.4  │    │
│  │Revenue│ │Sales │ │Stock │ │Over  │ │Auto  │ │ ROI  │    │
│  └──────┘ └──────┘ └──────┘ └──────┘ └──────┘ └──────┘    │
├─────────────────────────────────────────────────────────────┤
│  ┌────────────────────────┐  ┌──────────────────────────┐  │
│  │  Revenue Trend         │  │  AI Recommendations      │  │
│  │  [Line Chart]          │  │  • Move Product A        │  │
│  │                        │  │  • SKU-204 Stock Out     │  │
│  │                        │  │  • Reduce Inventory B    │  │
│  └────────────────────────┘  └──────────────────────────┘  │
│  ┌────────────────────────┐                                │
│  │  Store Comparison      │                                │
│  │  [Bar Chart]           │                                │
│  └────────────────────────┘                                │
└─────────────────────────────────────────────────────────────┘
```

## 🧠 Page 2: Shelf Intelligence

**Purpose**: Core USP - Shelf optimization and AI suggestions

**Layout**:
```
┌─────────────────────────────────────────────────────────────┐
│  Shelf Intelligence                                          │
├─────────────────────────────────────────────────────────────┤
│  [🔍 Search] [Store ▼] [Category ▼] [More Filters]         │
├─────────────────────────────────────────────────────────────┤
│  Shelf Performance Table                                     │
│  ┌────┬──────┬─────────┬──────┬────┬──────┬─────┬──────┐  │
│  │ #1 │SKU-1 │Lays     │High  │32% │ 8.5  │ 9.2 │Eye   │  │
│  │ #2 │SKU-2 │Coca Cola│High  │28% │ 7.8  │ 8.7 │Eye   │  │
│  └────┴──────┴─────────┴──────┴────┴──────┴─────┴──────┘  │
├─────────────────────────────────────────────────────────────┤
│  Shelf Heatmap                AI Suggestions                │
│  ┌──────────────────┐        ┌──────────────────────┐      │
│  │Eye  [Hi][Hi][Med]│        │Move Chips SKU-23     │      │
│  │Mid  [Hi][Med][Lo]│        │92% Confidence +18%   │      │
│  │Bot  [Med][Lo][Lo]│        └──────────────────────┘      │
│  └──────────────────┘                                       │
└─────────────────────────────────────────────────────────────┘
```

## 📦 Page 3: Inventory & Replenishment

**Purpose**: Stock management and automation

**Layout**:
```
┌─────────────────────────────────────────────────────────────┐
│  Inventory & Replenishment        [Export] [Manual Reorder] │
├─────────────────────────────────────────────────────────────┤
│  Stock Alerts                                                │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐      │
│  │🚨Critical│ │⚠️ Low    │ │📦Overstock│ │🚨Critical│      │
│  │SKU-204   │ │SKU-156   │ │SKU-089    │ │SKU-312   │      │
│  │12 units  │ │45 units  │ │450 units  │ │8 units   │      │
│  └──────────┘ └──────────┘ └──────────┘ └──────────┘      │
├─────────────────────────────────────────────────────────────┤
│  ┌────────────────────────┐  ┌──────────────────────────┐  │
│  │Depletion Velocity      │  │SKU Risk Probability      │  │
│  │[Area Chart]            │  │[Horizontal Bar Chart]    │  │
│  └────────────────────────┘  └──────────────────────────┘  │
├─────────────────────────────────────────────────────────────┤
│  Auto-Reorder Timeline                                      │
│  • Coca Cola - 200 units - Arriving Today                   │
│  • Lays Chips - 150 units - Arriving Tomorrow               │
└─────────────────────────────────────────────────────────────┘
```

## 📈 Page 4: Demand & Forecasting

**Purpose**: AI-powered predictions and trends

**Layout**:
```
┌─────────────────────────────────────────────────────────────┐
│  Demand & Forecasting          [Category ▼] [Next 7 Days ▼]│
├─────────────────────────────────────────────────────────────┤
│  Demand Forecast (Prophet & LSTM)                           │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  [Line Chart: Actual vs Predicted]                   │  │
│  │  Accuracy: 94.2% | Confidence: ±5% | Trend: ↑12%    │  │
│  └──────────────────────────────────────────────────────┘  │
├─────────────────────────────────────────────────────────────┤
│  Seasonal Impact Calendar                                   │
│  [Jan: New Year +15%] [Feb: Valentine +22%] [Oct: Diwali]  │
├─────────────────────────────────────────────────────────────┤
│  AI Insights                                                │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐      │
│  │📅 Diwali │ │☀️ Summer │ │🌧️ Monsoon│ │✨Weekend│      │
│  │Snacks    │ │Cold Drink│ │Footfall  │ │Peak Hour│      │
│  │+34%      │ │+22%      │ │-8%       │ │+40%     │      │
│  └──────────┘ └──────────┘ └──────────┘ └──────────┘      │
└─────────────────────────────────────────────────────────────┘
```

## 🛒 Page 5: Cross-Sell & Product Insights

**Purpose**: Product associations and bundle optimization

**Layout**:
```
┌─────────────────────────────────────────────────────────────┐
│  Cross-Sell Insights            [Export] [Generate Bundles] │
├─────────────────────────────────────────────────────────────┤
│  Association Rules (Apriori & FP-Growth)                    │
│  ┌──────────┬──────────┬──────┬──────────┬─────────┐       │
│  │If Buys   │Recommend │Lift  │Confidence│Support  │       │
│  │Lays Chips│Coca Cola │ 3.2  │   85%    │  42%    │       │
│  │Bread     │Butter    │ 4.1  │   92%    │  58%    │       │
│  └──────────┴──────────┴──────┴──────────┴─────────┘       │
├─────────────────────────────────────────────────────────────┤
│  Combo Optimization Suggestions                             │
│  ┌──────────────────┐ ┌──────────────────┐                 │
│  │Place Pasta near  │ │Place Chips near  │                 │
│  │Sauce             │ │Soda              │                 │
│  │+18% Bundle uplift│ │+12% Impulse sales│                 │
│  │88% Confidence    │ │85% Confidence    │                 │
│  └──────────────────┘ └──────────────────┘                 │
└─────────────────────────────────────────────────────────────┘
```

## ✨ Page 6: AI Retail Copilot

**Purpose**: ChatGPT-like interface for business queries

**Layout**:
```
┌─────────────────────────────────────────────────────────────┐
│  ✨ AI Retail Copilot                                       │
├─────────────────────────────────────────────────────────────┤
│  ┌────────────────────────────┐  ┌──────────────────────┐  │
│  │ Chat Messages              │  │ What I Can Do        │  │
│  │                            │  │ • Analyze sales      │  │
│  │ 🤖 AI: Hello! How can I   │  │ • Monitor inventory  │  │
│  │    help you today?         │  │ • Optimize shelves   │  │
│  │                            │  │ • Forecast demand    │  │
│  │ 👤 You: Why are sales down?│  │                      │  │
│  │                            │  │ Quick Stats          │  │
│  │ 🤖 AI: Based on analysis:  │  │ 94.2% AI Accuracy    │  │
│  │    • Weather impact -12%   │  │ 1,247 Insights       │  │
│  │    • Competitor promo      │  │ ₹2.4M Revenue Impact │  │
│  │    [Chart auto-generated]  │  └──────────────────────┘  │
│  │    💡 Recommendation: ...  │                            │
│  │    87% Confidence          │                            │
│  └────────────────────────────┘                            │
│  [Suggested Queries: Why sales down? | Lowest ROI shelf?]  │
│  [Type your question...                          ] [Send]   │
└─────────────────────────────────────────────────────────────┘
```

## 🧪 Page 7: What-If Simulator

**Purpose**: Test scenarios before implementation

**Layout**:
```
┌─────────────────────────────────────────────────────────────┐
│  What-If Simulator                                           │
├─────────────────────────────────────────────────────────────┤
│  ┌──────────────────┐  ┌──────────────────────────────────┐│
│  │ Controls         │  │ Results                          ││
│  │                  │  │                                  ││
│  │ Product:         │  │ ┌──────┐ ┌──────┐ ┌──────┐     ││
│  │ [SKU-101 ▼]     │  │ │Revenue│ │Visible│ │Demand│     ││
│  │                  │  │ │ +18%  │ │ +35%  │ │ +22% │     ││
│  │ Action:          │  │ └──────┘ └──────┘ └──────┘     ││
│  │ [💰Price]       │  │                                  ││
│  │ [👁️Position]    │  │ Current vs Simulated             ││
│  │ [📈Promotion]   │  │ [Bar Chart Comparison]           ││
│  │ [⚠️Remove]      │  │                                  ││
│  │                  │  │ 💡 AI Recommendation:            ││
│  │ Price Change:    │  │ This change is highly            ││
│  │ [-50%====+50%]  │  │ recommended. Expected positive   ││
│  │      +10%        │  │ impact on revenue and demand.    ││
│  │                  │  │                                  ││
│  │ [▶️ Run] [🔄]   │  │                                  ││
│  └──────────────────┘  └──────────────────────────────────┘│
└─────────────────────────────────────────────────────────────┘
```

## 🕶️ Page 8: AR Shelf Simulator

**Purpose**: Visual drag & drop shelf layout

**Layout**:
```
┌─────────────────────────────────────────────────────────────┐
│  AR Shelf Simulator                          [Deploy Layout]│
├─────────────────────────────────────────────────────────────┤
│ ┌────────┐ ┌──────────────────────────┐ ┌──────────────┐  │
│ │SKU List│ │  3D Shelf View           │ │Layout Metrics│  │
│ │        │ │  [3D|Top|Side]           │ │              │  │
│ │SKU-101 │ │                          │ │👁️ Visibility │  │
│ │Lays    │ │  Eye  [🧊][🧊][  ][  ]  │ │   7.8        │  │
│ │32%     │ │                          │ │              │  │
│ │        │ │  Mid  [🧊][  ][  ][  ]  │ │💰 Profit     │  │
│ │SKU-204 │ │                          │ │   +12%       │  │
│ │Coca    │ │  Bot  [🧊][🧊][  ][  ]  │ │              │  │
│ │28%     │ │                          │ │👥 Traffic    │  │
│ │        │ │  Drag products here →    │ │   High       │  │
│ │[+ Add] │ │                          │ │              │  │
│ └────────┘ └──────────────────────────┘ │ Score: 75    │  │
│                                          │ [Circular]   │  │
│                                          └──────────────┘  │
└─────────────────────────────────────────────────────────────┘
```

## 🏬 Page 9: Store Performance

**Purpose**: Multi-store comparison and leaderboard

**Layout**:
```
┌─────────────────────────────────────────────────────────────┐
│  Store Performance                       [Last 30 Days ▼]   │
├─────────────────────────────────────────────────────────────┤
│  🏆 Store Leaderboard                                       │
│  ┌──────────────────────────────────────────────────────┐  │
│  │ #1 🏆 Store A - Downtown        ↑ [Excellent]        │  │
│  │    Revenue: ₹15,200 | Stock-out: 3.2% | ROI: 9.2    │  │
│  ├──────────────────────────────────────────────────────┤  │
│  │ #2    Store B - Mall            ↑ [Good]             │  │
│  │    Revenue: ₹13,800 | Stock-out: 4.5% | ROI: 8.5    │  │
│  ├──────────────────────────────────────────────────────┤  │
│  │ #3    Store C - Suburb          ↓ [Warning]          │  │
│  │    Revenue: ₹11,200 | Stock-out: 6.8% | ROI: 7.1    │  │
│  └──────────────────────────────────────────────────────┘  │
├─────────────────────────────────────────────────────────────┤
│  ┌────────────────────────┐  ┌──────────────────────────┐  │
│  │Revenue & ROI Comparison│  │Performance Radar         │  │
│  │[Bar Chart]             │  │[Radar Chart]             │  │
│  └────────────────────────┘  └──────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
```

## ⚙️ Page 10: Settings

**Purpose**: System configuration and user management

**Layout**:
```
┌─────────────────────────────────────────────────────────────┐
│  Settings & Integrations                                     │
├─────────────────────────────────────────────────────────────┤
│  Integration Status                    [All Systems OK]      │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐      │
│  │💾 POS    │ │💾 ERP    │ │📷 Camera │ │📡 Edge   │      │
│  │Connected │ │Connected │ │Active    │ │Connected │      │
│  │Health:98%│ │Health:95%│ │Health:92%│ │Health:88%│      │
│  └──────────┘ └──────────┘ └──────────┘ └──────────┘      │
├─────────────────────────────────────────────────────────────┤
│  🔔 Notification Preferences                                │
│  Stock-Out Alerts              [ON]                         │
│  AI Recommendations            [ON]                         │
│  Performance Reports           [ON]                         │
├─────────────────────────────────────────────────────────────┤
│  👥 User Roles & Access Control              [Add User]     │
│  ┌────────────┬──────────┬─────────────┬──────────────┐   │
│  │ Name       │ Role     │ Email       │ Access       │   │
│  │ John Doe   │ CEO      │ john@...    │ Full Access  │   │
│  │ Jane Smith │ Manager  │ jane@...    │ Store Level  │   │
│  └────────────┴──────────┴─────────────┴──────────────┘   │
└─────────────────────────────────────────────────────────────┘
```

---

## 🎨 Color Legend

- 🔵 Blue (#3b82f6) - Primary actions, links
- 🟣 Purple (#8b5cf6) - AI features, secondary
- 🟢 Green (#10b981) - Success, positive metrics
- 🟠 Orange (#f59e0b) - Warnings, moderate alerts
- 🔴 Red (#ef4444) - Critical alerts, errors
- 🔷 Cyan (#06b6d4) - Info, neutral

## 📊 Chart Types Used

- **Line Charts**: Trends over time (revenue, demand)
- **Bar Charts**: Comparisons (stores, products)
- **Area Charts**: Stacked data (depletion velocity)
- **Radar Charts**: Multi-metric analysis (store performance)
- **Horizontal Bars**: Rankings (risk probability)

---

**All pages are fully functional and ready to use! 🎉**
