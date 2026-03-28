import pool from '../config/db.js';

export const getSleepLogs = async (req, res) => {
  try {
    const [logs] = await pool.query(
      'SELECT * FROM SleepLogs WHERE user_id = ? ORDER BY created_at DESC',
      [req.user.userId]
    );
    res.json({ logs });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

export const createSleepLog = async (req, res) => {
  try {
    const { sleep_time, wake_time, quality } = req.body;
    if (!sleep_time || !wake_time || quality === undefined || quality < 1 || quality > 5) {
      return res.status(400).json({ message: 'sleep_time, wake_time required; quality 1-5' });
    }

    const [result] = await pool.query(
      'INSERT INTO SleepLogs (user_id, sleep_time, wake_time, quality) VALUES (?, ?, ?, ?)',
      [req.user.userId, sleep_time, wake_time, quality]
    );

    const [newLog] = await pool.query('SELECT * FROM SleepLogs WHERE id = ?', [result.insertId]);

    // Gamification: points based on quality, simple streak check
    const points = quality * 10;
    await pool.query(
      'UPDATE Users SET points = points + ?, streak = streak + 1 WHERE id = ?',
      [points, req.user.userId]
    );

    res.status(201).json({ message: 'Sleep log created', log: newLog[0] });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};


