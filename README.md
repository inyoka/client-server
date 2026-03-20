# Web Development Worked Example — OCR A-Level Computer Science

A complete, beginner-friendly project showing how **HTML**, **CSS**, **JavaScript**, and **Python** work together to create a web application.

Designed for OCR A-Level Computer Science students exploring **client-side** and **server-side** scripting for the first time.

---

## What you will learn

| Technology | Role | Where it runs |
|-----------|------|--------------|
| **HTML** | Structure and content of the page | Browser (client-side) |
| **CSS** | Colours, fonts, and layout | Browser (client-side) |
| **JavaScript** | Interactive behaviour, form validation | Browser (client-side) |
| **Python (Flask)** | Web server, form processing, dynamic responses | Server (server-side) |

The worked example is a **Revision Helper** — a simple web form where a student enters their name and favourite subject, and the Python server responds with a personalised revision tip.

---

## Project structure

```
client-server/
├── app.py                  ← Python web server (Flask)
├── requirements.txt        ← Python packages needed
├── README.md               ← This file
│
├── templates/              ← HTML pages (rendered by Flask)
│   ├── index.html          ← Home page with the form
│   └── result.html         ← Result page (server response)
│
├── static/                 ← Files served directly to the browser
│   ├── css/
│   │   └── style.css       ← Stylesheet
│   └── js/
│       └── script.js       ← Client-side JavaScript
│
└── worksheets/             ← Teaching materials (Markdown)
    ├── 01_html_basics.md
    ├── 02_css_basics.md
    ├── 03_javascript_basics.md
    ├── 04_python_server.md
    └── 05_student_tasks.md
```

---

## Setup instructions (Windows)

Follow these steps to run the project on your own computer.

### Step 1 — Check Python is installed

Open **Command Prompt** (press `Win + R`, type `cmd`, press Enter) and run:

```
python --version
```

You should see something like `Python 3.11.0`.  
If you get an error, download Python from [python.org](https://www.python.org/downloads/) and install it.  
**Tick "Add Python to PATH"** during installation.

---

### Step 2 — Download the project

Click the green **Code** button at the top of this GitHub page, then choose **Download ZIP**.

---

### Step 3 — Extract the ZIP

Right-click the downloaded ZIP file and choose **Extract All…**  
Choose a folder you can find easily, such as your Desktop or Documents.

---

### Step 4 — Open a terminal in the project folder

1. Open the extracted folder.
2. Click in the address bar at the top of File Explorer.
3. Type `cmd` and press **Enter**.

A Command Prompt window will open already pointing at the project folder.

---

### Step 5 — Install Flask

Run this command:

```
pip install -r requirements.txt
```

This installs Flask (the Python web framework) from the `requirements.txt` file.

---

### Step 6 — Start the web server

Run:

```
python app.py
```

You should see output like:

```
Starting the web server…
Open your browser and go to:  http://127.0.0.1:5000
Press Ctrl+C to stop the server.
```

---

### Step 7 — Open the site in your browser

Open your web browser and go to:

```
http://127.0.0.1:5000
```

You should see the Revision Helper home page.

---

### Stopping the server

Press **Ctrl + C** in the Command Prompt window.

---

## Using the teaching materials

The `worksheets/` folder contains five Markdown teaching sheets:

| File | Topic |
|------|-------|
| `01_html_basics.md` | HTML structure and elements |
| `02_css_basics.md` | CSS styling and the box model |
| `03_javascript_basics.md` | Client-side scripting and events |
| `04_python_server.md` | Server-side scripting with Flask |
| `05_student_tasks.md` | Combined tasks and exam-style questions |

You can read them directly on GitHub, or open them in VS Code or any Markdown viewer.

---

## Quick start for teachers

1. Clone or download this repository.
2. Run `pip install -r requirements.txt` once.
3. Run `python app.py` to start the server.
4. Students open `http://127.0.0.1:5000` in their browsers.
5. Point students to the relevant worksheet for each lesson.
6. Encourage students to read the comments in each source file — they are written for A-Level learners.

---

## Key concepts covered

- `client-side scripting` vs `server-side scripting`
- `HTML`, `CSS`, `JavaScript`, `Python`
- `web server`, `browser`, `request`, `response`
- `form`, `input`, `validation`
- `URL`, `route`
- `static content` vs `dynamic content`

All of these terms are explained in context in the source code comments and the worksheets.

---

## Licence

This project is intended for educational use.  Feel free to use, adapt, and share it with your students.

