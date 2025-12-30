import React from 'react';

const Layout = ({ children, onAddServer }) => {
    return (
        <div className="layout">
            <aside className="sidebar">
                <div className="logo">
                    <h2>ServerGrid</h2>
                </div>
                <nav className="nav-menu">
                    <a href="#" className="nav-item active">Dashboard</a>
                    <a href="#" className="nav-item">Settings</a>
                    <a href="#" className="nav-item">Logs</a>
                </nav>
                <div className="user-profile">
                    <div className="avatar">AD</div>
                    <div className="user-info">
                        <span className="username">Admin</span>
                        <span className="role">Super User</span>
                    </div>
                </div>
            </aside>

            <main className="main-content">
                <header className="top-header">
                    <h1>Server Overview</h1>
                    <div className="header-actions">
                        <button className="btn-icon">🔔</button>
                        <button className="btn-primary" onClick={onAddServer}>+ Add Server</button>
                    </div>
                </header>
                <div className="content-scroll">
                    {children}
                </div>
            </main>

            <style>{`
        .layout {
          display: flex;
          height: 100vh;
          background: var(--bg-primary);
          overflow: hidden;
        }

        /* Sidebar */
        .sidebar {
          width: var(--sidebar-width);
          background: var(--bg-secondary);
          border-right: 1px solid var(--border-color);
          display: flex;
          flex-direction: column;
          padding: 24px;
        }
        
        .logo h2 {
          color: var(--accent-primary);
          margin-bottom: 40px;
          font-size: 24px;
          font-weight: 700;
          letter-spacing: -0.5px;
        }
        
        .nav-menu {
          display: flex;
          flex-direction: column;
          gap: 8px;
          flex: 1;
        }
        
        .nav-item {
          padding: 12px 16px;
          border-radius: var(--radius-md);
          color: var(--text-secondary);
          text-decoration: none;
          font-weight: 500;
          transition: all 0.2s;
        }
        
        .nav-item:hover {
          background: rgba(255, 255, 255, 0.03);
          color: var(--text-primary);
        }
        
        .nav-item.active {
          background: rgba(56, 189, 248, 0.1);
          color: var(--accent-primary);
        }
        
        .user-profile {
          display: flex;
          align-items: center;
          gap: 12px;
          padding-top: 20px;
          border-top: 1px solid var(--border-color);
        }
        
        .avatar {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: var(--accent-primary);
          color: #fff;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 600;
        }
        
        .user-info {
          display: flex;
          flex-direction: column;
        }
        
        .username {
          color: var(--text-primary);
          font-size: 14px;
          font-weight: 600;
        }
        
        .role {
          color: var(--text-secondary);
          font-size: 12px;
        }

        /* Main Content */
        .main-content {
          flex: 1;
          display: flex;
          flex-direction: column;
          position: relative;
        }
        
        .top-header {
          height: var(--header-height);
          padding: 0 32px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-bottom: 1px solid var(--border-color);
          background: rgba(15, 23, 42, 0.8);
          backdrop-filter: blur(8px);
          position: sticky;
          top: 0;
          z-index: 10;
        }
        
        .top-header h1 {
          font-size: 20px;
          color: var(--text-primary);
        }

        .header-actions {
            display: flex;
            gap: 16px;
            align-items: center;
        }
        
        .btn-primary {
            background: var(--accent-primary);
            color: #fff;
            padding: 8px 16px;
            border-radius: var(--radius-md);
            font-weight: 500;
        }
        .btn-primary:hover {
            background: var(--accent-hover);
        }

        .btn-icon {
            background: transparent;
            font-size: 1.2rem;
        }

        .content-scroll {
            flex: 1;
            overflow-y: auto;
            padding: 32px;
        }
      `}</style>
        </div>
    );
};

export default Layout;
