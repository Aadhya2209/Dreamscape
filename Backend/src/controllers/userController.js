import pool from '../config/db.js';

export const getProfile = async (req, res) => {
  try {
    const [users] = await pool.query(
      'SELECT id, name, email, avatar, points, level, streak, bestStreak, stamina, wisdom, created_at FROM Users WHERE id = ?',
      [req.user.userId]
    );
    
    if (users.length === 0) {
      return res.status(404).json({ message: 'User not found' });
    }
    
    res.json(users[0]);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

export const updateProfile = async (req, res) => {
  try {
    const { name, email, avatar } = req.body;
    
    if (!name || !email) {
      return res.status(400).json({ message: 'Name and email are required' });
    }

    await pool.query(
      'UPDATE Users SET name = ?, email = ?, avatar = ? WHERE id = ?',
      [name, email, avatar || null, req.user.userId]
    );

    const [updatedUsers] = await pool.query(
      'SELECT id, name, email, avatar, points, level, streak, bestStreak, stamina, wisdom, created_at FROM Users WHERE id = ?',
      [req.user.userId]
    );
    
    res.json({ message: 'Profile updated successfully', user: updatedUsers[0] });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
