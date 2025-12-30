import React from 'react';

const ServerTile = ({ server, onClick, onDelete }) => {
    const statusColor = {
        active: 'var(--status-active)',
        maintenance: 'var(--status-maintenance)',
        offline: 'var(--status-offline)'
    }[server.status];

    return (
        <div className="server-tile" onClick={() => onClick(server)}>
            <div className="tile-header">
                <div className="status-indicator" style={{ background: statusColor }} />
                <span className="hostname">{server.hostname}</span>
                <button
                    className="btn-delete"
                    onClick={(e) => {
                        e.stopPropagation();
                        onDelete(server.id);
                    }}
                >
                    ×
                </button>
            </div>

            <div className="tile-body">
                <div className="role-chip">{server.role}</div>
                <div className="specs-summary">
                    <span>{server.specs.cpu}</span>
                    <span>{server.specs.ram}</span>
                </div>
            </div>

            <div className="tile-hover-overlay">
                <div className="overlay-content">
                    <p><strong>IP:</strong> {server.ip}</p>
                    <p><strong>OS:</strong> {server.os}</p>
                    <p><strong>Disk:</strong> {server.specs.disk}</p>
                    <p className="click-hint">Click to active details</p>
                </div>
            </div>

            <style>{`
        .server-tile {
          background: var(--bg-card);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-md);
          padding: 16px;
          position: relative;
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          overflow: hidden;
          height: 140px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
        }

        .server-tile:hover {
          transform: translateY(-4px);
          box-shadow: 0 12px 24px -8px rgba(0, 0, 0, 0.5);
          border-color: var(--accent-primary);
        }

        .tile-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          z-index: 2;
        }

        .status-indicator {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          box-shadow: 0 0 8px currentColor;
        }

        .hostname {
          font-weight: 600;
          font-size: 14px;
          color: var(--text-primary);
          margin-left: 8px;
          flex: 1;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .btn-delete {
          width: 24px;
          height: 24px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.05);
          color: var(--text-secondary);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 16px;
          opacity: 0;
          transition: all 0.2s;
        }

        .server-tile:hover .btn-delete {
          opacity: 1;
        }

        .btn-delete:hover {
          background: var(--status-offline);
          color: white;
        }

        .tile-body {
          margin-top: 12px;
          z-index: 2;
        }

        .role-chip {
          display: inline-block;
          font-size: 11px;
          padding: 4px 8px;
          border-radius: 12px;
          background: rgba(255, 255, 255, 0.05);
          color: var(--text-secondary);
          margin-bottom: 8px;
        }

        .specs-summary {
          display: flex;
          gap: 8px;
          font-size: 12px;
          color: var(--text-secondary);
        }

        .tile-hover-overlay {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(15, 23, 42, 0.95);
          display: flex;
          align-items: center;
          justify-content: center;
          opacity: 0;
          transition: opacity 0.2s ease;
          z-index: 3;
          pointer-events: none; /* Let clicks pass through if needed, but we handle click on container */
        }

        .server-tile:hover .tile-hover-overlay {
          opacity: 1;
        }

        .overlay-content {
          text-align: left;
          font-size: 13px;
          color: var(--text-primary);
        }
        
        .overlay-content p {
          margin-bottom: 4px;
        }
        
        .click-hint {
          margin-top: 8px;
          font-size: 11px;
          color: var(--accent-primary);
          text-align: center;
          opacity: 0.8;
        }
      `}</style>
        </div>
    );
};

export default ServerTile;
