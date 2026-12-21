# 🚀 Week 03: JavaScript Fundamentals & Student Record Explorer

\<div align="center">

## 💻 JavaScript Experiment Lab



\


\<br>

\<a href="[https://sujith-s05.github.io/javascript-experiment-lab/](https://sujith-s05.github.io/javascript-experiment-lab/)" target="\_blank">
&#x20; \<img src="[https://img.shields.io/badge/🚀\_LIVE_DEMO-CLICK_HERE-2ea44f?style=for-the-badge](https://img.shields.io/badge/🚀_LIVE_DEMO-CLICK_HERE-2ea44f?style=for-the-badge)" alt="Live Demo">
\</a>

\<br>\<br>

**Explore the Student Record Explorer Application**

\</div>

---

## 📌 Overview

Week 03 focused on understanding JavaScript fundamentals and applying them through a practical web development experiment.

Developed a browser-based application called **Student Record Explorer** using HTML, CSS, and JavaScript.

The experiment demonstrates five important JavaScript concepts:

- ⚙️ Functions
- 📦 Arrays
- 🔤 Strings
- 🧩 Objects
- 📂 File Handling

The application allows users to manage student records, search information, calculate academic statistics, and import or export student data using JSON files.

---

## 🎯 1. Experiment Objectives

- Understand the fundamentals of JavaScript.
- Implement functions for reusable operations.
- Store and manipulate student records using arrays.
- Process text using string methods.
- Represent student information using objects.
- Perform JSON file import and export operations.
- Develop an interactive browser-based application.

---

## 🛠️ 2. Technologies Used

| Technology       | Purpose                       |
| ---------------- | ----------------------------- |
| 🌐 HTML5         | Web page structure            |
| 🎨 CSS3          | Styling and responsive design |
| ⚡ JavaScript     | Application functionality     |
| 📄 JSON          | Data storage and exchange     |
| 💻 VS Code       | Code editor                   |
| 🌍 Google Chrome | Application execution         |
| 🐙 GitHub        | Source code hosting           |
| 🚀 GitHub Pages  | Website deployment            |

---

## ⚙️ 3. JavaScript Concepts Implemented

### 3.1 Functions

Functions are reusable blocks of code that perform specific operations.

**Implementation: Grade Calculation**

```javascript
function getGrade(mark) {
    if (mark >= 90) return "A+";
    if (mark >= 80) return "A";
    if (mark >= 70) return "B";
    if (mark >= 60) return "C";
    if (mark >= 50) return "D";

    return "Needs practice";
}
```

**Applications:**

- Calculate student grades.
- Calculate average marks.
- Find the highest mark.
- Update dashboard statistics.

### 3.2 Arrays

Arrays are used to store multiple student records.

```javascript
const students = [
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
    }
];
```

**Array Methods Used**

| Method      | Purpose                     |
| ----------- | --------------------------- |
| `push()`    | Add student records         |
| `forEach()` | Display student records     |
| `filter()`  | Search and filter records   |
| `reduce()`  | Calculate average marks     |
| `map()`     | Process student information |

### 3.3 Strings

String methods are used to search and process student information.

```javascript
const query = searchInput.value.trim().toLowerCase();

const foundStudents = students.filter(student => {
    return (
        student.name.toLowerCase().includes(query) ||
        student.subject.toLowerCase().includes(query)
    );
});
```

**String Methods Used**

- `trim()` – Removes unnecessary spaces.
- `toLowerCase()` – Converts text into lowercase.
- `includes()` – Checks whether text contains a search value.

### 3.4 Objects

Objects store student information in key-value pairs.

```javascript
const student = {
    id: 1,
    name: "Asha",
    subject: "Computer Science",
    mark: 92
};
```

Each student object contains:

- 🆔 Student ID
- 👤 Student Name
- 📚 Subject
- 📊 Marks

### 3.5 File Handling – JSON

JSON is used to store and exchange student information.

**Export JSON**

```javascript
const jsonText = JSON.stringify(students, null, 2);

const blob = new Blob(
    [jsonText],
    { type: "application/json" }
);
```

**Import JSON**

```javascript
const text = await file.text();

const records = JSON.parse(text);
```

**File Handling Features**

- ⬇️ Export student records as JSON.
- ⬆️ Import previously saved JSON files.
- ✅ Validate imported student records.
- ⚠️ Display errors for invalid files.

---

## 🖥️ 4. Student Record Explorer – Project Features

| Feature              | Description                    |
| -------------------- | ------------------------------ |
| ➕ Add Student        | Add new student details        |
| 📋 Display Students  | Display records in a table     |
| 🔍 Search Students   | Search by name or subject      |
| 🗑️ Delete Student   | Remove student records         |
| 🎓 Grade Calculation | Calculate grades automatically |
| 📊 Average Marks     | Calculate average marks        |
| 🏆 Highest Marks     | Identify the highest mark      |
| 📥 Export JSON       | Download student information   |
| 📤 Import JSON       | Upload student records         |
| 🔄 Reset Samples     | Restore sample records         |

---

## 📊 5. Sample Student Records

| ID | Name  | Subject          | Mark | Grade |
| -- | ----- | ---------------- | ---: | ----- |
| 1  | Asha  | Computer Science |   92 | A+    |
| 2  | Ravi  | Mathematics      |   84 | A     |
| 3  | Priya | Java             |   95 | A+    |
| 4  | Kumar | Physics          |   76 | B     |

