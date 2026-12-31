import pool from '../config/dbConfig.js';

// Execute SELECT, INSERT, UPDATE and DELETE queries
export const executeQuery = async (sql, params = []) => {
  try {
    const [result] = await pool.execute(sql, params);
    return result;
  } catch (error) {
    console.error('Database query error:', error.message);
    throw error;
  }
};

// Execute multiple queries in a transaction
export const executeTransaction = async (callback) => {
  const connection = await pool.getConnection();

  try {
    await connection.beginTransaction();

    const result = await callback(connection);

    await connection.commit();

    return result;
  } catch (error) {
    await connection.rollback();
    console.error('Transaction rolled back:', error.message);
    throw error;
  } finally {
    connection.release();
  }
};