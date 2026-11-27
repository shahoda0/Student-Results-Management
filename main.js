
class Student {

    // Private Fields
    #subject1;
    #subject2;
    #subject3;
    #attendance;

   constructor(name, subject1, subject2, subject3, attendance) {

    if (!name.trim()) {
        throw new Error("Student name cannot be empty");
    }

    this.name = name.trim();

    this.subject1 = subject1;
    this.subject2 = subject2;
    this.subject3 = subject3;
    this.attendance = attendance;

}

    // Setters
    set subject1(value) {
        this.#subject1 = this.validateGrade(value, "Subject 1");
    }

    set subject2(value) {
        this.#subject2 = this.validateGrade(value, "Subject 2");
    }

    set subject3(value) {
        this.#subject3 = this.validateGrade(value, "Subject 3");
    }

    set attendance(value) {
        this.#attendance = this.validateGrade(value, "Attendance");
    }

    // Getters
    get subject1() {
        return this.#subject1;
    }

    get subject2() {
        return this.#subject2;
    }

    get subject3() {
        return this.#subject3;
    }

    get attendance() {
        return this.#attendance;
    }

    // Validation
    validateGrade(value, fieldName) {

        if (value === "" || value === null || value === undefined) {
            throw new Error(fieldName + " cannot be empty");
        }

        const number = Number(value);

        if (!Number.isFinite(number) || number < 0 || number > 100) {
            throw new Error(fieldName + " must be between 0 and 100");
        }

        return number;
    }

    // Calculate Average
calculateAverage() {

    return (this.subject1 + this.subject2 + this.subject3) / 3;

}
}
// Students List
let studentsList = [];
// Get HTML Elements

const studentNameInput = document.getElementById("studentName");

const subject1Input = document.getElementById("subject1");
const subject2Input = document.getElementById("subject2");
const subject3Input = document.getElementById("subject3");

const attendanceInput = document.getElementById("attendance");

const addStudentBtn = document.getElementById("addStudentBtn");

const errorBox = document.getElementById("errorBox");

const studentsListDiv = document.getElementById("studentsList");

const mercyBtn = document.getElementById("mercyBtn");

const mercyReport = document.getElementById("mercyReport");
// Add Student Button
addStudentBtn.addEventListener("click", function() {

    try {

        const name = studentNameInput.value;

        const subject1 = subject1Input.value;
        const subject2 = subject2Input.value;
        const subject3 = subject3Input.value;

        const attendance = attendanceInput.value;

        const student = new Student(name, subject1, subject2, subject3, attendance);

        studentsList.push(student);

        studentsListDiv.innerHTML = studentsList
            .map(student => `<p>${student.name}</p>`)
            .join("");

        // Clear Input Fields
        studentNameInput.value = "";
        subject1Input.value = "";
        subject2Input.value = "";
        subject3Input.value = "";
        attendanceInput.value = "";

        errorBox.classList.add("d-none");

    } catch (error) {

        errorBox.textContent = error.message;
        errorBox.classList.remove("d-none");

    }

});
// Mercy Committee Button
mercyBtn.addEventListener("click", function() {

    const strugglingStudents = studentsList.filter(function(student) {

        const average = student.calculateAverage();

        return average >= 40 && average <= 49;

    });
    const updatedStudents = strugglingStudents.map(function(student) {

    return {
        name: student.name,
        newAverage: student.calculateAverage() + 5
    };

});
const totalAverage = updatedStudents.reduce(function(total, student) {

    return total + student.newAverage;

}, 0);

const generalAverage = updatedStudents.length > 0
    ? totalAverage / updatedStudents.length
    : 0;
    if (updatedStudents.length === 0) {

    mercyReport.innerHTML = `
        <p>No struggling students found.</p>
    `;

} else {

    mercyReport.innerHTML = `
        <h4>Mercy Committee Report</h4>

        <p>Number of struggling students: ${updatedStudents.length}</p>

        <h5>Students:</h5>

        ${updatedStudents.map(student => `
            <p>
                ${student.name} - New Average: ${Number(student.newAverage).toFixed(2)}
            </p>
        `).join("")}

        <h5>General Average After Mercy: ${Number(generalAverage).toFixed(2)}</h5>
    `;

}

    
});