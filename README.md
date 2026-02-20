# restful-api

![Node.js](https://img.shields.io/badge/Node.js-18+-green)
![Express.js](https://img.shields.io/badge/Express.js-Framework-black)
![EJS](https://img.shields.io/badge/EJS-Templating-red)
![REST](https://img.shields.io/badge/API-REST-blue)

A fully functional **RESTful API project** built using **Node.js, Express.js, and EJS**, implementing complete **CRUD operations** following REST architecture principles.

This project demonstrates backend development fundamentals including routing, templating, HTTP methods, and REST conventions.

---

## Live Preview

Run locally:

```
http://localhost:8080/posts
```

---

## Key Features

- Complete RESTful CRUD implementation
- Create, Read, Update, Delete posts
- Clean REST routing structure
- Server-side rendering using EJS
- Method Override support (PUT & DELETE)
- Unique ID generation using UUID
- Organized MVC-like folder structure
- Beginner-friendly and scalable architecture

---

## Tech Stack

**Backend**
- Node.js
- Express.js

**Frontend**
- EJS
- HTML
- CSS

**Utilities**
- Method Override
- UUID

---

## Project Structure

```
restful-api/
│
├── node_modules/
├── public/              # Static files
│
├── views/               # EJS templates
│   ├── index.ejs       # Show all posts
│   ├── new.ejs         # Create post form
│   ├── show.ejs        # View single post
│   └── edit.ejs        # Edit post form
│
├── index.js            # Main server file
├── package.json
├── package-lock.json
└── README.md
```

---

## RESTful Routes Overview

| Method | Route | Purpose |
|------|------|---------|
| GET | /posts | Retrieve all posts |
| GET | /posts/new | Show form to create post |
| POST | /posts | Create a new post |
| GET | /posts/:id | Retrieve specific post |
| GET | /posts/:id/edit | Show edit form |
| PUT | /posts/:id | Update existing post |
| DELETE | /posts/:id | Delete post |

---

## REST Architecture Explanation

This project follows standard REST conventions:

- GET → Fetch resources
- POST → Create resources
- PUT → Update resources
- DELETE → Remove resources

Since HTML forms do not support PUT and DELETE, **method-override** is used:

Example:

```
<form method="POST" action="/posts/<%= post.id %>?_method=PUT">
```

---

## Installation and Setup

### 1. Clone repository

```
git clone https://github.com/garv0716/restful-api.git
```

### 2. Navigate to project

```
cd restful-api
```

### 3. Install dependencies

```
npm install
```

### 4. Start server

```
node index.js
```

or using nodemon:

```
nodemon index.js
```

---

## How It Works

Workflow:

```
Create Post → View Posts → Edit Post → Update Post → Delete Post
```

Express handles routing, EJS renders UI, and data is stored temporarily in memory.

---

## Learning Outcomes

This project helps in learning:

- RESTful API design
- Express.js routing
- CRUD operations
- Server-side rendering
- Backend architecture fundamentals
- MVC pattern basics

---

## Future Improvements

- Integrate MongoDB database
- Add user authentication
- Add validation and error handling
- Convert to JSON REST API
- Deploy using Render / Railway / AWS

---

## Author

Garv Gupta  

GitHub:  
https://github.com/garv0716/restful-api
