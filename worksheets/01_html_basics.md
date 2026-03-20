# Worksheet 1 — HTML Basics

**OCR A-Level Computer Science — Web Development**

---

## What you need to know (OCR specification)

- HTML is used to define the **structure** and **content** of a web page.
- A web browser reads HTML and displays it as a formatted page.
- HTML uses **tags** to mark up content — most tags have an opening and a closing form.
- HTML is a **client-side** technology: the browser processes it on the user's device.

---

## Key vocabulary

| Term | Definition |
|------|-----------|
| **HTML** | HyperText Markup Language — the language used to structure web pages |
| **Tag** | An instruction written inside angle brackets, e.g. `<p>` |
| **Element** | An opening tag + content + closing tag, e.g. `<p>Hello</p>` |
| **Attribute** | Extra information inside a tag, e.g. `class="highlight"` |
| **DOCTYPE** | The first line of an HTML file — tells the browser which version of HTML to use |
| **Semantic element** | A tag whose name describes its purpose, e.g. `<header>`, `<main>`, `<footer>` |
| **Form** | An HTML element that collects user input and can send it to a server |
| **Input** | A field inside a form where the user types or selects a value |
| **Static content** | Content that is the same every time — fixed in the HTML file |

---

## What HTML looks like

Open `templates/index.html` in a text editor and look at the structure:

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <title>My Page</title>
  </head>
  <body>
    <h1>Hello World</h1>
    <p>This is a paragraph.</p>
  </body>
</html>
```

- `<html>` wraps the whole document.
- `<head>` contains information **about** the page (title, CSS links — not visible).
- `<body>` contains everything that **appears** on screen.
- `<h1>` is the most important heading. `<h2>`, `<h3>` etc. are sub-headings.
- `<p>` is a paragraph.

---

## The form in this project

Find the `<form>` element in `templates/index.html`.

```html
<form action="/greet" method="post" id="greetForm">
```

| Attribute | Value | What it means |
|-----------|-------|---------------|
| `action` | `/greet` | The URL the form data is sent to when submitted |
| `method` | `post` | How the data is sent (POST keeps data out of the URL) |
| `id` | `greetForm` | A unique label so JavaScript can find this element |

---

## Step-by-step tasks

### Task 1 — Change the page heading

1. Open `templates/index.html`.
2. Find the `<h1>` tag inside `<header>`.
3. Change the text to include your school's name, e.g.:
   ```html
   <h1>🖥️ Web Development — [Your School]</h1>
   ```
4. Save the file, then refresh the page in your browser.
5. You should see the heading change immediately.

> **Tip:** You do not need to restart the server for template changes — just refresh the browser.

---

### Task 2 — Add a new paragraph

1. In `templates/index.html`, find the `<section class="info-box">` that begins with `<h2>📖 What is this page?</h2>`.
2. After the closing `</ul>` tag, add a new paragraph:
   ```html
   <p>This project was built for my OCR A-Level Computer Science course.</p>
   ```
3. Save and refresh your browser.

---

### Task 3 — Add a new list item

1. In the same `<ul>` list in the intro section, add a fifth item:
   ```html
   <li><strong>Flask</strong> — a Python micro-framework that handles HTTP requests.</li>
   ```
2. Save and refresh.

---

### Task 4 — Explore semantic elements

1. Count how many **semantic elements** you can find in `index.html`.
   - Look for: `<header>`, `<main>`, `<footer>`, `<section>`, `<nav>`, `<article>`, `<aside>`.
2. Write down each one and say what content it contains.

---

### Task 5 — Add an image

1. Find or download a small image (e.g. a computer icon or your school logo).
2. Place the image file inside `static/images/`.
3. Add this `<img>` element somewhere in the body of `index.html`:
   ```html
   <img src="{{ url_for('static', filename='images/my-image.png') }}"
        alt="A description of the image"
        width="150">
   ```
   - Replace `my-image.png` with the actual filename.
   - The `alt` attribute provides a text description (important for accessibility).
4. Save and refresh.

---

## Extension challenges

- **Add a navigation bar:** Create a `<nav>` element inside `<header>` with links to the home page and a hypothetical "About" page.
- **Add a table:** Create an HTML `<table>` that lists the three web technologies (HTML, CSS, JavaScript) and what each one does.
- **Explore forms:** Add a third input to the form that asks for the student's year group. Use `type="number"` and set `min="12"` and `max="13"`.

---

## Quick recap questions

1. What does HTML stand for?
2. What is the difference between a **tag** and an **element**?
3. What does the `action` attribute on a `<form>` do?
4. Why do we use `<h1>` for the main heading rather than just making text large with CSS?
5. What is the difference between **static** and **dynamic** content? Give an example of each from this project.
