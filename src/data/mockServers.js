export const generateMockServers = () => {
    const servers = [];
    const roles = ['Web Server', 'Database', 'Cache', 'Worker', 'Load Balancer'];
    const osList = ['Ubuntu 22.04 LTS', 'CentOS 7', 'Debian 11', 'Windows Server 2022'];
    const statuses = ['active', 'maintenance', 'offline'];

    for (let i = 1; i <= 70; i++) {
        const id = crypto.randomUUID();
        const role = roles[Math.floor(Math.random() * roles.length)];
        const status = statuses[Math.floor(Math.random() * statuses.length)];
        const os = osList[Math.floor(Math.random() * osList.length)];

        servers.push({
            id,
            hostname: `srv-${role.toLowerCase().replace(' ', '-')}-${String(i).padStart(2, '0')}`,
            ip: `192.168.1.${10 + i}`,
            os,
            specs: {
                cpu: `${Math.floor(Math.random() * 8 + 4)} Core`,
                ram: `${Math.pow(2, Math.floor(Math.random() * 4 + 4))}GB`,
                disk: `${Math.floor(Math.random() * 4 + 1) * 500}GB SSD`
            },
            role,
            status,
            config: {
                max_connections: Math.floor(Math.random() * 5000 + 500),
                timeout: Math.floor(Math.random() * 60 + 10),
                env: 'production'
            }
        });
    }
    return servers;
};
