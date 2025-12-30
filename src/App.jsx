import { useState, useEffect } from 'react'
import Layout from './components/Layout'
import ServerList from './components/ServerList'
import ServerDetail from './components/ServerDetail'
import { generateMockServers } from './data/mockServers'

function App() {
  const [servers, setServers] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedServer, setSelectedServer] = useState(null)
  const [isNewServer, setIsNewServer] = useState(false);

  useEffect(() => {
    const data = generateMockServers()
    setServers(data)
    setLoading(false)
  }, [])

  const handleServerClick = (server) => {
    setSelectedServer(server)
    setIsNewServer(false);
  }

  const handleDelete = (serverId) => {
    if (confirm('Are you sure you want to delete this server?')) {
      setServers(prev => prev.filter(s => s.id !== serverId))
      if (selectedServer?.id === serverId) {
        setSelectedServer(null)
      }
    }
  }

  const handleSave = (updatedServer) => {
    if (isNewServer) {
      setServers(prev => [updatedServer, ...prev]);
    } else {
      setServers(prev => prev.map(s => s.id === updatedServer.id ? updatedServer : s))
    }
    setSelectedServer(null)
    setIsNewServer(false);
  }

  const handleAddNew = () => {
    const newServer = {
      id: crypto.randomUUID(),
      hostname: 'new-server-01',
      ip: '',
      os: 'Ubuntu 22.04 LTS',
      role: 'Web Server',
      status: 'active',
      specs: { cpu: '4 Core', ram: '8GB', disk: '500GB' },
      config: { custom_param: 'value' }
    };
    setSelectedServer(newServer);
    setIsNewServer(true);
  }

  return (
    <Layout onAddServer={handleAddNew}>
      <div className="dashboard-content">
        {loading ? (
          <div className="loading">Loading Servers...</div>
        ) : (
          <>
            {selectedServer ? (
              <ServerDetail
                server={selectedServer}
                onSave={handleSave}
                onCancel={() => setSelectedServer(null)}
                isNew={isNewServer}
              />
            ) : (
              <ServerList
                servers={servers}
                onServerClick={handleServerClick}
                onServerDelete={handleDelete}
              />
            )}

            {!selectedServer && (
              <div style={{ marginTop: '24px', color: 'var(--text-secondary)', fontSize: '13px' }}>
                Total Systems: {servers.length}
              </div>
            )}
          </>
        )}
      </div>
    </Layout>
  )
}

export default App
