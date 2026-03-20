# Worksheet 4 — Python and Server-Side Scripting

**OCR A-Level Computer Science — Web Development**

---

## What you need to know (OCR specification)

- Server-side scripting runs on the **web server**, not the user's browser.
- The user never sees server-side code — only the HTML response it produces.
- Python can act as a web server using the **Flask** micro-framework.
- The server receives **HTTP requests** from the browser and sends back **HTTP responses**.
- Dynamic content is generated on the server and can change based on user input.

---

## Key vocabulary

| Term | Definition |
|------|-----------|
| **Server-side scripting** | Code that runs on the server, not in the user's browser |
| **Web server** | Software that listens for HTTP requests and sends back responses |
| **Flask** | A lightweight Python web framework |
| **Route** | A URL pattern the server knows how to handle, e.g. `"/"` or `"/greet"` |
| **Request** | A message from the browser asking for a page or submitting data |
| **Response** | The message the server sends back to the browser (usually HTML) |
| **GET** | An HTTP method used to request a page (data in the URL) |
| **POST** | An HTTP method used to send form data to the server (data in the body) |
| **Template** | An HTML file with placeholders that the server fills in before responding |
| **Dynamic content** | Content that changes depending on input — generated at request time |
| **URL** | Uniform Resource Locator — the address of a web resource |

---

## How Flask works

Open `app.py` and read through the comments.

### The basic Flask pattern

```python
from flask import Flask, render_template, request

app = Flask(__name__)        # create the app

@app.route("/")              # define a route
def index():
    return render_template("index.html")  # send a response

if __name__ == "__main__":
    app.run(debug=True)      # start the server
```

### Reading form data

When the user submits the form, Flask makes the data available via `request.form`:

```python
student_name = request.form.get("student_name", "").strip()
```

- `"student_name"` must match the `name` attribute of the HTML input.
- The second argument `""` is the default if the key doesn't exist.
- `.strip()` removes whitespace from the start and end.

### Passing data to a template

```python
return render_template("result.html", student_name=student_name, tip=tip)
```

Inside `result.html`, `{{ student_name }}` is replaced with the actual value.

---

## The request–response cycle

```
Browser                         Python Server (app.py)
  |                                      |
  |--- GET /  (user opens the page) ---->|
  |<-- 200 OK: HTML of index.html -------|
  |                                      |
  |--- POST /greet (user submits form) ->|
  |    (body: student_name=Alex&         |
  |           subject=Computing)         |
  |                                      |
  |                          read form data
  |                          look up revision tip
  |                          render result.html
  |                                      |
  |<-- 200 OK: HTML of result page ------|
  |                                      |
```

---

## Step-by-step tasks

### Task 1 — Add a new revision tip

1. Open `app.py`.
2. Find the `tips` dictionary:
   ```python
   tips = {
       "maths": "Try BBC Bitesize and past papers...",
       ...
   }
   ```
3. Add a new entry for a subject not already listed, e.g.:
   ```python
   "french": "Practice speaking aloud and use language learning apps like Duolingo.",
   ```
4. Save the file — Flask in debug mode will restart automatically.
5. Submit the form with that subject and check that your tip appears.

---

### Task 2 — Change the default tip

1. Find the line:
   ```python
   tip = tips.get(subject_lower, "Keep working hard and ask your teacher for resources!")
   ```
2. Change the default message (the second argument to `.get()`) to something more specific to your class.
3. Test it by entering a subject that isn't in the dictionary.

---

### Task 3 — Add server-side formatting

1. Inside the `greet()` function, after reading `student_name`, capitalise it properly:
   ```python
   student_name = student_name.title()   # "alex smith" -> "Alex Smith"
   ```
2. Save and test — names entered in lowercase should now appear capitalised on the result page.

---

### Task 4 — Trace the route

Answer these questions by reading `app.py`:

1. What HTTP method does the `/` route accept?
2. What HTTP method does the `/greet` route accept?
3. What happens if someone visits `/greet` using a GET request (e.g. just typing the URL)?
4. What two things are checked in server-side validation?
5. What does `render_template()` do with the variables you pass to it?

---

### Task 5 — Add a new route

1. Add a new route to `app.py` for an "About" page:
   ```python
   @app.route("/about")
   def about():
       return render_template("about.html")
   ```
2. Create a new file `templates/about.html` with a heading and a short description of the project.
3. Add a link to `/about` in the header of `index.html`.
4. Start the server, navigate to `http://127.0.0.1:5000/about`, and verify it works.

---

## Extension challenges

- **Add a counter:** Keep track of how many times the form has been submitted by using a Python variable or a simple text file.
- **Log requests:** Add a `print()` statement to the `greet()` function that logs the student name and subject to the terminal each time the form is submitted.
- **Return JSON:** Add a route `/api/tip` that accepts a GET request with a `subject` query parameter and returns a JSON response instead of HTML.  
  Hint: use `from flask import jsonify` and `request.args.get("subject")`.
- **Error handling:** Add a `@app.errorhandler(404)` function that returns a custom 404 page.

---

## Quick recap questions

1. What is the difference between a **GET** request and a **POST** request?
2. What does a **route** do in Flask?
3. Where does server-side code run — on the user's computer or on the server?
4. Why can't the user see the Python code in `app.py`?
5. What is a **web server**?
6. What does `render_template()` do?
7. Why must the server validate data even if JavaScript already validated it in the browser?
