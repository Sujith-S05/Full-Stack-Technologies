
/* ======================================
   STUDENT RECORD EXPLORER
   JAVASCRIPT EXPERIMENT LAB
   ====================================== */


// 1. SAMPLE STUDENT DATA

const sampleStudents = [
    {
        id: 1,
        name: "Asha",
        subject: "Computer Science",
        mark: 92
    },
    {
        id: 2,
        name: "Ravi",
        subject: "Mathematics",
        mark: 84
    },
    {
        id: 3,
        name: "Priya",
        subject: "Java",
        mark: 95
    },
    {
        id: 4,
        name: "Kumar",
        subject: "Physics",
        mark: 76
    }
];

let students = sampleStudents.map(student => ({ ...student }));


// 2. HTML ELEMENTS

const studentForm = document.getElementById("studentForm");

const studentName = document.getElementById("studentName");

const studentSubject = document.getElementById("studentSubject");

const studentMark = document.getElementById("studentMark");

const studentTable = document.getElementById("studentTable");

const searchInput = document.getElementById("searchInput");

const totalStudents = document.getElementById("totalStudents");

const averageMarks = document.getElementById("averageMarks");

const highestMark = document.getElementById("highestMark");

const exportButton = document.getElementById("exportButton");

const importFile = document.getElementById("importFile");

const resetButton = document.getElementById("resetButton");

const message = document.getElementById("message");

const emptyMessage = document.getElementById("emptyMessage");


// 3. GRADE CALCULATION

function getGrade(mark) {

    if (mark >= 90) return "A+";
    if (mark >= 80) return "A";
    if (mark >= 70) return "B";
    if (mark >= 60) return "C";
    if (mark >= 50) return "D";

    return "Needs Practice";
}


// 4. CALCULATE AVERAGE

function calculateAverage() {

    if (students.length === 0) {
        return 0;
    }

    const total = students.reduce(
        (sum, student) => sum + student.mark,
        0
    );

    return (total / students.length).toFixed(2);
}


// 5. FIND HIGHEST MARK

function findHighestMark() {

    if (students.length === 0) {
        return 0;
    }

    return Math.max(
        ...students.map(student => student.mark)
    );
}


// 6. DISPLAY MESSAGE

function showMessage(text, type = "success-message") {

    message.textContent = text;

    message.className = "message " + type;
}


// 7. DISPLAY STUDENT RECORDS
// SERIAL NUMBER AUTOMATICALLY ARRANGED

function displayStudents(records = students) {

    studentTable.innerHTML = "";

    records.forEach((student, index) => {

        const row = document.createElement("tr");

        // SERIAL NUMBER
        const serialCell = document.createElement("td");

        serialCell.textContent = index + 1;

        row.appendChild(serialCell);


        // STUDENT NAME
        const nameCell = document.createElement("td");

        nameCell.textContent = student.name;

        row.appendChild(nameCell);


        // SUBJECT
        const subjectCell = document.createElement("td");

        subjectCell.textContent = student.subject;

        row.appendChild(subjectCell);


        // MARKS
        const markCell = document.createElement("td");

        markCell.textContent = student.mark;

        row.appendChild(markCell);


        // GRADE
        const gradeCell = document.createElement("td");

        gradeCell.textContent = getGrade(student.mark);

        gradeCell.classList.add("grade");

        row.appendChild(gradeCell);


        // DELETE BUTTON
        const actionCell = document.createElement("td");

        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";

        deleteButton.className = "delete-btn";

        // Use unique ID internally
        deleteButton.dataset.id = student.id;

        actionCell.appendChild(deleteButton);

        row.appendChild(actionCell);


        // ADD ROW TO TABLE
        studentTable.appendChild(row);

    });


    // EMPTY MESSAGE
    emptyMessage.style.display =
        records.length === 0 ? "block" : "none";


    updateStatistics();
}


// 8. UPDATE STATISTICS

function updateStatistics() {

    totalStudents.textContent = students.length;

    averageMarks.textContent = calculateAverage();

    highestMark.textContent = findHighestMark();
}


// 9. ADD NEW STUDENT

studentForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = studentName.value.trim();

    const subject = studentSubject.value.trim();

    const markValue = studentMark.value.trim();

    const mark = Number(markValue);


    // VALIDATE NAME
    if (name === "") {

        showMessage("Please enter student name.", "error");

        return;
    }


    // VALIDATE SUBJECT
    if (subject === "") {

        showMessage("Please enter student subject.", "error");

        return;
    }


    // VALIDATE MARKS
    if (
        markValue === "" ||
        !Number.isFinite(mark) ||
        mark < 0 ||
        mark > 100
    ) {

        showMessage(
            "Please enter marks between 0 and 100.",
            "error"
        );

        return;
    }


    // CREATE NEW STUDENT
    const newStudent = {

        id: Date.now(),

        name: name,

        subject: subject,

        mark: mark

    };


    // ADD STUDENT TO ARRAY
    students.push(newStudent);


    // CLEAR SEARCH
    searchInput.value = "";


    // DISPLAY UPDATED RECORDS
    displayStudents();


    // RESET FORM
    studentForm.reset();


    showMessage("Student added successfully!");

});


// 10. SEARCH STUDENTS

searchInput.addEventListener("input", function() {

    const query = searchInput.value.trim().toLowerCase();

    const filteredStudents = students.filter(student => {

        return (
            student.name.toLowerCase().includes(query) ||
            student.subject.toLowerCase().includes(query)
        );

    });

    displayStudents(filteredStudents);

});


// 11. DELETE STUDENT

studentTable.addEventListener("click", function(event) {

    if (!event.target.classList.contains("delete-btn")) {
        return;
    }

    const id = Number(event.target.dataset.id);

    students = students.filter(student => student.id !== id);


    // SERIAL NUMBERS AUTOMATICALLY REARRANGE
    displayStudents();

    showMessage("Student deleted successfully!");

});


// 12. EXPORT JSON FILE

exportButton.addEventListener("click", function() {

    const jsonText = JSON.stringify(students, null, 2);

    const blob = new Blob(
        [jsonText],
        { type: "application/json" }
    );

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;

    link.download = "student-records.json";

    document.body.appendChild(link);

    link.click();

    link.remove();

    URL.revokeObjectURL(url);

    showMessage("Student records exported successfully!");

});


// 13. VALIDATE IMPORTED DATA

function validateRecords(records) {

    if (!Array.isArray(records)) {
        return false;
    }

    const ids = new Set();

    return records.every(student => {

        if (
            student === null ||
            typeof student !== "object" ||
            Array.isArray(student)
        ) {
            return false;
        }

        const valid =
            Number.isSafeInteger(student.id) &&
            student.id > 0 &&
            typeof student.name === "string" &&
            student.name.trim() !== "" &&
            typeof student.subject === "string" &&
            student.subject.trim() !== "" &&
            typeof student.mark === "number" &&
            Number.isFinite(student.mark) &&
            student.mark >= 0 &&
            student.mark <= 100 &&
            !ids.has(student.id);

        if (valid) {
            ids.add(student.id);
        }

        return valid;

    });
}


// 14. IMPORT JSON FILE

importFile.addEventListener("change", async function(event) {

    const file = event.target.files[0];

    if (!file) {
        return;
    }

    try {

        const text = await file.text();

        const records = JSON.parse(text);

        if (!validateRecords(records)) {

            throw new Error("Invalid student record format.");

        }


        students = records.map(student => ({

            id: student.id,

            name: student.name.trim(),

            subject: student.subject.trim(),

            mark: student.mark

        }));


        searchInput.value = "";

        displayStudents();

        showMessage("Student records imported successfully!");

    } catch (error) {

        showMessage(
            "Import failed: " + error.message,
            "error"
        );

    } finally {

        importFile.value = "";

    }

});


// 15. RESET SAMPLE DATA

resetButton.addEventListener("click", function() {

    const confirmReset = confirm(
        "Do you want to reset all student records?"
    );

    if (!confirmReset) {
        return;
    }

    students = sampleStudents.map(student => ({ ...student }));

    searchInput.value = "";

    displayStudents();

    showMessage("Sample student records restored!");

});


// 16. INITIAL DISPLAY

displayStudents();
