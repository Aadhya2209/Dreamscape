import pool from '../../config/db.js';

export const findById = async (id) => {
  const [rows] = await pool.query('SELECT id, email FROM Users WHERE id = ?', [id]);
  return rows[0] || null;
};

// Optional: full profile
export const getProfileById = async (id) => {
  const [rows] = await pool.query(
    'SELECT id, name, email, avatar, points, level, streak, bestStreak, stamina, wisdom, created_at FROM Users WHERE id = ?',
    [id]
  );
  return rows[0] || null;
};

