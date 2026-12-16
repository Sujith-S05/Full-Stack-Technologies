[← Back to Course Journal](../README.md)

<div align="center">

# Week 02: Full Stack Environment Setup

![Week](https://img.shields.io/badge/Week-02-blue?style=flat-square)
![Status](https://img.shields.io/badge/Status-Completed-2ea44f?style=flat-square)
![Topic](https://img.shields.io/badge/Focus-Environment%20Setup-orange?style=flat-square)

</div>

---

## Overview

Set up the local development environment required for the full stack development workflow. Explored the installation and configuration of JavaScript runtime environments, backend frameworks, frontend development tools, and database systems.

The main objective was to prepare the computer for developing, testing, and running full stack applications locally.

---

## 1. Node.js

**Node.js** is a JavaScript runtime environment created by **Ryan Dahl** in 2009. It allows developers to execute JavaScript outside the web browser.

### Installation (Windows PowerShell)

```powershell
winget install OpenJS.NodeJS.LTS
```

### Verification (Command Prompt / Terminal)

```bash
node --version
npm --version
```

**Additional Information:**

- Node.js uses the V8 JavaScript engine.
- NPM (Node Package Manager) manages project dependencies.
- Node.js is commonly used for backend development and server-side applications.

Once Node.js is installed, JavaScript programs can be executed locally on the computer.

---

## 2. Express.js

**Express.js** is a lightweight web framework built on top of Node.js. It simplifies the development of backend applications and REST APIs.

### Initialize Node.js & Install Express

Run the following commands in the terminal:

```bash
npm init -y
npm install express
```

### Basic Express Server Example

```javascript
const express = require('express');
const app = express();

app.get('/', (req, res) => {
    res.send('Welcome to Express.js!');
});

app.listen(3000, () => {
    console.log('Server running on port 3000');
});
```

Express helps developers handle HTTP requests, responses, routing, and middleware.

---

## 3. React (with Vite)

**React** is a JavaScript library used to build interactive user interfaces. It allows developers to create reusable UI components.

**Vite** is a modern frontend build tool that provides a fast development server.

### Create a React App

```bash
npm create vite@latest my-react-app -- --template react
```

### Run the Development Server

```bash
cd my-react-app
npm install
npm run dev
```

React will start using the Vite development server.

```text
Local: http://localhost:5173/
```

**Key Features:**

- Component-based architecture.
- Reusable UI elements.
- Virtual DOM.
- Fast development and updates.

---

## 4. Angular

**Angular** is a TypeScript-based frontend framework developed and maintained by Google. It is used to build dynamic and scalable web applications.

### Global Installation

```bash
npm install -g @angular/cli
```

### Verification

```bash
ng version
```

### Create an Angular Project

```bash
ng new my-angular-app
cd my-angular-app
ng serve
```

Angular CLI helps developers create, manage, and run Angular applications.

---

## 5. MongoDB

**MongoDB** is a NoSQL database that stores information in flexible, JSON-like documents called BSON.

It is commonly used in modern full stack applications to store and manage application data.

### Local Server

- Download and install **MongoDB Community Server**.
- Configure the MongoDB service during installation.
- Verify that the MongoDB server is running.
- Connect to the local database using MongoDB Compass.

### MongoDB GUI Options

| Tool | Type | Description |
|---|---|---|
| MongoDB Compass | Desktop GUI | Visual tool to explore and manage databases |
| MongoDB Atlas | Cloud Platform | Managed cloud database service |

### Example MongoDB Document

```json
{
    "name": "Sujith",
    "course": "Computer Science",
    "technology": "Full Stack Development"
}
```

MongoDB provides flexible data storage and works well with Node.js applications.

---

## 6. Development Environment Summary

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| NPM | Package management |
| Express.js | Backend framework |
| React | Frontend library |
| Vite | Frontend build tool |
| Angular | Frontend framework |
| MongoDB | NoSQL database |
| MongoDB Compass | Database management GUI |

---

## Key Takeaways

- Installed and verified Node.js and NPM.
- Learned how to initialize a Node.js project.
- Explored Express.js for backend development.
- Created a React application using Vite.
- Learned Angular CLI installation and project creation.
- Explored MongoDB and database management tools.
- Understood the basic software requirements for full stack development.

---

## Conclusion

Week 02 focused on preparing the local development environment and understanding the tools required for full stack application development.

These tools provide the foundation for building frontend interfaces, developing backend services, managing databases, and connecting different parts of a web application.

**Next Step:** Explore HTML, CSS, JavaScript, and frontend development fundamentals.

---

[← Previous: Week 01](./week1.md) • [Next: Week 03 →](./week3.md)
