function getStudentSummary(student) {
  const name = student.name;
  const age = student.age;
  const list = student.listMonhoc;
  let total = 0;
  let best = list[0];
  let weakest = list[0];
  for (let i = 0; i < list.length; i++) {
    const subject = list[i];
    total += subject.score;
    if (subject.score > best.score) {
      best = subject;
    }

    if (subject.score < weakest.score) {
      weakest = subject;
    }
  }
  const avg = (total / list.length).toFixed(2);
  let rank = "";
  if (avg >= 8.5) {
    rank = "Học sinh giỏi";
  } else if (avg >= 7) {
    rank = "Học sinh khá";
  } else if (avg >= 5) {
    rank = "Học sinh trung bình";
  } else {
    rank = "Học sinh yếu";
  }
  console.log(`${name} is ${age} years old.`);
  console.log(`Average score: ${avg} => ${rank}`);
  console.log(`Best subject: ${best.subject} (${best.score})`);
  console.log(`Weakest subject: ${weakest.subject} (${weakest.score})`);
}
const student = {
  name: "Dev",
  age: 20,
  listMonhoc: [
    { subject: "Math", score: 9 },
    { subject: "English", score: 7.5 },
    { subject: "Physics", score: 6 },
    { subject: "Literature", score: 8.5 }
  ]
};

getStudentSummary(student);
