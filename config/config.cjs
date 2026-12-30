require('dotenv').config();
const { readFileSync } = require('node:fs');

module.exports = {
  development: {
    username: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'social_tree',
    host: process.env.DB_HOST || '127.0.0.1',
    dialect: 'mysql',
    dialectOptions: {
      ssl: {
        ca: readFileSync(process.env.DB_CA_CERT_PATH!, 'utf8')
      }
    },
  },
  test: {
    username: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'social_tree',
    host: process.env.DB_HOST || '127.0.0.1',
    dialect: 'mysql',
    dialectOptions: {
      ssl: {
        ca: readFileSync(process.env.DB_CA_CERT_PATH!, 'utf8')
      }
    },
  },
  production: {
    username: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'social_tree',
    host: process.env.DB_HOST || '127.0.0.1',
    dialect: 'mysql',
    dialectOptions: {
      ssl: {
        ca: readFileSync(process.env.DB_CA_CERT_PATH!, 'utf8')
      }
    },
  }
};
