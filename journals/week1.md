[← Back to Course Journal](../README.md)

<div align="center">

# Week 01: Foundation on Full Stack Tools & Technologies

![Week](https://img.shields.io/badge/Week-01-blue?style=flat-square)
![Status](https://img.shields.io/badge/Status-Completed-2ea44f?style=flat-square)
![Topic](https://img.shields.io/badge/Focus-Web%20Foundations-orange?style=flat-square)

</div>

---

## Study Experiment Overview

Explored the foundational mechanics of how the web works under the hood — from entering a URL in a browser to receiving, processing, and displaying information from a web server.

This study helped me understand how different web technologies work together to make websites accessible, interactive, and secure.

---

## Core Concepts Covered

### 1. How the Browser Works

A web browser acts as a client that requests, interprets, and displays web resources.

* **Networking:** Sends HTTP/HTTPS requests to servers and downloads HTML, CSS, JavaScript, and media files.
* **Rendering Engine:** Parses HTML into the **DOM** (Document Object Model) and CSS into the **CSSOM**, then combines them to create the Render Tree.
* **JavaScript Engine:** Executes scripts (e.g., V8 in Chrome and SpiderMonkey in Firefox) to handle interactivity and dynamic updates.
* **Browser Engine:** Coordinates the overall process between the user interface, rendering engine, and other browser components.

---

### 2. DNS (Domain Name System)

DNS translates human-readable domain names (like `example.com`) into machine-readable IP addresses.

**Resolution Flow:**

1. Browser checks its local DNS cache and operating system hosts file.
2. Query goes to the **DNS Resolver** (usually provided by an ISP or a public DNS service).
3. Resolver queries **Root Server → TLD Server** (`.com`, `.org`) → **Authoritative Name Server**.
4. The IP address is returned, allowing the browser to establish a connection with the target server.

**Additional Information:**

* DNS reduces the need to remember numerical IP addresses.
* It helps users access websites using simple domain names.
* DNS commonly uses port `53`.

---

### 3. HTTP vs. HTTPS

**HTTP** (HyperText Transfer Protocol) is the stateless request-response protocol used to transfer data between clients and servers. **HTTPS** adds security using TLS encryption.

| Feature | HTTP | HTTPS |
| :--- | :--- | :--- |
| **Security** | Not encrypted by itself | Encrypted via TLS |
| **Default Port** | `80` | `443` |
| **Certificates** | Not required | Requires TLS certificate |
| **Use Case** | Basic web communication | Secure websites, logins, payments, APIs |

<details>
<summary><b>Common HTTP Methods & Status Codes</b></summary>

**HTTP Methods:**

* `GET` – Retrieve data.
* `POST` – Send or create data.
* `PUT` – Replace existing data.
* `