import { config } from 'dotenv';

config();

const environment = process.env.NODE_ENV || 'development';

const dbConfig = {
  development: {
    url: process.env.DEV_DATABASE_URL,
  },
  production: {
    url: process.env.PROD_DATABASE_URL,
  },
};

const serverConfig = {
  port: process.env.PORT || 3000,
};

const configSettings = {
  environment,
  db: dbConfig[environment],
  server: serverConfig,
};

export default configSettings;