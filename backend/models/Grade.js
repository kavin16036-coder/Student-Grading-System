const db = require('../config/db');

class Grade {
  // Calculate letter grade from marks
  static calculateLetterGrade(marks) {
    if (marks >= 90) return 'A+';
    if (marks >= 80) return 'A';
    if (marks >= 70) return 'B';
    if (marks >= 60) return 'C';
    if (marks >= 50) return 'D';
    return 'F';
  }

  static async create(studentId, subjectId, marks, remarks, semester, academicYear) {
    const grade = this.calculateLetterGrade(marks);
    const [result] = await db.query(
      `INSERT INTO grades (student_id, subject_id, marks, grade, remarks, semester, academic_year) 
       VALUES (?, ?, ?, ?, ?, ?, ?)
       ON DUPLICATE KEY UPDATE marks = ?, grade = ?, remarks = ?`,
      [studentId, subjectId, marks, grade, remarks, semester, academicYear, marks, grade, remarks]
    );
    return result.insertId;
  }

  static async findByStudentId(studentId) {
    const [rows] = await db.query(`
      SELECT g.*, s.name as subject_name, s.code as subject_code, s.credits,
             t.name as teacher_name
      FROM grades g
      JOIN subjects s ON g.subject_id = s.id
      LEFT JOIN teachers t ON s.teacher_id = t.id
      WHERE g.student_id = ?
      ORDER BY g.semester, s.name
    `, [studentId]);
    return rows;
  }

  static async findBySubjectId(subjectId) {
    const [rows] = await db.query(`
      SELECT g.*, st.name as student_name, st.roll_no
      FROM grades g
      JOIN students st ON g.student_id = st.id
      WHERE g.subject_id = ?
      ORDER BY st.roll_no
    `, [subjectId]);
    return rows;
  }

  static async findAll() {
    const [rows] = await db.query(`
      SELECT g.*, st.name as student_name, st.roll_no, 
             s.name as subject_name, s.code as subject_code
      FROM grades g
      JOIN students st ON g.student_id = st.id
      JOIN subjects s ON g.subject_id = s.id
      ORDER BY g.created_at DESC
    `);
    return rows;
  }

  static async getStudentReport(studentId, semester, academicYear) {
    const [rows] = await db.query(`
      SELECT g.*, s.name as subject_name, s.code as subject_code, s.credits
      FROM grades g
      JOIN subjects s ON g.subject_id = s.id
      WHERE g.student_id = ? AND g.semester = ? AND g.academic_year = ?
      ORDER BY s.name
    `, [studentId, semester, academicYear]);
    return rows;
  }

  static async delete(id) {
    await db.query('DELETE FROM grades WHERE id = ?', [id]);
  }
}

module.exports = Grade;
