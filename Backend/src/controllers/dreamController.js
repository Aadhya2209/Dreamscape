import pool from '../config/db.js';

export const getDreams = async (req, res) => {
  try {
    const [dreams] = await pool.query(
      'SELECT * FROM Dreams WHERE user_id = ? ORDER BY created_at DESC',
      [req.user.userId]
    );
    res.json({ dreams });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

export const createDream = async (req, res) => {
  try {
    const { title, description } = req.body;
    
    if (!title || !description) {
      return res.status(400).json({ message: 'Title and description required' });
    }

    const [result] = await pool.query(
      'INSERT INTO Dreams (user_id, title, description) VALUES (?, ?, ?)',
      [req.user.userId, title, description]
    );

    const [newDream] = await pool.query('SELECT * FROM Dreams WHERE id = ?', [result.insertId]);
    
    // Auto-update user stats (gamification)
    await pool.query(
      'UPDATE Users SET points = points + 30, wisdom = LEAST(100, wisdom + 10) WHERE id = ?',
      [req.user.userId]
    );

    res.status(201).json({ message: 'Dream entry created', dream: newDream[0] });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};