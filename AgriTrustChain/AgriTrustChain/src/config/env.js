// src/config/env.js
const ENV = {
  development: {
    API_BASE_URL:    'https://dev-api.agritrustchain.io/v1',
    BLOCKCHAIN_NODE: 'https://dev-node.agritrustchain.io',
    ENABLE_LOGS:     true,
  },
  production: {
    API_BASE_URL:    'https://api.agritrustchain.io/v1',
    BLOCKCHAIN_NODE: 'https://node.agritrustchain.io',
    ENABLE_LOGS:     false,
  },
};

const current = __DEV__ ? ENV.development : ENV.production;
export default current;
