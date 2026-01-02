# PHP AJAX CRUD Interview Project

A **machine-round friendly interview project** demonstrating how to insert data into **multiple tables** using **AJAX**, **file upload**, **Bootstrap modal forms**, and **client + server side validation**.

This project is intentionally kept **simple, clean, and practical**, exactly the kind of setup many companies expect from a **PHP Developer** during interviews.

---

## 🔥 Features

* Bootstrap 5 UI
* Modal-based form (Add / Edit)
* AJAX form submission (no page reload)
* File upload (image)
* Data insertion into **multiple tables**
* Client-side validation (jQuery Validation Plugin)
* Server-side validation (PHP)
* AJAX-based table rendering
* Pagination (LIMIT & OFFSET)
* Clean JSON responses

---

## 🛠️ Tech Stack

### Frontend

* HTML5
* Bootstrap 5
* jQuery 3.7
* jQuery Validation Plugin

### Backend

* Core PHP (Procedural)
* MySQL
* AJAX

---

## 📁 Project Structure

```text
aceavate_tech/
├── index.html           # UI + Bootstrap modal
├── jquery.js            # All jQuery & AJAX logic
├── get_ajax_data.php    # Backend (CRUD + validation)
├── uploads/             # Uploaded images
└── README.md
```

---

## 🗄️ Database Structure

### Table 1: `tbl_family`

| Column | Type         |
| ------ | ------------ |
| id     | INT (PK, AI) |
| father | VARCHAR(100) |
| mother | VARCHAR(100) |

### Table 2: `tbl_children`

| Column   | Type                     |
| -------- | ------------------------ |
| id       | INT (PK, AI)             |
| pid      | INT (FK → tbl_family.id) |
| children | VARCHAR(255)             |
| images   | VARCHAR(255)             |

📌 **Logic:**

* Parent data → `tbl_family`
* Child + image data → `tbl_children`

---

## 🧩 Application Flow

1. User clicks **Add Record**
2. Bootstrap modal opens
3. Client-side validation runs
4. Form submitted via AJAX
5. Server-side validation executes
6. Data inserted into multiple tables
7. File uploaded to `/uploads`
8. Table refreshed using AJAX

---

## ✅ Client-Side Validation

Handled using **jQuery Validation Plugin**.

### Rules Applied

* Required fields
* Min / max length
* Image extension validation
* Image size validation

### Benefits

* Faster user feedback
* Reduced server load
* Better UX

---

## 🔐 Server-Side Validation

Implemented in PHP to ensure **security and data integrity**.

### Validations

* Empty field check
* String length check
* File extension validation
* File size (≤ 2MB)
* Business logic validation (max 2 children)

### JSON Error Response Example

```json
{
  "status": "failed",
  "errors": [
    "Father name is required",
    "File must be less than 2MB"
  ]
}
```

---

## 📤 File Upload Handling

* Allowed types: `jpg, jpeg, png, gif`
* Max size: **2MB**
* Unique file names generated using timestamp
* Files stored in `/uploads` directory

---

## 📄 AJAX Table Rendering

* Records fetched using AJAX
* Pagination implemented using LIMIT & OFFSET
* No page reload

---

## 🧠 Interview Talking Points (Very Important)

You can confidently say:

* "I used AJAX to submit forms without page reload"
* "Client-side validation improves UX, server-side ensures security"
* "I handled file uploads securely with size and extension checks"
* "Data was inserted into multiple tables using proper relationships"
* "Pagination was implemented using SQL LIMIT & OFFSET"

---

## 🚀 How to Run the Project

1. Clone the repository
2. Import database tables
3. Update DB credentials in `get_ajax_data.php`
4. Create `uploads/` folder (writable)
5. Run using XAMPP / WAMP

---

## 👨‍💻 Author

**Dileep Kumar Patel**
PHP Developer

---

⭐ If this repo helped you in interviews, give it a star!