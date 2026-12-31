import pool from './dbConfig.js';

export const testDatabaseConnection = async () => {
  try {
    const connection = await pool.getConnection();

    await connection.ping();

    console.log('MySQL database connected successfully!');

    connection.release();

    return true;
  } catch (error) {
    console.error('MySQL database connection failed:', error.message);
    throw error;
  }
};