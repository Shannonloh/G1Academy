'use strict';

let points_list = {
    "A": 5,
    "B": 4,
    "C": 3,
    "D": 2,
    "E": 1,
    "F": 0
};

let student_subject = {
    "IS4301": {"name":"Agile IT with DevOps","gpa_point":"A"},
    "IS5005": {"name":"Digital Engagement","gpa_point":"A"},
    "CS1101S": {"name":"Programming Methodology","gpa_point":"B"}
};

let gpa_point = 0;
let gpa_iterate = Object.keys(student_subject).length;

const tbody = document.querySelector('#gpaTable tbody');

for (const [courseCode, courseData] of Object.entries(student_subject)) {
    let row = document.createElement('tr');
    row.innerHTML = `
        <td>${courseCode}</td>
        <td>${courseData.name}</td>
        <td>${courseData.gpa_point}</td>
    `;
    tbody.appendChild(row);

    switch(courseData.gpa_point) {
        case "A": gpa_point += points_list.A; break;
        case "B": gpa_point += points_list.B; break;
        case "C": gpa_point += points_list.C; break;
        case "D": gpa_point += points_list.D; break;
        case "E": gpa_point += points_list.E; break;
        case "F": gpa_point += points_list.F; break;
    }
}

let student_gpa = (gpa_point / gpa_iterate).toFixed(2);
document.getElementById('cgpaDisplay').textContent = `CGPA: ${student_gpa}`;