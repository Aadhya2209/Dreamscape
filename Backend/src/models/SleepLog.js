import { getDB } from '../config/db.js';

export const SleepLog = {

  async findByUser(userId) {
    const db = getDB();
    const [rows] = await db.execute(
      'SELECT * FROM sleep_logs WHERE user_id = ? ORDER BY date DESC',
      [userId]
    );
    return rows;
  },

  async findByIdAndUser(id, userId) {
    const db = getDB();
    const [rows] = await db.execute(
      'SELECT * FROM sleep_logs WHERE id = ? AND user_id = ?',
      [id, userId]
    );
    return rows[0] || null;
  },

  async create({ user_id, bedtime, wakeTime, quality, duration, date }) {
    const db = getDB();
    const [result] = await db.execute(
      `INSERT INTO sleep_logs (user_id, bedtime, wake_time, quality, duration, date)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [user_id, bedtime, wakeTime, quality, duration, new Date(date)]
    );
    return await SleepLog.findByIdAndUser(result.insertId, user_id);
  },

  async delete(id, userId) {
    const db = getDB();
    const [result] = await db.execute(
      'DELETE FROM sleep_logs WHERE id = ? AND user_id = ?',
      [id, userId]
    );
    return result.affectedRows > 0;
  }
};