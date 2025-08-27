// PM2 ecosystem configuration for business startup manager
const config = {
  apps: [{
    name: 'business-startup-manager',
    script: 'npm',
    args: 'run dev -- --host 0.0.0.0 --port 3000',
    cwd: '/home/user/webapp/business-startup-manager',
    env: {
      NODE_ENV: 'development',
      PORT: 3000,
      VITE_HOST: '0.0.0.0'
    },
    watch: false,
    autorestart: true,
    max_restarts: 5,
    min_uptime: '10s',
    max_memory_restart: '1G',
    error_file: '/home/user/webapp/business-startup-manager/logs/err.log',
    out_file: '/home/user/webapp/business-startup-manager/logs/out.log',
    log_file: '/home/user/webapp/business-startup-manager/logs/combined.log',
    time: true
  }]
};

export default config;