import React, { useState, useMemo } from 'react';
import ServerTile from './ServerTile';

const ServerList = ({ servers, onServerClick, onServerDelete }) => {
    const [filterText, setFilterText] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');

    const filteredServers = useMemo(() => {
        return servers.filter(server => {
            const matchesText = server.hostname.toLowerCase().includes(filterText.toLowerCase()) ||
                server.ip.includes(filterText);
            const matchesStatus = statusFilter === 'all' || server.status === statusFilter;
            return matchesText && matchesStatus;
        });
    }, [servers, filterText, statusFilter]);

    const stats = {
        total: servers.length,
        active: servers.filter(s => s.status === 'active').length,
        maintenance: servers.filter(s => s.status === 'maintenance').length,
        offline: servers.filter(s => s.status === 'offline').length
    };

    return (
        <div className="server-list-container">
            <div className="dashboard-stats">
                <div className="stat-card total">
                    <div className="stat-label">Total Servers</div>
                    <div className="stat-value">{stats.total}</div>
                </div>
                <div className="stat-card active">
                    <div className="stat-label">Active</div>
                    <div className="stat-value">{stats.active}</div>
                </div>
                <div className="stat-card maintenance">
                    <div className="stat-label">Maintenance</div>
                    <div className="stat-value">{stats.maintenance}</div>
                </div>
                <div className="stat-card offline">
                    <div className="stat-label">Offline</div>
                    <div className="stat-value">{stats.offline}</div>
                </div>
            </div>

            <div className="toolbar">
                <div className="search-bar">
                    <span className="search-icon">🔍</span>
                    <input
                        type="text"
                        placeholder="Search hostname or IP..."
                        value={filterText}
                        onChange={e => setFilterText(e.target.value)}
                    />
                </div>

                <div className="filter-group">
                    <button
                        className={`filter-btn ${statusFilter === 'all' ? 'active' : ''}`}
                        onClick={() => setStatusFilter('all')}
                    >
                        All
                    </button>
                    <button
                        className={`filter-btn ${statusFilter === 'active' ? 'active' : ''}`}
                        onClick={() => setStatusFilter('active')}
                    >
                        Active
                    </button>
                    <button
                        className={`filter-btn ${statusFilter === 'maintenance' ? 'active' : ''}`}
                        onClick={() => setStatusFilter('maintenance')}
                    >
                        Maintenance
                    </button>
                    <button
                        className={`filter-btn ${statusFilter === 'offline' ? 'active' : ''}`}
                        onClick={() => setStatusFilter('offline')}
                    >
                        Offline
                    </button>
                </div>
            </div>

            <div className="stats-bar">
                Showing {filteredServers.length} servers
            </div>

            <div className="server-grid">
                {filteredServers.map(server => (
                    <ServerTile
                        key={server.id}
                        server={server}
                        onClick={onServerClick}
                        onDelete={onServerDelete}
                    />
                ))}
            </div>

            <style>{`
        .server-list-container {
          display: flex;
          flex-direction: column;
          gap: 24px;
        }

        .dashboard-stats {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 20px;
          margin-bottom: 8px;
        }

        .stat-card {
          background: var(--bg-card);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-md);
          padding: 20px;
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .stat-label {
          color: var(--text-secondary);
          font-size: 13px;
          font-weight: 500;
        }

        .stat-value {
          color: var(--text-primary);
          font-size: 28px;
          font-weight: 700;
        }

        .stat-card.total .stat-value { color: var(--text-primary); }
        .stat-card.active .stat-value { color: var(--status-active); }
        .stat-card.maintenance .stat-value { color: var(--status-maintenance); }
        .stat-card.offline .stat-value { color: var(--status-offline); }

        .toolbar {
          display: flex;
          gap: 16px;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          background: var(--bg-secondary);
          padding: 16px;
          border-radius: var(--radius-md);
          border: 1px solid var(--border-color);
        }

        .search-bar {
          display: flex;
          align-items: center;
          background: var(--bg-primary);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-md);
          padding: 8px 12px;
          width: 300px;
        }
        
        .search-icon {
          margin-right: 8px;
          opacity: 0.5;
        }
        
        .search-bar input {
          background: transparent;
          border: none;
          color: var(--text-primary);
          outline: none;
          width: 100%;
          font-size: 14px;
        }

        .filter-group {
          display: flex;
          gap: 8px;
        }
        
        .filter-btn {
          background: transparent;
          border: 1px solid var(--border-color);
          color: var(--text-secondary);
          padding: 6px 12px;
          border-radius: 6px;
          font-size: 13px;
        }
        
        .filter-btn:hover {
          background: rgba(255, 255, 255, 0.05);
          color: var(--text-primary);
        }
        
        .filter-btn.active {
          background: var(--accent-primary);
          border-color: var(--accent-primary);
          color: white;
        }

        .stats-bar {
          font-size: 13px;
          color: var(--text-secondary);
        }

        .server-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: 20px;
        }
      `}</style>
        </div>
    );
};

export default ServerList;
