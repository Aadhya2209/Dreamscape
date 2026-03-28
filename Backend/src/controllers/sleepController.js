import pool from '../config/db.js';

export const getSleepLogs = async (req, res) => {
  try {
    const [logs] = await pool.query(
      'SELECT * FROM SleepLogs WHERE user_id = ? ORDER BY created_at DESC',
      [req.user.userId]
    );
    res.json({ logs });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

export const createSleepLog = async (req, res) => {
  try {
    const { sleep_time, wake_time, quality } = req.body;
    
    if (!sleep_time || !wake_time) {
      return res.status(400).json({ message: 'Sleep and wake times required' });
    }

    const [result] = await pool.query(
      'INSERT INTO SleepLogs (user_id, sleep_time, wake_time, quality) VALUES (?, ?, ?, ?)',
      [req.user.userId, sleep_time, wake_time, quality || 3]
    );

    const [newLog] = await pool.query('SELECT * FROM SleepLogs WHERE id = ?', [result.insertId]);
    
    // Auto-update user stats
    await pool.query(
      'UPDATE Users SET points = points + 50, stamina = LEAST(100, stamina + 20) WHERE id = ?',
      [req.user.userId]
    );

    res.status(201).json({ message: 'Sleep log created', log: newLog[0] });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
