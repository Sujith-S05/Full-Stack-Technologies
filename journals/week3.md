<p align="center">
  <a href="https://YOUR-USERNAME.github.io/javascript-experiment-lab/">
    <img src="https://img.shields.io/badge/🚀_Live_Demo-Open_Website-blue?style=for-the-badge" alt="Live Demo">
  </a>
</p>

# 🎓 Student Record Explorer

## JavaScript Experiment Lab
Week 03: JavaScript Fundamentals & Student Record Explorer

Week Status: In Progress

Overview

Explored JavaScript fundamentals through a practical project called Student Record Explorer as part of the JavaScript Experiment Lab.

The main objective was to understand and implement important JavaScript concepts, including Functions, Arrays, Strings, Objects, and File Handling, by developing a browser-based student record management application.

The project was structured using HTML, CSS, and JavaScript to create an interactive interface for managing student information.

1. JavaScript Fundamentals

Studied the core JavaScript concepts required for developing interactive web applications.

Functions

Functions are reusable blocks of code designed to perform specific tasks.

Implemented functions for:

Calculating student grades.
Calculating average marks.
Finding the highest mark.
Displaying student records.
Updating dashboard statistics.

Example:

javascript
function getGrade(mark) {
    if (mark >= 90) return "A+";
    if (mark >= 80) return "A";
    if (mark >= 70) return "B";
    if (mark >= 60) return "C";
    if (mark >= 50) return "D";
    return "Needs practice";
}

Arrays

Arrays are used to store multiple values in a single variable.

Implemented an array of student objects to maintain student records.

Explored the following array methods:

Method	Purpose
push()	Add a new student
forEach()	Display student records
filter()	Search and filter records
map()	Transform student data
reduce()	Calculate total and average marks
Strings

Strings are used to store and manipulate text data.

Implemented string operations for searching student names and subjects.

Explored:

trim()
toLowerCase()
includes()

These methods allow case-insensitive searching and remove unnecessary spaces.

Objects

Objects store related information using key-value pairs.

Created student objects containing:

javascript
const student = {
    id: 1,
    name: "Asha",
    subject: "Computer Science",
    mark: 92
};


Each student record is represented as an object containing an ID, name, subject, and mark.

File Handling

Explored JSON-based file handling to import and export student records.

Important JavaScript methods and APIs:

JSON.stringify() – Converts JavaScript objects into JSON text.
JSON.parse() – Converts JSON text into JavaScript data.
Blob() – Creates file-like data.
URL.createObjectURL() – Generates a temporary download URL.
File.text() – Reads the contents of an imported file.

These features allow student records to be downloaded and uploaded as JSON files.

2. Student Record Explorer

Developed the concept and implementation of a browser-based student management application.

The application allows users to manage student information through an interactive dashboard.

Main Features
Add new student records.
Display student information in a table.
Search students by name or subject.
Delete existing student records.
Automatically calculate student grades.
Calculate the total number of students.
Calculate average marks.
Find the highest mark.
Export student records as JSON.
Import student records from JSON files.
Validate imported JSON data.
Reset sample student records.
Sample Student Data
ID	Name	Subject	Mark
1	Asha	Computer Science	92
2	Ravi	Mathematics	84
3	Priya	Java	95
4	Kumar	Physics	76
3. Project Structure

Organized the application into four separate files to maintain a clean project structure.

text
javascript-experiment-lab/
│
├── index.html
├── style.css
├── script.js
└── README.md

index.html

Created the main structure of the application.

Implemented:

Application header.
Student statistics dashboard.
Student registration form.
Search input.
Student records table.
JSON import and export controls.
style.css

Designed the user interface using CSS.

Implemented:

Dashboard layouts.
Colours and typography.
Statistics cards.
Form and button styling.
Student table design.
Responsive layout for mobile devices.
script.js

Implemented the main application functionality using JavaScript.

Included:

Student data management.
Functions and array operations.
Search functionality.
Grade calculation.
Dashboard statistics.
Student deletion.
JSON import and export.
Imported data validation.
README.md

Prepared project documentation describing:

Project overview.
Aim and objectives.
Features.
Technologies used.
JavaScript concepts.
Project structure.
Instructions to run the application.
4. Technologies Used
Technology	Purpose
HTML5	Application structure
CSS3	Styling and responsive design
JavaScript	Application functionality
JSON	Student data storage and exchange
Visual Studio Code	Code editor
Google Chrome	Application testing
GitHub	Source code hosting
GitHub Pages	Website deployment
5. Practical Implementation

Worked through the following implementation steps:

Planned the Student Record Explorer application.
Created the project folder in Visual Studio Code.
Created the four project files.
Implemented the HTML structure.
Designed the interface using CSS.
Implemented JavaScript functions and data structures.
Added student management operations.
Implemented search and filtering functionality.
Added automatic grade and statistics calculations.
Implemented JSON file import and export.
Added validation for imported student records.
Prepared the README documentation.
6. GitHub Pages Deployment

Prepared the project structure and documentation for GitHub hosting.

The planned deployment process includes:

Creating a GitHub repository.
Uploading all four project files.
Opening repository Settings.
Navigating to GitHub Pages.
Selecting the main branch and root directory.
Publishing the website using GitHub Pages.

Project Repository: javascript-experiment-lab

Live Website: Student Record Explorer – GitHub Pages

Replace YOUR-USERNAME with your actual GitHub username after creating the repository and deploying the website.

7. Key Takeaways
Understood the fundamentals of JavaScript functions, arrays, strings, and objects.
Learned how to manipulate arrays using push(), forEach(), filter(), map(), and reduce().
Practised string manipulation and searching.
Understood how objects represent structured student information.
Learned JSON parsing and stringification.
Explored browser file handling using Blob and File APIs.
Developed an interactive student record management application.
Understood how HTML, CSS, and JavaScript work together.
Prepared project documentation and explored GitHub Pages deployment.
Conclusion

Week 03 focused on learning JavaScript fundamentals through practical implementation.

The Student Record Explorer project provided an opportunity to apply functions, arrays, strings, objects, and file handling in a real-world application.

By combining HTML, CSS, and JavaScript, an interactive student management dashboard was designed with features for adding, searching, deleting, calculating, importing, and exporting student records.

This session provided a practical foundation for understanding JavaScript and developing interactive frontend applications.

Next Step: Test the complete application, improve student data persistence using localStorage, and publish the project using GitHub Pages.

← Previous: Week 02 • Next: Week 04 →
