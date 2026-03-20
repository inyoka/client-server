# Worksheet 5 — Student Tasks: Putting It All Together

**OCR A-Level Computer Science — Web Development**

---

## Overview

This worksheet combines everything from Worksheets 1–4.  
Work through the tasks in order — each one builds on the last.

You will:
- Make changes to all four layers: HTML, CSS, JavaScript, and Python
- Identify which changes are client-side and which are server-side
- Trace how data travels from the browser to the server and back

---

## Before you start

Make sure the project is running:

```
python app.py
```

Open `http://127.0.0.1:5000` in your browser.

---

## Task A — Identify client-side vs server-side

Read through each file and complete this table.  
For each feature, write **client-side** or **server-side** and give the file and line numbers.

| Feature | Client / Server | File | Approx. line(s) |
|---------|----------------|------|-----------------|
| Character counter updates as you type | | | |
| Form prevents submission if name is empty | | | |
| Python reads the submitted name | | | |
| Python selects a revision tip | | | |
| CSS colours the headings blue | | | |
| HTML creates the `<form>` structure | | | |
| Flask fills `{{ student_name }}` into the result page | | | |

---

## Task B — Follow the data

Submit the form with:
- **Name:** `Taylor`
- **Subject:** `Biology`

Then answer these questions:

1. What URL does the browser send the POST request to?
2. In `app.py`, which variable stores the value `"Taylor"`?
3. Which variable stores the value `"Biology"`?
4. What tip is selected for Biology?
5. Which template is used to build the response page?
6. In `result.html`, what placeholder is replaced with `"Taylor"`?

---

## Task C — Full-stack change

Make each of the following changes.  After each one, state whether it is a **client-side** or **server-side** change, and explain why.

### C1 — New form field

Add a "Year group" input to the form:

1. In `templates/index.html`, add inside the `<form>`:
   ```html
   <div class="form-group">
     <label for="year_group">Your year group:</label>
     <input type="number" id="year_group" name="year_group" min="12" max="13" placeholder="12 or 13">
     <span id="yearError" class="field-error"></span>
   </div>
   ```

2. In `static/js/script.js`, add validation for the year group inside the submit event listener:
   ```javascript
   var yearGroup = document.getElementById("year_group");
   var yearError = document.getElementById("yearError");
   if (yearGroup) {
     var yr = parseInt(yearGroup.value, 10);
     if (isNaN(yr) || yr < 12 || yr > 13) {
       yearError.innerText = "Please enter 12 or 13.";
       isValid = false;
     }
   }
   ```

3. In `app.py`, read the new field inside `greet()`:
   ```python
   year_group = request.form.get("year_group", "").strip()
   ```

4. Pass it to the template:
   ```python
   return render_template(
       "result.html",
       student_name=student_name,
       subject=subject,
       tip=tip,
       year_group=year_group,
   )
   ```

5. In `templates/result.html`, display it:
   ```html
   <p>Year group: <strong>{{ year_group }}</strong></p>
   ```

6. Test the whole flow.

> **Reflection:** Which parts of step 2 are client-side? Which parts of steps 3–5 are server-side?

---

### C2 — Customise the colour scheme

1. In `static/css/style.css`, change `--colour-primary` and `--colour-secondary` to colours that match your school or a theme you prefer.
2. State what type of change this is (client-side / server-side) and why.

---

### C3 — Personalise the Python logic

1. In `app.py`, add at least **three** new subjects to the `tips` dictionary.
2. Change the default tip to be more encouraging.
3. State what type of change this is and why.

---

## Task D — Break it (safely!) and fix it

Try each of these deliberately broken changes, observe what happens, then fix it.

| Break | Expected result | Fix |
|-------|----------------|-----|
| Remove `name="student_name"` from the HTML input | Server receives empty name → error message | Restore the attribute |
| Delete the `if not student_name` check in `app.py` | Empty names are accepted by the server | Restore the check |
| Comment out `event.preventDefault()` in `script.js` | Form submits even when JS says it's invalid | Uncomment it |
| Remove `{% if error %}` block in `index.html` | Server error won't be displayed | Restore the block |

For each row, write down what you observed and what the fix was.

---

## Task E — Exam-style questions

Answer these as you would in an exam:

1. **(2 marks)** State **two** differences between client-side and server-side scripting.

2. **(3 marks)** Describe the sequence of events that occurs when a user submits the revision helper form, starting from the moment they click **Get My Tip**.

3. **(2 marks)** Explain why validation is performed **both** in JavaScript **and** in Python, rather than in just one place.

4. **(2 marks)** State what is meant by a **web server** and give one example of software that can act as a web server.

5. **(1 mark)** What HTTP method does the revision helper form use, and why is this method preferred over GET for sending form data?

6. **(2 marks)** Explain what **dynamic content** means and give one example from this project.

---

## Extension project — Build your own page

Design and build a new page in this project.  Suggestions:

- **Quiz checker:** The user answers a question; Python checks the answer and says correct/incorrect.
- **Word counter:** The user pastes text; JavaScript counts words client-side, Python counts sentences server-side.
- **Colour picker:** The user submits a favourite colour; Python uses it to send back a page with that background colour.

Your page must demonstrate:

- HTML structure (at least a form with two inputs)
- CSS styling (at least three rules specific to your new page)
- JavaScript client-side interaction (at least one event listener)
- Python server-side processing (at least one route with logic)
- Clearly labelled comments throughout

---

## Checklist — What have you covered?

Use this to check your understanding before the exam:

- [ ] I can explain the difference between client-side and server-side scripting
- [ ] I can describe the role of HTML, CSS, JavaScript, and Python in a web project
- [ ] I can trace the path of data from a browser form to a Python server and back
- [ ] I can explain what an HTTP request and response are
- [ ] I know the difference between GET and POST requests
- [ ] I can explain why we validate data on both client and server
- [ ] I understand what a URL and a route are
- [ ] I can explain the difference between static and dynamic content
- [ ] I can modify HTML to add new elements
- [ ] I can modify CSS to change the visual appearance
- [ ] I can modify JavaScript to change client-side behaviour
- [ ] I can modify Python to change server-side logic
