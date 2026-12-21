
# 🎓 Student Record Explorer

### JavaScript Experiment Lab

A modern, colourful, light-themed web application for managing student academic records using HTML, CSS and JavaScript.

---

## 📌 Project Overview

Student Record Explorer is a browser-based student management application. It allows users to add, view, search and delete student records. It also calculates student grades, average marks and highest marks.

The application demonstrates five important JavaScript concepts: Functions, Arrays, Strings, Objects and File Handling.

---

## 🎯 Aim

To design and develop a Student Record Explorer application using JavaScript and demonstrate practical implementation of JavaScript functions, arrays, strings, objects and file handling.

---

## ✨ Features

- ➕ Add new student details.
- 📋 Display all student records.
- 🔢 Automatic serial number arrangement.
- 🔍 Search students by name or subject.
- 🗑️ Delete student records.
- 📊 Calculate total number of students.
- 📈 Calculate average marks.
- 🏆 Find the highest mark.
- 🎓 Automatically calculate student grades.
- 📥 Import student records using JSON files.
- 📤 Export student records as JSON files.
- 🔄 Reset sample student data.
- 📱 Responsive design for mobile and desktop.
- 🎨 Modern multi-colour light theme.

---

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Website structure |
| CSS3 | Styling and layout |
| JavaScript | Application functionality |
| JSON | Student data import and export |
| File API | Reading uploaded files |
| Blob API | Creating downloadable files |

---

## 📂 Project Structure

```text
javascript-experiment-lab/
│
├── index.html
│
├── style.css
│
├── script.js
│
└── README.md
```

---

## 📚 JavaScript Concepts Implemented

### 1. Functions

Functions are used to perform reusable operations.

Examples:
- getGrade()
- calculateAverage()
- findHighestMark()
- displayStudents()
- updateStatistics()

### 2. Arrays

Arrays are used to store multiple student records.

Methods implemented:
- push()
- map()
- filter()
- forEach()
- reduce()

### 3. Strings

String methods are used for searching and processing student information.

Methods implemented:
- trim()
- toLowerCase()
- includes()

### 4. Objects

Objects are used to store individual student details.

Example:

```javascript
const student = {
    id: 1,
    name: "Asha",
    subject: "Computer Science",
    mark: 92
};
```

### 5. File Handling

JavaScript File APIs are used to import and export student records.

Methods and APIs implemented:
- JSON.stringify()
- JSON.parse()
- Blob()
- URL.createObjectURL()
- file.text()

---

## 🖥️ Application Modules

### Student Management
Users can add, view and delete student information.

### Search Module
Users can search student records using student names or subjects.

### Grade Calculation
Grades are calculated automatically based on student marks.

| Marks | Grade |
|---|---|
| 90–100 | A+ |
| 80–89 | A |
| 70–79 | B |
| 60–69 | C |
| 50–59 | D |
| Below 50 | Needs Practice |

### Statistics Module
The dashboard displays:
- Total students
- Average marks
- Highest marks

### JSON File Management
Users can download student records as JSON and upload previously exported JSON files.

---

## 🚀 How to Run the Project

1. Download or clone the project repository.
2. Open the project folder in Visual Studio Code.
3. Make sure all four files are present.
4. Open `index.html` in Google Chrome.
5. Add student details using the form.
6. Test search, delete and statistics features.
7. Test JSON import and export functionality.

**No additional libraries or server installation are required.**

---

## 🧪 Sample Student Records

| S.No | Student Name | Subject | Marks | Grade |
|---|---|---|---|---|
| 1 | Asha | Computer Science | 92 | A+ |
| 2 | Ravi | Mathematics | 84 | A |
| 3 | Priya | Java | 95 | A+ |
| 4 | Kumar | Physics | 76 | B |

---

## 🎨 User Interface

The application uses a modern multi-colour light theme with:

- Soft lavender background.
- Blue, purple and green statistics cards.
- Colourful action buttons.
- Pastel table rows.
- Responsive layout.

---

## 🌐 Deployment

The project can be hosted using GitHub Pages.

Steps:

1. Upload all project files to a GitHub repository.
2. Open repository Settings.
3. Select Pages.
4. Choose Deploy from a branch.
5. Select the `main` branch.
6. Select the root folder.
7. Click Save.

Your published website URL will be:

```text
https://YOUR-USERNAME.github.io/javascript-experiment-lab/
```

---

## ⚠️ Limitations

- Student records are stored in browser memory.
- Records reset to sample data when the page is refreshed.
- There is no database or user authentication.
- JSON files are used for manual data backup and restoration.

---

## 🔮 Future Enhancements

- Add edit student functionality.
- Store records permanently using localStorage.
- Add student sorting by marks.
- Generate student performance reports.
- Export student data as CSV.
- Add subject-wise statistics.
- Add dark mode.

---

## 🎓 Learning Outcomes

Through this experiment, we learn how to:

- Create interactive web applications.
- Use JavaScript functions and arrays.
- Work with objects and strings.
- Manipulate HTML elements using the DOM.
- Handle JSON data and browser files.
- Validate user input.
- Design responsive web interfaces.

---

## 📝 Conclusion

The Student Record Explorer successfully demonstrates the practical implementation of JavaScript Functions, Arrays, Strings, Objects and File Handling.

It provides a simple and user-friendly platform for managing student academic records and understanding fundamental JavaScript programming concepts.

---

## 👨‍💻 Developed By

**Name:** Sujith S.

**Department:** Computer Science and Engineering

**Project:** JavaScript Experiment Lab

**Application:** Student Record Explorer

---

⭐ If you find this project useful, feel free to explore and improve it!
```

## Save your README file

<box border radius="lg" padding={3} gap={2}>
  <row align="center" gap={2}>
    <icon name="file-text" color="#64748b" size="2xl"/>
    **README.md**
    <spacer/>
    <badge color="success">Ready</badge>
  </row>
  1. Open VS Code.
  2. Right-click your project folder.
  3. Select New File.
  4. Name it `README.md`.
  5. Paste the content above.
  6. Press `Ctrl + S`.
</box>
