import { useState } from 'react'
import { Send, Sparkles, TrendingUp, AlertCircle, Package, BarChart3, Database, MessageSquare } from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

const Copilot = () => {
  const [activeTab, setActiveTab] = useState('normal')
  const [messages, setMessages] = useState([
    {
      type: 'ai',
      content: 'Hello! I\'m your AI Retail Copilot. I can help you with sales analysis, inventory management, shelf optimization, and forecasting. What would you like to know?',
      timestamp: '10:30 AM'
    }
  ])
  const [ragMessages, setRagMessages] = useState([
    {
      type: 'ai',
      content: 'Hello! I\'m your RAG-powered Retail Assistant. I have access to your store documents, product catalogs, and historical data. Ask me anything based on your uploaded knowledge base.',
      timestamp: '10:30 AM'
    }
  ])
  const [input, setInput] = useState('')

  const suggestedQueries = [
    'Why are sales down this week?',
    'Which shelf has lowest ROI?',
    'Predict next week stock risk',
    'Best placement for high-margin products?',
    'Show me top performing products',
    'Analyze customer buying patterns'
  ]

  const ragSuggestedQueries = [
    'What does our pricing policy say?',
    'Find products with highest margin',
    'Show vendor contract details',
    'Which products are seasonal?',
    'Search return policy guidelines',
    'Find supplier lead times'
  ]

  const currentMessages = activeTab === 'normal' ? messages : ragMessages
  const setCurrentMessages = activeTab === 'normal' ? setMessages : setRagMessages

  const handleSend = () => {
    if (!input.trim()) return

    const userMessage = {
      type: 'user',
      content: input,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }

    let aiResponse = {
      type: 'ai',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }

    if (activeTab === 'rag') {
      aiResponse.content = 'Searching knowledge base for relevant documents...'
      aiResponse.insights = [
        { icon: Database, text: 'Found 3 matching documents in your product catalog', color: '#8b5cf6' },
        { icon: Package, text: 'Relevant section: "Seasonal Product Guidelines - Q4 2024"', color: '#3b82f6' },
        { icon: TrendingUp, text: 'Cross-referenced with 2 vendor contracts and pricing policy', color: '#10b981' }
      ]
      aiResponse.recommendation = 'Based on your uploaded documents: The pricing policy recommends a 15-20% margin for this category. Vendor contract with ABC Supplies allows for flexible ordering with 3-day lead time.'
      aiResponse.confidence = 91
      aiResponse.sources = ['Product Catalog v3.2', 'Vendor Contract - ABC Supplies', 'Pricing Policy 2024']
    } else if (input.toLowerCase().includes('sales down') || input.toLowerCase().includes('why')) {
      aiResponse.content = 'Based on my analysis, sales are down 8% this week due to:'
      aiResponse.insights = [
        { icon: AlertCircle, text: 'Weather impact: Heavy rainfall reduced footfall by 12%', color: '#ef4444' },
        { icon: TrendingUp, text: 'Competitor promotion: New store nearby running 20% off sale', color: '#f59e0b' },
        { icon: Package, text: 'Stock-outs: 3 high-demand items out of stock for 2 days', color: '#3b82f6' }
      ]
      aiResponse.recommendation = 'Recommendation: Increase online delivery promotions during bad weather and expedite restocking of popular items.'
      aiResponse.confidence = 87
    } else if (input.toLowerCase().includes('lowest roi') || input.toLowerCase().includes('shelf')) {
      aiResponse.content = 'Analyzing shelf performance across all stores...'
      aiResponse.insights = [
        { icon: BarChart3, text: 'Bottom Shelf in Aisle 3 has lowest ROI of 4.2', color: '#ef4444' },
        { icon: Package, text: 'Low-margin products placed in high-visibility zones', color: '#f59e0b' },
        { icon: TrendingUp, text: 'Opportunity: Moving high-margin snacks here could increase ROI by 45%', color: '#10b981' }
      ]
      aiResponse.chartData = [
        { shelf: 'Aisle 1', roi: 8.5 },
        { shelf: 'Aisle 2', roi: 7.2 },
        { shelf: 'Aisle 3', roi: 4.2 },
        { shelf: 'Aisle 4', roi: 9.1 },
        { shelf: 'Aisle 5', roi: 6.8 }
      ]
      aiResponse.recommendation = 'Recommendation: Relocate premium snacks to Aisle 3 bottom shelf and move low-margin items to less visible areas.'
      aiResponse.confidence = 92
    } else if (input.toLowerCase().includes('stock risk') || input.toLowerCase().includes('predict')) {
      aiResponse.content = 'Forecasting stock risk for next week...'
      aiResponse.insights = [
        { icon: AlertCircle, text: 'High Risk: SKU-204 (Coca Cola) - 95% probability of stock-out', color: '#ef4444' },
        { icon: AlertCircle, text: 'Medium Risk: SKU-156 (Maggi) - 65% probability of low stock', color: '#f59e0b' },
        { icon: Package, text: 'Low Risk: All other items adequately stocked', color: '#10b981' }
      ]
      aiResponse.recommendation = 'Recommendation: Trigger auto-replenishment for SKU-204 immediately. Schedule delivery for SKU-156 in 3 days.'
      aiResponse.confidence = 94
    } else {
      aiResponse.content = 'I can help you with that! Here\'s what I found:'
      aiResponse.insights = [
        { icon: Sparkles, text: 'Your store performance is above average this month', color: '#8b5cf6' },
        { icon: TrendingUp, text: 'Revenue increased by 12% compared to last month', color: '#10b981' }
      ]
      aiResponse.recommendation = 'Would you like me to provide more specific insights?'
      aiResponse.confidence = 85
    }

    setCurrentMessages([...currentMessages, userMessage, aiResponse])
    setInput('')
  }

  const handleQueryClick = (query) => {
    setInput(query)
  }

  const queries = activeTab === 'normal' ? suggestedQueries : ragSuggestedQueries

  return (
    <div style={{ maxWidth: '1600px', margin: '0 auto' }}>
      {/* Page Header */}
      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ fontSize: '24px', fontWeight: '700', color: '#1e293b', display: 'flex', alignItems: 'center', gap: '8px', margin: 0 }}>
          <Sparkles size={24} style={{ color: '#8b5cf6' }} />
          AI Retail Copilot
        </h1>
        <p style={{ color: '#64748b', margin: '4px 0 0 0', fontSize: '14px' }}>Your Intelligent Business Assistant</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 350px', gap: '24px', height: 'calc(100vh - 180px)' }}>
        {/* Chat Section */}
        <div style={{ background: 'white', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.08)', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>

          {/* Tabs */}
          <div style={{ display: 'flex', borderBottom: '1px solid #e2e8f0', background: '#f8fafc', padding: '0 16px' }}>
            <button
              onClick={() => setActiveTab('normal')}
              style={{
                display: 'flex', alignItems: 'center', gap: '8px',
                padding: '14px 20px',
                fontSize: '14px', fontWeight: '600',
                border: 'none', background: 'none', cursor: 'pointer',
                borderBottom: activeTab === 'normal' ? '2px solid #3b82f6' : '2px solid transparent',
                color: activeTab === 'normal' ? '#3b82f6' : '#64748b',
                transition: 'all 0.2s ease',
                marginBottom: '-1px'
              }}
            >
              <MessageSquare size={16} />
              Normal Chat
            </button>
            <button
              onClick={() => setActiveTab('rag')}
              style={{
                display: 'flex', alignItems: 'center', gap: '8px',
                padding: '14px 20px',
                fontSize: '14px', fontWeight: '600',
                border: 'none', background: 'none', cursor: 'pointer',
                borderBottom: activeTab === 'rag' ? '2px solid #8b5cf6' : '2px solid transparent',
                color: activeTab === 'rag' ? '#8b5cf6' : '#64748b',
                transition: 'all 0.2s ease',
                marginBottom: '-1px'
              }}
            >
              <Database size={16} />
              RAG Chat
              <span style={{
                fontSize: '11px', padding: '2px 8px',
                background: activeTab === 'rag' ? '#ede9fe' : '#f1f5f9',
                color: activeTab === 'rag' ? '#7c3aed' : '#94a3b8',
                borderRadius: '10px', fontWeight: '600'
              }}>
                Knowledge Base
              </span>
            </button>
          </div>

          {/* Tab description strip */}
          <div style={{
            padding: '8px 20px',
            background: activeTab === 'rag' ? '#faf5ff' : '#eff6ff',
            borderBottom: '1px solid #e2e8f0',
            fontSize: '12px',
            color: activeTab === 'rag' ? '#7c3aed' : '#2563eb',
            display: 'flex', alignItems: 'center', gap: '6px'
          }}>
            {activeTab === 'rag' ? (
              <><Database size={12} /> RAG bot answers from your uploaded documents — Product Catalogs, Vendor Contracts, Policies</>
            ) : (
              <><MessageSquare size={12} /> Standard AI assistant powered by live retail analytics and real-time data</>
            )}
          </div>

          {/* Messages */}
          <div style={{ flex: 1, overflowY: 'auto', padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {currentMessages.map((message, index) => (
              <div
                key={index}
                style={{
                  display: 'flex',
                  flexDirection: message.type === 'user' ? 'row-reverse' : 'row',
                  gap: '12px',
                  animation: 'fadeIn 0.3s ease'
                }}
              >
                {/* Avatar */}
                <div style={{
                  width: '36px', height: '36px', borderRadius: '50%', flexShrink: 0,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  background: message.type === 'ai'
                    ? (activeTab === 'rag' ? 'linear-gradient(135deg, #7c3aed, #a855f7)' : 'linear-gradient(135deg, #3b82f6, #8b5cf6)')
                    : '#e2e8f0',
                  color: message.type === 'ai' ? 'white' : '#475569',
                  fontSize: '13px', fontWeight: '600'
                }}>
                  {message.type === 'ai'
                    ? (activeTab === 'rag' ? <Database size={16} /> : <Sparkles size={16} />)
                    : 'U'}
                </div>

                {/* Bubble */}
                <div style={{ maxWidth: '75%', display: 'flex', flexDirection: 'column', alignItems: message.type === 'user' ? 'flex-end' : 'flex-start' }}>
                  <div style={{
                    padding: '12px 16px',
                    borderRadius: message.type === 'user' ? '18px 4px 18px 18px' : '4px 18px 18px 18px',
                    background: message.type === 'user'
                      ? 'linear-gradient(135deg, #3b82f6, #6366f1)'
                      : '#f1f5f9',
                    color: message.type === 'user' ? 'white' : '#1e293b',
                    fontSize: '14px', lineHeight: '1.6',
                    boxShadow: message.type === 'user' ? '0 2px 8px rgba(59,130,246,0.3)' : '0 1px 4px rgba(0,0,0,0.06)'
                  }}>
                    {message.content}
                  </div>

                  {/* Insights */}
                  {message.insights && (
                    <div style={{
                      background: '#f8fafc', borderRadius: '8px', padding: '16px',
                      margin: '8px 0', borderLeft: `3px solid ${activeTab === 'rag' ? '#8b5cf6' : '#3b82f6'}`,
                      width: '100%'
                    }}>
                      {message.insights.map((insight, i) => {
                        const Icon = insight.icon
                        return (
                          <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', marginBottom: i < message.insights.length - 1 ? '12px' : 0, fontSize: '13px', color: '#475569', lineHeight: '1.5' }}>
                            <Icon size={16} style={{ color: insight.color, flexShrink: 0, marginTop: '1px' }} />
                            <span>{insight.text}</span>
                          </div>
                        )
                      })}
                    </div>
                  )}

                  {/* Sources (RAG only) */}
                  {message.sources && (
                    <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', margin: '4px 0' }}>
                      {message.sources.map((src, i) => (
                        <span key={i} style={{
                          fontSize: '11px', padding: '3px 10px',
                          background: '#ede9fe', color: '#7c3aed',
                          borderRadius: '10px', fontWeight: '500'
                        }}>
                          📄 {src}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Chart */}
                  {message.chartData && (
                    <div style={{ background: 'white', border: '1px solid #e2e8f0', borderRadius: '8px', padding: '16px', margin: '8px 0', width: '100%' }}>
                      <ResponsiveContainer width="100%" height={180}>
                        <LineChart data={message.chartData}>
                          <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                          <XAxis dataKey="shelf" stroke="#94a3b8" fontSize={12} />
                          <YAxis stroke="#94a3b8" fontSize={12} />
                          <Tooltip />
                          <Line type="monotone" dataKey="roi" stroke="#3b82f6" strokeWidth={3} dot={{ fill: '#3b82f6', r: 4 }} />
                        </LineChart>
                      </ResponsiveContainer>
                    </div>
                  )}

                  {/* Recommendation */}
                  {message.recommendation && (
                    <div style={{
                      background: activeTab === 'rag' ? 'linear-gradient(135deg, #ede9fe, #f5f3ff)' : 'linear-gradient(135deg, #dbeafe, #e0e7ff)',
                      borderRadius: '8px', padding: '14px', margin: '8px 0', width: '100%'
                    }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                        <strong style={{ fontSize: '13px', color: activeTab === 'rag' ? '#6d28d9' : '#1e40af' }}>💡 Recommendation</strong>
                        {message.confidence && (
                          <span style={{ padding: '3px 10px', background: 'white', borderRadius: '10px', fontSize: '11px', fontWeight: '600', color: activeTab === 'rag' ? '#7c3aed' : '#3b82f6' }}>
                            {message.confidence}% Confidence
                          </span>
                        )}
                      </div>
                      <p style={{ fontSize: '13px', color: activeTab === 'rag' ? '#6d28d9' : '#1e40af', lineHeight: '1.6', margin: 0 }}>{message.recommendation}</p>
                    </div>
                  )}

                  <span style={{ fontSize: '11px', color: '#94a3b8', marginTop: '4px' }}>{message.timestamp}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Input Section */}
          <div style={{ borderTop: '1px solid #e2e8f0', padding: '16px 24px', background: '#f8fafc' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '12px' }}>
              {queries.map((query, index) => (
                <button
                  key={index}
                  onClick={() => handleQueryClick(query)}
                  style={{
                    padding: '5px 12px', background: 'white',
                    border: `1px solid #e2e8f0`, borderRadius: '16px',
                    fontSize: '12px', color: '#475569', cursor: 'pointer',
                    transition: 'all 0.2s ease'
                  }}
                  onMouseEnter={e => { e.target.style.borderColor = activeTab === 'rag' ? '#8b5cf6' : '#3b82f6'; e.target.style.color = activeTab === 'rag' ? '#8b5cf6' : '#3b82f6' }}
                  onMouseLeave={e => { e.target.style.borderColor = '#e2e8f0'; e.target.style.color = '#475569' }}
                >
                  {query}
                </button>
              ))}
            </div>
            <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
              <input
                type="text"
                placeholder={activeTab === 'rag' ? 'Search your knowledge base...' : 'Ask me anything about your retail business...'}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                style={{
                  flex: 1, padding: '12px 16px', border: '1px solid #e2e8f0',
                  borderRadius: '8px', fontSize: '14px', outline: 'none'
                }}
              />
              <button
                onClick={handleSend}
                style={{
                  width: '44px', height: '44px', flexShrink: 0,
                  background: activeTab === 'rag' ? 'linear-gradient(135deg, #7c3aed, #a855f7)' : 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
                  color: 'white', border: 'none', borderRadius: '8px',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  cursor: 'pointer'
                }}
              >
                <Send size={18} />
              </button>
            </div>
          </div>
        </div>

        {/* Info Panel */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', height: '100%' }}>
          <div style={{ background: 'white', borderRadius: '12px', padding: '24px', boxShadow: '0 2px 8px rgba(0,0,0,0.08)', flex: 1, overflowY: 'auto' }}>
            <h3 style={{ fontSize: '15px', fontWeight: '600', color: '#1e293b', marginBottom: '16px', marginTop: 0 }}>
              {activeTab === 'rag' ? '📚 RAG Capabilities' : '🤖 What I Can Do'}
            </h3>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              {(activeTab === 'rag' ? [
                '📄 Search product catalogs & docs',
                '📋 Query vendor contracts',
                '📊 Retrieve policy guidelines',
                '🔎 Semantic document search',
                '🗂️ Cross-reference multiple sources',
                '💡 Cite source documents',
                '🏷️ Find product specifications'
              ] : [
                '📊 Analyze sales trends and patterns',
                '📦 Monitor inventory and stock levels',
                '🎯 Optimize shelf placement',
                '📈 Forecast demand and revenue',
                '🔍 Identify cross-sell opportunities',
                '⚠️ Alert on critical issues',
                '💡 Provide actionable recommendations'
              ]).map((item, i) => (
                <li key={i} style={{ padding: '10px 0', fontSize: '13px', color: '#475569', borderBottom: '1px solid #f1f5f9' }}>{item}</li>
              ))}
            </ul>
          </div>

          <div style={{ background: 'white', borderRadius: '12px', padding: '24px', boxShadow: '0 2px 8px rgba(0,0,0,0.08)', flex: 1 }}>
            <h3 style={{ fontSize: '15px', fontWeight: '600', color: '#1e293b', marginBottom: '16px', marginTop: 0 }}>Quick Stats</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {[
                { value: '94.2%', label: 'AI Accuracy' },
                { value: '1,247', label: 'Insights Generated' },
                { value: '₹2.4M', label: 'Revenue Impact' }
              ].map((stat, i) => (
                <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '14px', background: '#f8fafc', borderRadius: '8px' }}>
                  <span style={{ fontSize: '22px', fontWeight: '700', color: '#1e293b' }}>{stat.value}</span>
                  <span style={{ fontSize: '12px', color: '#64748b', marginTop: '2px' }}>{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  )
}

export default Copilot