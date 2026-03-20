# Worksheet 3 — JavaScript and Client-Side Scripting

**OCR A-Level Computer Science — Web Development**

---

## What you need to know (OCR specification)

- JavaScript is a programming language that runs **inside the browser** (client-side).
- It can read and modify the HTML page without reloading it (DOM manipulation).
- It responds to **events** such as button clicks, key presses, and form submissions.
- Client-side scripting provides immediate feedback without a server round-trip.
- JavaScript should be used alongside — not instead of — server-side validation.

---

## Key vocabulary

| Term | Definition |
|------|-----------|
| **JavaScript** | A programming language that runs in the browser, enabling interactive web pages |
| **Client-side scripting** | Code executed on the user's own device (in the browser) |
| **DOM** | Document Object Model — the browser's object-based representation of the HTML page |
| **Event** | Something that happens in the browser, e.g. a click, keypress, or page load |
| **Event listener** | A function attached to an element that runs when a specified event occurs |
| **Validation** | Checking that input data is correct and complete before it is processed |
| **Function** | A named, reusable block of code |

---

## How JavaScript connects to HTML

Open `static/js/script.js` and read the top section.

### Finding an element

```javascript
var nameInput = document.getElementById("student_name");
```

`document.getElementById()` searches the DOM for the element with `id="student_name"` and returns it as a JavaScript object. We can then read its value or change its content.

### Listening for an event

```javascript
nameInput.addEventListener("input", function () {
  // this code runs every time the user types in the box
});
```

### Changing page content

```javascript
nameError.innerText = "Please enter your name.";
```

`.innerText` sets the visible text content of any element.

---

## The two kinds of validation in this project

| Type | Where it runs | When it runs | File |
|------|--------------|--------------|------|
| **Client-side** | Browser | Before form is submitted | `static/js/script.js` |
| **Server-side** | Python server | After form is submitted | `app.py` |

Both are needed.  JavaScript gives instant feedback.  Python catches anything that bypasses JavaScript (e.g. a programmer sending a direct request).

---

## Step-by-step tasks

### Task 1 — Change an error message

1. Open `static/js/script.js`.
2. Find the line:
   ```javascript
   nameError.innerText = "Please enter your name.";
   ```
3. Change the message to something friendlier, e.g.:
   ```javascript
   nameError.innerText = "Oops! You forgot to enter your name 😊";
   ```
4. Save, refresh the browser, then click **Get My Tip** without entering anything.
5. You should see your new message appear instantly — no page reload.

---

### Task 2 — Trace the event flow

Read through `script.js` carefully and answer these questions:

1. What event triggers the character counter to update?
2. What event triggers the form validation?
3. What does `event.preventDefault()` do, and when is it called?
4. What happens to `jsMessage` when validation passes vs. when it fails?

---

### Task 3 — Add a minimum subject length check

1. In `script.js`, find the block that checks the subject field:
   ```javascript
   if (trimmedSubject === "") {
     subjectError.innerText = "Please enter your favourite subject.";
     isValid = false;
   }
   ```
2. Add another check **after** this one that requires at least 3 characters:
   ```javascript
   if (trimmedSubject.length > 0 && trimmedSubject.length < 3) {
     subjectError.innerText = "Subject name must be at least 3 characters.";
     isValid = false;
   }
   ```
3. Test it: try submitting with a single-letter subject.

---

### Task 4 — Display a live character count as a percentage

1. In the `updateCounter` function, after setting `counterEl.innerText`, also calculate:
   ```javascript
   var percentUsed = Math.round((inputEl.value.length / maxLength) * 100);
   counterEl.innerText = remaining + " remaining (" + percentUsed + "% used)";
   ```
2. Save and test — the counter should now show a percentage as you type.

---

### Task 5 — Add a real-time name preview

1. After the line `nameError.innerText = "";` inside the name input event listener, add:
   ```javascript
   // Show a live preview below the input
   var preview = document.getElementById("namePreview");
   if (preview) {
     preview.innerText = nameInput.value ? "Hello, " + nameInput.value + "!" : "";
   }
   ```
2. In `templates/index.html`, add a `<p id="namePreview"></p>` element directly below the `<input>` for the name.
3. Save both files and test — you should see a greeting appear as you type.

---

## Extension challenges

- **Prevent numbers in the name field:** Add a check that rejects a name containing digits.  
  Hint: use a regular expression — `var hasNumber = /\d/.test(trimmedName);`
- **Style the error messages from JS:** When `isValid` is false, add a CSS class to the input using `nameInput.classList.add("input-error")`, then write a CSS rule for `.input-error` that gives the border a red colour.
- **Count words instead of characters:** Modify the counter to show the number of words typed.  
  Hint: `inputEl.value.trim().split(/\s+/).length`
- **Disable the button while sending:** After the form passes validation, set `document.getElementById("submitBtn").disabled = true;` to prevent double-submission.

---

## Quick recap questions

1. What is the difference between **client-side** and **server-side** scripting?
2. What is an **event listener**? Give an example of an event used in this project.
3. What does `document.getElementById()` return?
4. Why do we need **both** client-side and server-side validation?
5. What does `event.preventDefault()` do?
6. Why is the `<script>` tag placed at the **end** of the HTML body in `index.html`?
