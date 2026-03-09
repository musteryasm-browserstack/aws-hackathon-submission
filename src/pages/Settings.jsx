import { CheckCircle, AlertCircle, Camera, Database, Wifi, Users, Bell, Shield } from 'lucide-react'
import './Settings.css'

const Settings = () => {
  const integrations = [
    { name: 'POS System', status: 'connected', health: 98, icon: Database, color: '#10b981' },
    { name: 'ERP API', status: 'connected', health: 95, icon: Database, color: '#3b82f6' },
    { name: 'Camera Feed', status: 'active', health: 92, icon: Camera, color: '#8b5cf6' },
    { name: 'Edge Devices', status: 'connected', health: 88, icon: Wifi, color: '#f59e0b' },
  ]

  const users = [
    { name: 'John Doe', role: 'CEO', email: 'john@company.com', access: 'Full Access' },
    { name: 'Jane Smith', role: 'Store Manager', email: 'jane@company.com', access: 'Store Level' },
    { name: 'Mike Johnson', role: 'Category Manager', email: 'mike@company.com', access: 'Category Level' },
  ]

  return (
    <div className="settings-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Settings & Integrations</h1>
          <p className="page-subtitle">System Configuration & User Management</p>
        </div>
      </div>

      {/* Integration Status */}
      <div className="card">
        <div className="card-header">
          <h3 className="card-title">Integration Status</h3>
          <span className="badge">All Systems Operational</span>
        </div>
        <div className="integrations-grid">
          {integrations.map((integration, index) => {
            const Icon = integration.icon
            return (
              <div key={index} className="integration-card">
                <div className="integration-header">
                  <div className="integration-icon" style={{ background: `${integration.color}20`, color: integration.color }}>
                    <Icon size={24} />
                  </div>
                  <div className="integration-info">
                    <h4>{integration.name}</h4>
                    <span className={`status-text status-${integration.status}`}>
                      {integration.status === 'connected' || integration.status === 'active' ? (
                        <CheckCircle size={14} />
                      ) : (
                        <AlertCircle size={14} />
                      )}
                      {integration.status}
                    </span>
                  </div>
                </div>
                <div className="health-bar">
                  <div className="health-label">
                    <span>Health</span>
                    <span className="health-value">{integration.health}%</span>
                  </div>
                  <div className="health-progress">
                    <div 
                      className="health-fill" 
                      style={{ 
                        width: `${integration.health}%`,
                        background: integration.health > 90 ? '#10b981' : integration.health > 70 ? '#f59e0b' : '#ef4444'
                      }}
                    />
                  </div>
                </div>
                <button className="config-btn">Configure</button>
              </div>
            )
          })}
        </div>
      </div>

      {/* Notification Settings */}
      <div className="card">
        <div className="card-header">
          <h3 className="card-title">
            <Bell size={20} />
            Notification Preferences
          </h3>
        </div>
        <div className="settings-list">
          <div className="setting-row">
            <div className="setting-info">
              <h4>Stock-Out Alerts</h4>
              <p>Get notified when products are running low</p>
            </div>
            <label className="toggle-switch">
              <input type="checkbox" defaultChecked />
              <span className="toggle-slider"></span>
            </label>
          </div>
          <div className="setting-row">
            <div className="setting-info">
              <h4>AI Recommendations</h4>
              <p>Receive daily AI-generated insights and suggestions</p>
            </div>
            <label className="toggle-switch">
              <input type="checkbox" defaultChecked />
              <span className="toggle-slider"></span>
            </label>
          </div>
          <div className="setting-row">
            <div className="setting-info">
              <h4>Performance Reports</h4>
              <p>Weekly performance summary via email</p>
            </div>
            <label className="toggle-switch">
              <input type="checkbox" defaultChecked />
              <span className="toggle-slider"></span>
            </label>
          </div>
          <div className="setting-row">
            <div className="setting-info">
              <h4>System Alerts</h4>
              <p>Critical system and integration alerts</p>
            </div>
            <label className="toggle-switch">
              <input type="checkbox" defaultChecked />
              <span className="toggle-slider"></span>
            </label>
          </div>
        </div>
      </div>

      {/* User Management */}
      <div className="card">
        <div className="card-header">
          <h3 className="card-title">
            <Users size={20} />
            User Roles & Access Control
          </h3>
          <button className="action-btn primary">Add User</button>
        </div>
        <div className="users-table">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Role</th>
                <th>Email</th>
                <th>Access Level</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user, index) => (
                <tr key={index}>
                  <td>
                    <div className="user-cell">
                      <div className="user-avatar">{user.name.charAt(0)}</div>
                      <span>{user.name}</span>
                    </div>
                  </td>
                  <td>
                    <span className="role-badge">{user.role}</span>
                  </td>
                  <td className="email-cell">{user.email}</td>
                  <td>
                    <span className="access-badge">{user.access}</span>
                  </td>
                  <td>
                    <button className="table-action-btn">Edit</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Security Settings */}
      <div className="card">
        <div className="card-header">
          <h3 className="card-title">
            <Shield size={20} />
            Security & Privacy
          </h3>
        </div>
        <div className="settings-list">
          <div className="setting-row">
            <div className="setting-info">
              <h4>Two-Factor Authentication</h4>
              <p>Add an extra layer of security to your account</p>
            </div>
            <label className="toggle-switch">
              <input type="checkbox" />
              <span className="toggle-slider"></span>
            </label>
          </div>
          <div className="setting-row">
            <div className="setting-info">
              <h4>Data Encryption</h4>
              <p>Encrypt sensitive data at rest and in transit</p>
            </div>
            <label className="toggle-switch">
              <input type="checkbox" defaultChecked />
              <span className="toggle-slider"></span>
            </label>
          </div>
          <div className="setting-row">
            <div className="setting-info">
              <h4>Audit Logs</h4>
              <p>Track all user activities and system changes</p>
            </div>
            <label className="toggle-switch">
              <input type="checkbox" defaultChecked />
              <span className="toggle-slider"></span>
            </label>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Settings