import { Sequelize } from 'sequelize';
import dotenv from 'dotenv';
import { readFileSync } from 'node:fs';

dotenv.config();

if (!process.env.DB_CA_CERT_PATH) {
  console.error("DB_CA_CERT_PATH not set");
  process.exit(1);
}

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    dialect: 'mysql',
    logging: false,
  },
  dialectOptions: {
    ssl: {
      ca: readFileSync(process.env.DB_CA_CERT_PATH, 'utf8')
    }
  }
);

export default sequelize;