---

## 📁 6. Project Structure

```text
javascript-experiment-lab/
│
├── 📄 index.html
├── 🎨 style.css
├── ⚡ script.js
└── 📘 README.md
```

| File         | Responsibility           |
| ------------ | ------------------------ |
| `index.html` | Application structure    |
| `style.css`  | Application design       |
| `script.js`  | JavaScript functionality |
| `README.md`  | Project documentation    |

---

## ▶️ 7. How to Run the Project

1. Open the project folder in Visual Studio Code.
2. Create the four project files.
3. Add the HTML, CSS, JavaScript, and README code.
4. Save all files.
5. Open `index.html` in Google Chrome.
6. Test all student management features.
7. Test JSON import and export functionality.

**Note:** This application runs directly in a browser and does not require Node.js, Express.js, or an external database.

---

## 🌍 8. GitHub Repository & Live Deployment

### 🐙 GitHub Repository

Repository: `javascript-experiment-lab`

\<a href="[https://github.com/Sujith-S05/javascript-experiment-lab](https://github.com/Sujith-S05/javascript-experiment-lab)">
&#x20; \<img src="[https://img.shields.io/badge/🐙\_VIEW_GITHUB_REPOSITORY-181717?style=for-the-badge&logo=github](https://img.shields.io/badge/🐙_VIEW_GITHUB_REPOSITORY-181717?style=for-the-badge\&logo=github)" alt="GitHub Repository">
\</a>

### 🚀 Live Website

\<a href="[https://sujith-s05.github.io/javascript-experiment-lab/](https://sujith-s05.github.io/javascript-experiment-lab/)">
&#x20; \<img src="[https://img.shields.io/badge/🚀\_OPEN_LIVE_WEBSITE-2ea44f?style=for-the-badge](https://img.shields.io/badge/🚀_OPEN_LIVE_WEBSITE-2ea44f?style=for-the-badge)" alt="Open Live Website">
\</a>

### GitHub Pages Deployment Steps

1. Create a GitHub repository.
2. Upload all four project files.
3. Navigate to **Settings → Pages**.
4. Select **Deploy from a branch**.
5. Choose the `main` branch.
6. Select the `/(root)` folder.
7. Click **Save**.
8. Wait for deployment and open the published website.

---

## 📚 9. Development Environment Summary

| Tool / Technology | Usage                       |
| ----------------- | --------------------------- |
| HTML5             | Structure                   |
| CSS3              | Styling                     |
| JavaScript        | Logic and functionality     |
| JSON              | Data representation         |
| Blob API          | File creation               |
| File API          | Reading uploaded files      |
| VS Code           | Development                 |
| Chrome            | Testing                     |
| GitHub            | Version control and hosting |
| GitHub Pages      | Live deployment             |

---

## 💡 10. Key Learnings

- ⚙️ Understood JavaScript functions and reusable operations.
- 📦 Learned array creation and manipulation.
- 🔤 Applied string methods for searching and processing text.
- 🧩 Used objects to represent structured student information.
- 📂 Implemented JSON parsing and stringification.
- 📥 Explored browser-based file importing and exporting.
- 🛡️ Implemented data validation and error handling.
- 🖥️ Developed an interactive student management application.
- 🚀 Learned the basics of deploying static websites using GitHub Pages.

---

## 🏁 Conclusion

Week 03 provided practical experience in JavaScript programming through the development of the **Student Record Explorer** application.

The experiment demonstrated how Functions, Arrays, Strings, Objects, and File Handling can work together to create an interactive web application.

By combining HTML, CSS, and JavaScript, a functional student management dashboard was developed with searching, adding, deleting, calculating, and JSON file management capabilities.

This experiment strengthened the understanding of JavaScript fundamentals, DOM manipulation, data processing, and frontend application development.

---

## 🔗 11. References & Learning Resources

- 📘 [MDN – JavaScript Guide](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide)
- 📦 [MDN – JavaScript Array Methods](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array)
- 🔤 [MDN – JavaScript String Methods](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String)
- 🧩 [MDN – JavaScript Objects](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Working_with_objects)
- 📄 [MDN – JSON](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON)
- 📂 [MDN – File API](https://developer.mozilla.org/en-US/docs/Web/API/File_API)
- 📥 [MDN – Blob API](https://developer.mozilla.org/en-US/docs/Web/API/Blob)
- 🚀 [GitHub Pages Documentation](https://docs.github.com/en/pages)

---

\<div align="center">

### 🎯 Keep Learning | Keep Building | Keep Growing 🚀

**JavaScript Experiment Lab – Week 03**

\<br>

\<a href="./week2.md">
&#x20; \<img src="[https://img.shields.io/badge/⬅️\_PREVIOUS-WEEK_02-blue?style=for-the-badge](https://img.shields.io/badge/⬅️_PREVIOUS-WEEK_02-blue?style=for-the-badge)" alt="Previous Week">
\</a>

  

\<a href="./week4.md">   \<img src="[https://img.shields.io/badge/NEXT-WEEK_04-green?style=for-the-badge](https://img.shields.io/badge/NEXT-WEEK_04-green?style=for-the-badge)" alt="Next Week"> \</a>

\</div>
