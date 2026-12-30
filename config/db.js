import { Sequelize } from 'sequelize';
import dotenv from 'dotenv';
import { readFileSync } from 'node:fs';

dotenv.config();

const isProduction = process.env.NODE_ENV === 'production';

if (isProduction && !process.env.DB_CA_CERT_PATH) {
  console.error('DB_CA_CERT_PATH not set');
  process.exit(1);
}

const dialectOptions = process.env.DB_CA_CERT_PATH
  ? {
      ssl: {
        ca: readFileSync(process.env.DB_CA_CERT_PATH, 'utf8'),
        rejectUnauthorized: true,
      },
    }
  : {};

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    dialect: 'mysql',
    logging: false,
    dialectOptions,
  }
);

export default sequelize;
