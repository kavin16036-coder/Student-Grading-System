const db = require('../config/db');

class Subject {
  static async create(name, code, teacherId, credits) {
    const [result] = await db.query(
      'INSERT INTO subjects (name, code, teacher_id, credits) VALUES (?, ?, ?, ?)',
      [name, code, teacherId, credits]
    );
    return result.insertId;
  }

  static async findAll() {
    const [rows] = await db.query(`
      SELECT s.*, t.name as teacher_name 
      FROM subjects s 
      LEFT JOIN teachers t ON s.teacher_id = t.id 
      ORDER BY s.name
    `);
    return rows;
  }

  static async findById(id) {
    const [rows] = await db.query('SELECT * FROM subjects WHERE id = ?', [id]);
    return rows[0];
  }

  static async findByTeacherId(teacherId) {
    const [rows] = await db.query('SELECT * FROM subjects WHERE teacher_id = ?', [teacherId]);
    return rows;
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
      `UPDATE subjects SET ${fields.join(', ')} WHERE id = ?`,
      values
    );
  }

  static async delete(id) {
    await db.query('DELETE FROM subjects WHERE id = ?', [id]);
  }
}

module.exports = Subject;
