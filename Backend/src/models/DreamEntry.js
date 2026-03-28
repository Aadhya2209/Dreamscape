import { getDB } from '../config/db.js';

export const DreamEntry = {

  async findByUser(userId) {
    const db = getDB();
    const [rows] = await db.execute(
      'SELECT * FROM dream_entries WHERE user_id = ? ORDER BY created_at DESC',
      [userId]
    );
    return rows;
  },

  async findByIdAndUser(id, userId) {
    const db = getDB();
    const [rows] = await db.execute(
      'SELECT * FROM dream_entries WHERE id = ? AND user_id = ?',
      [id, userId]
    );
    return rows[0] || null;
  },

  async create({ user_id, title, content, mood, tags, summary, createdAtClient }) {
    const db = getDB();
    const tagsStr = Array.isArray(tags) ? tags.join(',') : (tags || '');
    const [result] = await db.execute(
      `INSERT INTO dream_entries 
       (user_id, title, content, mood, tags, summary, created_at_client) 
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [user_id, title, content, mood || 'PEACEFUL', tagsStr, summary || null,
       createdAtClient ? new Date(createdAtClient) : null]
    );
    return await DreamEntry.findByIdAndUser(result.insertId, user_id);
  },

  async delete(id, userId) {
    const db = getDB();
    const [result] = await db.execute(
      'DELETE FROM dream_entries WHERE id = ? AND user_id = ?',
      [id, userId]
    );
    return result.affectedRows > 0;
  },

  async updateSummary(id, userId, summary) {
    const db = getDB();
    await db.execute(
      'UPDATE dream_entries SET summary = ? WHERE id = ? AND user_id = ?',
      [summary, id, userId]
    );
    return await DreamEntry.findByIdAndUser(id, userId);
  }
};