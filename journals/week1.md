# 🌐 Week 01: Foundations of Web Communication

\


## 📌 Overview

This week focuses on understanding how the internet and web applications communicate. It introduces the working of browsers, DNS, HTTP, HTTPS, HTTP methods, status codes, JSON and XML.

## 1. How the Web Works

The World Wide Web allows users to access information through websites and web applications.

**Basic working process:**

1. The user enters a website URL in the browser.
2. The browser identifies the website's server.
3. A request is sent to the server.
4. The server processes the request.
5. The server sends a response.
6. The browser displays the webpage.

## 2. DNS (Domain Name System)

DNS stands for Domain Name System.

It converts human-readable domain names into IP addresses that computers use to identify servers.

**Example:**

- Domain name: `www.google.com`
- IP address: An address associated with Google's server.

**Why DNS is important:**

- Makes websites easy to access.
- Avoids remembering IP addresses.
- Helps browsers locate servers.

## 3. HTTP and HTTPS

### HTTP

HTTP stands for Hypertext Transfer Protocol. It is used for communication between a browser and a web server.

### HTTPS

HTTPS stands for Hypertext Transfer Protocol Secure. It provides encrypted communication using TLS.

| HTTP                    | HTTPS                    |
| ----------------------- | ------------------------ |
| Not encrypted by itself | Encrypted communication  |
| Less secure             | More secure              |
| Uses port 80 by default | Uses port 443 by default |

## 4. HTTP Methods

HTTP methods define the action a client wants to perform on a server.

| Method | Purpose               |
| ------ | --------------------- |
| GET    | Retrieve data         |
| POST   | Send or create data   |
| PUT    | Replace existing data |
| PATCH  | Partially update data |
| DELETE | Delete data           |

### Example

```http
GET /users
POST /users
PUT /users/1
PATCH /users/1
DELETE /users/1
```

## 5. HTTP Status Codes

Status codes indicate the result of an HTTP request.

| Code | Meaning               |
| ---- | --------------------- |
| 200  | OK                    |
| 201  | Created               |
| 301  | Moved Permanently     |
| 400  | Bad Request           |
| 401  | Unauthorized          |
| 403  | Forbidden             |
| 404  | Not Found             |
| 500  | Internal Server Error |

\<details> \<summary>Common HTTP Status Code Categories\</summary>

- **1xx – Informational:** Request received.
- **2xx – Success:** Request completed successfully.
- **3xx – Redirection:** Further action is required.
- **4xx – Client Error:** Problem with the request.
- **5xx – Server Error:** Server failed to process the request.

\</details>

## 6. JSON and XML

JSON and XML are data formats used to exchange information between applications.

### JSON (JavaScript Object Notation)

JSON is a lightweight data format that uses key-value pairs.

**Example:**

```json
{
  "name": "Sujith",
  "department": "CSE",
  "year": 2
}
```

### XML (Extensible Markup Language)

XML uses custom tags to store and represent information.

**Example:**

```xml
<student>
  <name>Sujith</name>
  <department>CSE</department>
  <year>2</year>
</student>
```

### JSON vs XML

| JSON                     | XML                                |
| ------------------------ | ---------------------------------- |
| Uses key-value pairs     | Uses tags                          |
| Lightweight              | More verbose                       |
| Easy to read and process | Supports structured markup         |
| Common in REST APIs      | Used in document and data exchange |

## 7. Key Takeaways

- Browsers communicate with web servers.
- DNS converts domain names into IP addresses.
- HTTP and HTTPS are used for web communication.
- HTTP methods define request actions.
- Status codes indicate request results.
- JSON and XML are used for data exchange.

## Conclusion

Understanding web communication is an important foundation of full-stack development. These concepts help developers understand how frontend applications communicate with backend servers and exchange data.

---

[← Back to Course Journal](../README.md) | [Next: Week 02 →](./week2.md)
