const getLetterGrade = (score) => {
  if (
    typeof score !== "number" ||
    !Number.isFinite(score) ||
    score < 0 ||
    score > 100
  ) {
    return "Invalid Number";
  }
  if (score >= 90) return "A";
  else if (score >= 80) return "B";
  else if (score >= 70) return "C";
  else if (score >= 60) return "D";
  else return "F";
};

const hasPassed = (score) => score >= 60;

const getFeedback = (grade) => {
  switch (grade) {
    case "A":
      return "Excellent work";

    case "B":
      return "Good job";

    case "C":
    case "D":
      return "You passed";

    default:
      return "Keep practicing";
  }
};

const createGradeReport = (name, score) => {
  const grade = getLetterGrade(score);

  if (grade === "Invalid Number") {
    return null;
  }

  return {
    name,
    score,
    grade: grade,
    passed: hasPassed(score),
    feedback: getFeedback(grade),
  };
};

console.log(createGradeReport("Ava", 92));
console.log(createGradeReport("Noah", 48));
console.log(createGradeReport("Mina", 75));
console.log(createGradeReport("Sam", 60));
