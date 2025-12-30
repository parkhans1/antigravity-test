import React, { useState, useEffect } from 'react';

const ServerDetail = ({ server, onSave, onCancel, isNew }) => {
    // Deep copy to avoid mutating prop directly
    const [formData, setFormData] = useState(JSON.parse(JSON.stringify(server)));

    // Local state for the new config key input
    const [newConfigKey, setNewConfigKey] = useState('');

    const handleInputChange = (e, section = null) => {
        const { name, value } = e.target;
        if (section) {
            setFormData(prev => ({
                ...prev,
                [section]: {
                    ...prev[section],
                    [name]: value
                }
            }));
        } else {
            setFormData(prev => ({ ...prev, [name]: value }));
        }
    };

    const handleConfigChange = (key, value) => {
        setFormData(prev => ({
            ...prev,
            config: {
                ...prev.config,
                [key]: value
            }
        }));
    };

    const handleAddConfig = () => {
        if (newConfigKey && !formData.config[newConfigKey]) {
            setFormData(prev => ({
                ...prev,
                config: {
                    ...prev.config,
                    [newConfigKey]: ''
                }
            }));
            setNewConfigKey('');
        }
    };

    const handleDeleteConfig = (key) => {
        const newConfig = { ...formData.config };
        delete newConfig[key];
        setFormData(prev => ({ ...prev, config: newConfig }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSave(formData);
    };

    return (
        <div className="server-detail-container">
            <div className="detail-header">
                <button className="btn-back" onClick={onCancel}>← Back</button>
                <h2>{isNew ? 'New Server' : 'Edit Server Details'}</h2>
            </div>

            <form onSubmit={handleSubmit} className="detail-form">
                <div className="form-section">
                    <h3>Basic Info</h3>
                    <div className="form-grid">
                        <div className="form-group">
                            <label>Hostname</label>
                            <input
                                name="hostname"
                                value={formData.hostname}
                                onChange={handleInputChange}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label>IP Address</label>
                            <input
                                name="ip"
                                value={formData.ip}
                                onChange={handleInputChange}
                            />
                        </div>
                        <div className="form-group">
                            <label>Role</label>
                            <select name="role" value={formData.role} onChange={handleInputChange}>
                                <option>Web Server</option>
                                <option>Database</option>
                                <option>Cache</option>
                                <option>Worker</option>
                                <option>Load Balancer</option>
                            </select>
                        </div>
                        <div className="form-group">
                            <label>Status</label>
                            <select name="status" value={formData.status} onChange={handleInputChange}>
                                <option value="active">Active</option>
                                <option value="maintenance">Maintenance</option>
                                <option value="offline">Offline</option>
                            </select>
                        </div>
                        <div className="form-group">
                            <label>OS</label>
                            <input name="os" value={formData.os} onChange={handleInputChange} />
                        </div>
                    </div>
                </div>

                <div className="form-section">
                    <h3>Hardware Specs</h3>
                    <div className="form-grid">
                        <div className="form-group">
                            <label>CPU</label>
                            <input
                                name="cpu"
                                value={formData.specs.cpu}
                                onChange={(e) => handleInputChange(e, 'specs')}
                            />
                        </div>
                        <div className="form-group">
                            <label>RAM</label>
                            <input
                                name="ram"
                                value={formData.specs.ram}
                                onChange={(e) => handleInputChange(e, 'specs')}
                            />
                        </div>
                        <div className="form-group">
                            <label>Disk</label>
                            <input
                                name="disk"
                                value={formData.specs.disk}
                                onChange={(e) => handleInputChange(e, 'specs')}
                            />
                        </div>
                    </div>
                </div>

                <div className="form-section">
                    <h3>Configuration</h3>
                    <div className="config-list">
                        {Object.entries(formData.config).map(([key, value]) => (
                            <div key={key} className="config-item">
                                <span className="config-key">{key}</span>
                                <input
                                    className="config-value"
                                    value={value}
                                    onChange={(e) => handleConfigChange(key, e.target.value)}
                                />
                                <button type="button" className="btn-remove" onClick={() => handleDeleteConfig(key)}>×</button>
                            </div>
                        ))}
                    </div>

                    <div className="add-config-row">
                        <input
                            placeholder="New config key..."
                            value={newConfigKey}
                            onChange={(e) => setNewConfigKey(e.target.value)}
                        />
                        <button type="button" className="btn-secondary" onClick={handleAddConfig}>+ Add Key</button>
                    </div>
                </div>

                <div className="form-actions">
                    <button type="button" className="btn-cancel" onClick={onCancel}>Cancel</button>
                    <button type="submit" className="btn-save">Save Changes</button>
                </div>
            </form>

            <style>{`
        .server-detail-container {
          max-width: 800px;
          margin: 0 auto;
          animation: fadeIn 0.3s ease;
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .detail-header {
          display: flex;
          align-items: center;
          gap: 16px;
          margin-bottom: 32px;
        }

        .detail-header h2 {
          font-size: 24px;
          color: var(--text-primary);
        }

        .btn-back {
          background: transparent;
          color: var(--accent-primary);
          font-weight: 500;
          font-size: 14px;
        }

        .form-section {
          background: var(--bg-card);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-md);
          padding: 24px;
          margin-bottom: 24px;
        }

        .form-section h3 {
          margin-bottom: 20px;
          font-size: 16px;
          color: var(--text-primary);
          border-bottom: 1px solid var(--border-color);
          padding-bottom: 12px;
        }

        .form-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 20px;
        }

        .form-group {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        label {
          font-size: 13px;
          color: var(--text-secondary);
        }

        input, select {
          padding: 10px 12px;
          background: var(--bg-primary);
          border: 1px solid var(--border-color);
          border-radius: 6px;
          color: var(--text-primary);
          font-size: 14px;
        }
        
        input:focus, select:focus {
          outline: none;
          border-color: var(--accent-primary);
        }

        /* Config Section */
        .config-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
          margin-bottom: 16px;
        }

        .config-item {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .config-key {
          width: 140px;
          font-size: 14px;
          color: var(--text-secondary);
          flex-shrink: 0;
        }

        .config-value {
          flex: 1;
        }

        .btn-remove {
          color: var(--status-offline);
          background: rgba(239, 68, 68, 0.1);
          width: 32px;
          height: 32px;
          border-radius: 4px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 18px;
        }

        .add-config-row {
          display: flex;
          gap: 12px;
          padding-top: 16px;
          border-top: 1px solid var(--border-color);
        }

        .btn-secondary {
          background: var(--bg-secondary);
          border: 1px solid var(--border-color);
          color: var(--text-primary);
          padding: 0 16px;
          border-radius: 6px;
          font-size: 13px;
        }

        .form-actions {
          display: flex;
          justify-content: flex-end;
          gap: 16px;
          margin-top: 32px;
        }

        .btn-cancel {
          padding: 10px 24px;
          background: transparent;
          color: var(--text-secondary);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-md);
        }

        .btn-save {
          padding: 10px 24px;
          background: var(--accent-primary);
          color: white;
          border-radius: var(--radius-md);
          font-weight: 600;
        }
        .btn-save:hover {
          background: var(--accent-hover);
        }
      `}</style>
        </div>
    );
};

export default ServerDetail;
