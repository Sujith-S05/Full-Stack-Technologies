

<div align="center">

# 🎓 Student Record Explorer

### ⚡ JavaScript Experiment Lab

<img src="https://capsule-render.vercel.app/api?type=rounded&color=0:4776E6,50:8E54E9,100:36D1DC&height=180&section=header&text=STUDENT%20RECORD%20EXPLORER&fontSize=30&fontColor=ffffff&animation=fadeIn&fontAlignY=45&desc=Manage%20%7C%20Analyze%20%7C%20Explore&descAlignY=70&descSize=16" width="100%"/>

**A modern, colourful, light-themed web application for managing student academic records using HTML, CSS and JavaScript.**

<br/>

<a href="https://sujith-s05.github.io/javascript-experiment-lab/">
  <img src="https://img.shields.io/badge/🌐_LIVE_DEMO-Visit_Application-6C5CE7?style=for-the-badge&logoColor=white" alt="Live Demo"/>
</a>

<a href="https://github.com/Sujith-S05/Full-Stack-Technologies/tree/main/javascript-experiment-lab">
  <img src="https://img.shields.io/badge/💻_SOURCE_CODE-View_on_GitHub-24292F?style=for-the-badge&logo=github" alt="Source Code"/>
</a>

<br/><br/>

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![JSON](https://img.shields.io/badge/JSON-000000?style=flat-square&logo=json&logoColor=white)
![GitHub Pages](https://img.shields.io/badge/Hosted_on-GitHub_Pages-222222?style=flat-square&logo=githubpages)

</div>

---

## 🌟 Project Overview

**Student Record Explorer** is a browser-based student management application developed as part of the JavaScript Experiment Lab.

It allows users to add, view, search and delete student records while automatically calculating grades, average marks and highest marks.

This application demonstrates five important JavaScript concepts:

- Functions
- Arrays
- Strings
- Objects
- File Handling

## 🎯 Aim

To design and develop a Student Record Explorer application using JavaScript and demonstrate the practical implementation of JavaScript functions, arrays, strings, objects and file handling.

---

## ✨ Key Features

<details open>
<summary><b>📋 Student Management</b></summary>

- ➕ Add new student details.
- 📋 Display all student records.
- 🔢 Automatic serial number arrangement.
- 🔍 Search students by name or subject.
- 🗑️ Delete student records.

</details>

<details open>
<summary><b>📊 Academic Analytics</b></summary>

- 📈 Calculate average marks.
- 🏆 Find the highest mark.
- 🎓 Automatically calculate student grades.
- 🔢 Calculate total number of students.

</details>

<details open>
<summary><b>📁 Data Management</b></summary>

- 📥 Import student records using JSON files.
- 📤 Export student records as JSON files.
- 🔄 Reset sample student data.

</details>

<details open>
<summary><b>🎨 User Experience</b></summary>

- 📱 Responsive design for mobile and desktop.
- 🌈 Modern multi-colour light theme.
- ✨ Colourful dashboard and action buttons.
- 📑 Clean and user-friendly interface.

</details>

---

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| 🌐 HTML5 | Website structure |
| 🎨 CSS3 | Styling and layout |
| ⚡ JavaScript | Application functionality |
| 📄 JSON | Student data import and export |
| 📁 File API | Reading uploaded files |
| 📦 Blob API | Creating downloadable files |

---

## 📂 Project Structure

```text
javascript-experiment-lab/
│
├── 📄 index.html
├── 🎨 style.css
├── ⚡ script.js
└── 📘 Readme.md
```

---

## 🧠 JavaScript Concepts Implemented

### 1. ⚙️ Functions

Functions are used to perform reusable operations and organize application logic.

**Examples:**

- `getGrade()`
- `calculateAverage()`
- `findHighestMark()`
- `displayStudents()`
- `updateStatistics()`

### 2. 📚 Arrays

Arrays are used to store and manage multiple student records.

**Methods implemented:**

`push()` · `map()` · `filter()` · `forEach()` · `reduce()`

### 3. 🔤 Strings

String methods are used for searching and processing student information.

**Methods implemented:**

`trim()` · `toLowerCase()` · `includes()`

### 4. 🧩 Objects

Objects are used to store individual student details.

**Example:**

```javascript
const student = {
    id: 1,
    name: "Asha",
    subject: "Computer Science",
    mark: 92
};
```

### 5. 📁 File Handling

JavaScript File APIs are used to import and export student records.

**Methods and APIs implemented:**

- `JSON.stringify()`
- `JSON.parse()`
- `Blob()`
- `URL.createObjectURL()`
- `file.text()`

---

## 🖥️ Application Modules

### 👨‍🎓 Student Management

Users can add, view and delete student information through an interactive form and student records table.

### 🔍 Search Module

Users can search student records using student names or subjects.

### 🎓 Grade Calculation

Grades are calculated automatically based on student marks.

| Marks | Grade |
|:---:|:---:|
| 90–100 | 🟢 A+ |
| 80–89 | 🟢 A |
| 70–79 | 🔵 B |
| 60–69 | 🟡 C |
| 50–59 | 🟠 D |
| Below 50 | 🔴 Needs Practice |

### 📊 Statistics Module

The dashboard displays:

- Total students
- Average marks
- Highest marks

### 📂 JSON File Management

Users can download student records as JSON files and upload previously exported JSON files to restore records.

---

## 🚀 How to Run the Project

1. Download or clone the project repository.
2. Open the project folder in Visual Studio Code.
3. Make sure all four files are present.
4. Open `index.html` in Google Chrome.
5. Add student details using the form.
6. Test the search, delete and statistics features.
7. Test JSON import and export functionality.

<badge color="success">No additional libraries or server installation required</badge>

---

## 🧪 Sample Student Records

| S.No | Student Name | Subject | Marks | Grade |
|:---:|---|---|:---:|:---:|
| 1 | Asha | Computer Science | 92 | A+ |
| 2 | Ravi | Mathematics | 84 | A |
| 3 | Priya | Java | 95 | A+ |
| 4 | Kumar | Physics | 76 | B |

---

## 🎨 User Interface

The application features a modern multi-colour light theme designed to provide a pleasant user experience.

- 💜 Soft lavender background.
- 🔵 Blue, purple and green statistics cards.
- 🌈 Colourful action buttons.
- 🎨 Pastel table rows.
- 📱 Responsive layout for different screen sizes.

---

## 🌐 Live Deployment

The application is hosted using **GitHub Pages**.

<div align="center">

### 🚀 Try the Application!

<a href="https://sujith-s05.github.io/javascript-experiment-lab/">
  <img src="https://img.shields.io/badge/OPEN_STUDENT_RECORD_EXPLORER-6C5CE7?style=for-the-badge&logo=googlechrome&logoColor=white" alt="Open Live Application"/>
</a>

**[🌐 Visit Live Website](https://sujith-s05.github.io/javascript-experiment-lab/)**

</div>

---

## ⚠️ Limitations

- Student records are stored in browser memory.
- Records reset to sample data when the page is refreshed.
- There is no database or user authentication.
- JSON files are used for manual data backup and restoration.

---

## 🔮 Future Enhancements

- ✏️ Add edit student functionality.
- 💾 Store records permanently using localStorage.
- ↕️ Add student sorting by marks.
- 📊 Generate student performance reports.
- 📄 Export student data as CSV.
- 📚 Add subject-wise statistics.
- 🌙 Introduce dark mode.

---

## 🎓 Learning Outcomes

Through this experiment, I learned how to:

- 🌐 Create interactive web applications.
- ⚡ Use JavaScript functions and arrays.
- 🧩 Work with objects and strings.
- 🔗 Manipulate HTML elements using the DOM.
- 📁 Handle JSON data and browser files.
- ✅ Validate user input.
- 🎨 Design responsive web interfaces.

---

## 📝 Conclusion

The Student Record Explorer successfully demonstrates the practical implementation of JavaScript Functions, Arrays, Strings, Objects and File Handling.

It provides a simple and user-friendly platform for managing student academic records while helping develop a strong understanding of fundamental JavaScript programming concepts.

---

## 👨‍💻 Developed By

<div align="center">

### **Sujith S.**

🎓 Computer Science and Engineering

💻 JavaScript Experiment Lab

🚀 Student Record Explorer

[![GitHub](https://img.shields.io/badge/GitHub-Sujith--S05-181717?style=for-the-badge&logo=github)](https://github.com/Sujith-S05)

[![LinkedIn](https://img.shields.io/badge/LinkedIn-Connect-0A66C2?style=for-the-badge&logo=linkedin)](https://linkedin.com/in/sujith14s)

<br/>

**⭐ If you find this project useful, feel free to explore and improve it!**

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:4776E6,50:8E54E9,100:36D1DC&height=120&section=footer&text=Keep%20Learning%20%7C%20Keep%20Building&fontSize=22&fontColor=ffffff" width="100%"/>

</div>

