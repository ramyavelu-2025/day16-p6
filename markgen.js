    function generateReport() {
      const students = [
        { name: "Arun", age: 16, marks: { Math: 80, Science: 75, English: 90 }, absent: false },
        { name: "Priya", age: 15, marks: { Math: 60, Science: 45, English: 70 }, absent: false },
        { name: "Rahul", age: 16, marks: {}, absent: false },  // no marks
        { name: "Sneha", age: 15, marks: { Math: 0, Science: 0, English: 0 }, absent: false }, // failed all
        { name: "Kiran", age: 16, marks: { Math: 50, Science: 65, English: 55 }, absent: true } // absent
      ];

      const subjects = ["Math", "Science", "English"];
      let output = "";

      // 1. for loop to iterate over students
      for (let i = 0; i < students.length; i++) {
        let student = students[i];

        // 6. continue → skip absent students
        if (student.absent) {
          output += `<div class="report">🚫 ${student.name} is absent. Skipping...</div>`;
          continue;
        }

        output += `<div class="report">`;
        output += `<strong>Student:</strong> ${student.name} (Age: ${student.age})<br>`;

        // 4. for...in loop to iterate over student object properties
        for (let key in student) {
          if (key !== "marks" && key !== "absent") {
            output += `🔹 ${key}: ${student[key]}<br>`;
          }
        }

        // 2. while loop to calculate average
        let marks = Object.values(student.marks);
        let total = 0, count = 0;
        let j = 0;
        while (j < marks.length) {
          total += marks[j];
          count++;
          j++;
        }
        let avg = count > 0 ? total / count : 0;

        // 5. for...of loop to iterate over subjects
        output += `<u>Subject Marks:</u><br>`;
        for (let subject of subjects) {
          let mark = student.marks[subject] ?? "N/A";
          output += `📖 ${subject}: ${mark}<br>`;
        }

        // 3. do...while loop → print summary at least once
        let summaryPrinted = false;
        do {
          if (count === 0) {
            output += `<span class="fail">⚠️ No marks available for ${student.name}</span><br>`;
          } else {
            output += `📊 Average: ${avg.toFixed(2)}<br>`;
            output += avg >= 50 
              ? `<span class="pass">✅ Result: Pass</span><br>` 
              : `<span class="fail">❌ Result: Fail</span><br>`;
          }
          summaryPrinted = true;
        } while (!summaryPrinted);

        // 7. break → if student failed ALL subjects
        if (marks.length > 0 && marks.every(m => m === 0)) {
          output += `<span class="fail">🚨 ${student.name} failed ALL subjects. Stopping further processing!</span>`;
          output += `</div>`;
          document.getElementById("output").innerHTML = output;
          break;
        }

        output += `</div>`;
      }

      document.getElementById("output").innerHTML = output;
    }