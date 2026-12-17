const grades = [92, 78, 54, 85, 63, 45];

function getLetterGrade(score) {
  if (score >= 90) return "A";
  if (score >= 80) return "B";
  if (score >= 70) return "C";
  if (score >= 60) return "D";
  return "F";
}

function analyzeGrades(scores) {
  let sum = 0;
  let passedCount = 0;

  for (let i = 0; i < scores.length; i++) {
    const score = scores[i];
    sum += score;

    if (score >= 60) {
      passedCount++;
    }

    console.log(`الدرجة ${score}: التقدير (${getLetterGrade(score)})`);
  }

  const average = sum / scores.length;
  console.log("------------------------");
  console.log(`المعدل العام: ${average.toFixed(2)}`);
  console.log(`عدد الناجحين: ${passedCount} من أصل ${scores.length}`);
}

analyzeGrades(grades);