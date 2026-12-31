import mysql from 'mysql2/promise';
import { env } from './env.js';

const dbConfig = {
  host: env.database.host,
  port: env.database.port,
  user: env.database.user,
  password: env.database.password,
  database: env.database.database,

  waitForConnections: true,
  connectionLimit: env.database.connectionLimit,
  queueLimit: 0,

  enableKeepAlive: true,
};

const pool = mysql.createPool(dbConfig);

export default pool;