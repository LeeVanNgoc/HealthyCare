const HttpsProxyAgent = require('https-proxy-agent');
const axios = require('axios');

const config = require('./config');

let axiosConfiged = axios;

if (config.isProxy) {
  const httpsAgent = new HttpsProxyAgent({
    host: config.proxyIp,
    port: config.proxyPort,
    // auth: "username:password"
  });
  axiosConfiged = axios.create({ httpsAgent });
}

module.exports = axiosConfiged;
