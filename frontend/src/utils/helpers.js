// Format date
export const formatDate = (date) => {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
};

// Calculate grade color
export const getGradeColor = (grade) => {
  const colors = {
    'A+': '#10b981',
    'A': '#22c55e',
    'B': '#84cc16',
    'C': '#eab308',
    'D': '#f59e0b',
    'F': '#ef4444',
  };
  return colors[grade] || '#6b7280';
};

// Validate email
export const isValidEmail = (email) => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
};

// Calculate average
export const calculateAverage = (grades) => {
  if (!grades || grades.length === 0) return 0;
  const sum = grades.reduce((acc, grade) => acc + parseFloat(grade.marks), 0);
  return (sum / grades.length).toFixed(2);
};

// Get current academic year
export const getCurrentAcademicYear = () => {
  const today = new Date();
  const year = today.getFullYear();
  const month = today.getMonth();

  if (month >= 6) {
    return `${year}-${year + 1}`;
  }
  return `${year - 1}-${year}`;
};

// Get current semester
export const getCurrentSemester = () => {
  const month = new Date().getMonth();
  return month >= 6 && month < 12 ? 1 : 2;
};
