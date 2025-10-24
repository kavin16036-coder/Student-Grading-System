const db = require('../config/db');

class Student {
  static async create(userId, name, rollNo, className, email, phone) {
    const [result] = await db.query(
      'INSERT INTO students (user_id, name, roll_no, class, email, phone) VALUES (?, ?, ?, ?, ?, ?)',
      [userId, name, rollNo, className, email, phone]
    );
    return result.insertId;
  }

  static async findAll() {
    const [rows] = await db.query('SELECT * FROM students ORDER BY created_at DESC');
    return rows;
  }

  static async findById(id) {
    const [rows] = await db.query('SELECT * FROM students WHERE id = ?', [id]);
    return rows[0];
  }

  static async findByUserId(userId) {
    const [rows] = await db.query('SELECT * FROM students WHERE user_id = ?', [userId]);
    return rows[0];
  }

  static async findByRollNo(rollNo) {
    const [rows] = await db.query('SELECT * FROM students WHERE roll_no = ?', [rollNo]);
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
      `UPDATE students SET ${fields.join(', ')} WHERE id = ?`,
      values
    );
  }

  static async delete(id) {
    await db.query('DELETE FROM students WHERE id = ?', [id]);
  }
}

module.exports = Student;
