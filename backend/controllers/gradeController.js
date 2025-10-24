const Grade = require('../models/Grade');

const createOrUpdateGrade = async (req, res) => {
  try {
    const { studentId, subjectId, marks, remarks, semester, academicYear } = req.body;

    const gradeId = await Grade.create(studentId, subjectId, marks, remarks, semester, academicYear);

    res.status(201).json({ 
      message: 'Grade saved successfully',
      gradeId 
    });
  } catch (error) {
    console.error('Create/Update grade error:', error);
    res.status(500).json({ error: 'Failed to save grade' });
  }
};

const getStudentGrades = async (req, res) => {
  try {
    const grades = await Grade.findByStudentId(req.params.studentId);
    res.json(grades);
  } catch (error) {
    console.error('Get student grades error:', error);
    res.status(500).json({ error: 'Failed to fetch grades' });
  }
};

const getSubjectGrades = async (req, res) => {
  try {
    const grades = await Grade.findBySubjectId(req.params.subjectId);
    res.json(grades);
  } catch (error) {
    console.error('Get subject grades error:', error);
    res.status(500).json({ error: 'Failed to fetch grades' });
  }
};

const getAllGrades = async (req, res) => {
  try {
    const grades = await Grade.findAll();
    res.json(grades);
  } catch (error) {
    console.error('Get all grades error:', error);
    res.status(500).json({ error: 'Failed to fetch grades' });
  }
};

const getStudentReport = async (req, res) => {
  try {
    const { studentId } = req.params;
    const { semester, academicYear } = req.query;

    const grades = await Grade.getStudentReport(studentId, semester, academicYear);

    // Calculate statistics
    const totalMarks = grades.reduce((sum, g) => sum + parseFloat(g.marks), 0);
    const totalCredits = grades.reduce((sum, g) => sum + g.credits, 0);
    const average = grades.length > 0 ? (totalMarks / grades.length).toFixed(2) : 0;

    res.json({
      grades,
      statistics: {
        totalSubjects: grades.length,
        totalCredits,
        totalMarks: totalMarks.toFixed(2),
        average,
        overallGrade: Grade.calculateLetterGrade(average)
      }
    });
  } catch (error) {
    console.error('Get student report error:', error);
    res.status(500).json({ error: 'Failed to generate report' });
  }
};

const deleteGrade = async (req, res) => {
  try {
    await Grade.delete(req.params.id);
    res.json({ message: 'Grade deleted successfully' });
  } catch (error) {
    console.error('Delete grade error:', error);
    res.status(500).json({ error: 'Failed to delete grade' });
  }
};

module.exports = {
  createOrUpdateGrade,
  getStudentGrades,
  getSubjectGrades,
  getAllGrades,
  getStudentReport,
  deleteGrade
};
