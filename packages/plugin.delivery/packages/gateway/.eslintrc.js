// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
const config = require('@lobehub/lint').eslint;

config.rules['no-extra-boolean-cast'] = 0;
config.rules['unicorn/no-array-for-each'] = 0;

module.exports = config;

