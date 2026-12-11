# Grade Report Generator

A JavaScript grade report generator built as part of the [roadmap.sh JavaScript Foundations](https://roadmap.sh/projects/js-grade-report-generator) practice projects.

This project converts numeric scores into letter grades, determines whether a student has passed, and generates personalized feedback with a complete grade report.

## Features

- Convert numeric scores into letter grades (A, B, C, D, F).
- Check whether a student has passed or failed.
- Generate feedback based on the assigned grade.
- Validate scores to ensure they are valid numbers between 0 and 100.
- Generate a structured grade report for each student.
- Use reusable helper functions to keep the logic organized.

## Functions

### 1. `getLetterGrade(score)`

Converts a numeric score into a letter grade based on the following grading scale:

| Score Range | Grade |
| ----------- | ----- |
| 90–100      | A     |
| 80–89       | B     |
| 70–79       | C     |
| 60–69       | D     |
| Below 60    | F     |

Returns `"Invalid Number"` if the score is not a finite number or is outside the range of 0–100.

### 2. `hasPassed(score)`

Returns `true` if the score is 60 or higher; otherwise, returns `false`.

### 3. `getFeedback(grade)`

Returns a feedback message based on the letter grade.

| Grade | Feedback        |
| ----- | --------------- |
| A     | Excellent work  |
| B     | Good job        |
| C     | You passed      |
| D     | You passed      |
| F     | Keep practicing |

### 4. `createGradeReport(name, score)`

Combines all helper functions and returns an object containing:

- `name` – Student's name.
- `score` – Numeric score.
- `grade` – Assigned letter grade.
- `passed` – Pass/fail status.
- `feedback` – Feedback message based on the grade.

Returns `null` if the score is invalid.

## Code

```javascript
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
```

## Expected Output

```javascript
{ name: "Ava", score: 92, grade: "A", passed: true, feedback: "Excellent work" }
{ name: "Noah", score: 48, grade: "F", passed: false, feedback: "Keep practicing" }
{ name: "Mina", score: 75, grade: "C", passed: true, feedback: "You passed" }
{ name: "Sam", score: 60, grade: "D", passed: true, feedback: "You passed" }
```

## How to Run

1. Clone the repository.
2. Navigate to the project directory.
3. Run the JavaScript file using Node.js.

```bash
node index.js
```

## Concepts Practiced

- JavaScript Functions
- Conditional Statements (`if/else`)
- Comparison Operators
- Logical Operators
- `Number.isFinite()`
- Input Validation
- Switch Statements
- Objects and Return Values
- Function Composition
- Separation of Responsibilities

## Project Reference

[roadmap.sh - Grade Report Generator](https://roadmap.sh/projects/js-grade-report-generator)

---

**Built with JavaScript**.
