let student = {
    name: "Dev",
    age: 20,
    listMonhoc: [
        { subject: "Math", score: 9 },
        { subject: "English", score: 7.5 },
        { subject: "Physics", score: 6 },
        { subject: "Literature", score: 8.5 }
    ]
};

let total = 0;
for (let i = 0; i < student.listMonhoc.length; i++) {
    total += student.listMonhoc[i].score;
}
let avg = +(total / student.listMonhoc.length).toFixed(2);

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

let best = student.listMonhoc[0];
let worst = student.listMonhoc[0];

for (let i = 1; i < student.listMonhoc.length; i++) {
    let subject = student.listMonhoc[i];
    if (subject.score > best.score) {
        best = subject;
    }
    if (subject.score < worst.score) {
        worst = subject;
    }
}

console.log(`${student.name} is ${student.age} years old.`);
console.log(`Average score: ${avg} ➜ ${rank}`);
console.log(`Best subject: ${best.subject} (${best.score})`);
console.log(`Weakest subject: ${worst.subject} (${worst.score})`);
