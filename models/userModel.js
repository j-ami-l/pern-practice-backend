import pool from '../config/db.js';

// crete user
export const createUserService = async (username, email, password) => {
  const result = await pool.query(
    'INSERT INTO users (username, email, password) VALUES ($1, $2, $3) RETURNING id, username, email, created_at',
    [username, email, password]
  );
  return result.rows[0];
};

// get all users
export const getAllUsersService = async () => {
  const result = await pool.query('SELECT id, username, email, created_at FROM users');
  return result.rows;
};

// get user by ID
export const getUserByIdService = async (id) => {
  const result = await pool.query(
    'SELECT id, username, email, created_at FROM users WHERE id = $1',
    [id]
  );
  return result.rows[0];
};



// Udate user
export const updateUserService = async (id, username, email) => {
  const result = await pool.query(
    'UPDATE users SET username = $1, email = $2 WHERE id = $3 RETURNING id, username, email, created_at',
    [username, email, id]
  );
  return result.rows[0];
};

// Delte user
export const deleteUserService = async (id) => {
  const result = await pool.query(
    'DELETE FROM users WHERE id = $1 RETURNING id',
    [id]
  );
  return result.rows[0];
};