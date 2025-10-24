const db = require('../config/db');

class Teacher {
  static async create(userId, name, email, phone, specialization) {
    const [result] = await db.query(
      'INSERT INTO teachers (user_id, name, email, phone, specialization) VALUES (?, ?, ?, ?, ?)',
      [userId, name, email, phone, specialization]
    );
    return result.insertId;
  }

  static async findAll() {
    const [rows] = await db.query('SELECT * FROM teachers ORDER BY created_at DESC');
    return rows;
  }

  static async findById(id) {
    const [rows] = await db.query('SELECT * FROM teachers WHERE id = ?', [id]);
    return rows[0];
  }

  static async findByUserId(userId) {
    const [rows] = await db.query('SELECT * FROM teachers WHERE user_id = ?', [userId]);
    return rows[0];
  }

  static async update(id, data) {
    const fields = [];
    const values = [];

    Object.keys(data).forEach(key => {
      fields.push(`${key} = ?`);
      values.push(data[key]);
    });

    values.push(id);

    await db.query(
      `UPDATE teachers SET ${fields.join(', ')} WHERE id = ?`,
      values
    );
  }

  static async delete(id) {
    await db.query('DELETE FROM teachers WHERE id = ?', [id]);
  }
}

module.exports = Teacher;
