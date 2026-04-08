module.exports = {
  apps: [
    {
      name: "webtools-site",
      cwd: "/var/www/webtools-site/frontend",
      script: "npm",
      args: "start",
      env: {
        NODE_ENV: "production",
        PORT: 3000
      }
    }
  ]
};