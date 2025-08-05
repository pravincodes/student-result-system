function fetchResult() {
  const rollNo = document.getElementById("rollInput").value.trim();
  fetch(`/getResult?roll_no=${rollNo}`)
    .then(res => res.json())
    .then(data => {
      const resultDiv = document.getElementById("resultDisplay");
      if (data.length === 0 || !data.student) {
        resultDiv.innerHTML = `<p style="color:red;">No student found with Roll No: ${rollNo}</p>`;
        return;
      }

      const student = data.student;
      const marks = data.marks;

      let resultHTML = `<h3>${student.name} (Roll No: ${student.roll_no})</h3>`;
      resultHTML += `<p><strong>Class:</strong> ${student.class}</p><ul>`;
      let total = 0;
      marks.forEach(m => {
        resultHTML += `<li>${m.subject}: ${m.marks}</li>`;
        total += m.marks;
      });
      const percentage = (total / (marks.length * 100)) * 100;
      resultHTML += `</ul><p><strong>Total:</strong> ${total}</p>`;
      resultHTML += `<p><strong>Percentage:</strong> ${percentage.toFixed(2)}%</p>`;
      resultHTML += `<p><strong>Grade:</strong> ${getGrade(percentage)}</p>`;

      resultDiv.innerHTML = resultHTML;
    });
}

function getGrade(percentage) {
  if (percentage >= 90) return "A+";
  if (percentage >= 80) return "A";
  if (percentage >= 70) return "B";
  if (percentage >= 60) return "C";
  return "D";
}
