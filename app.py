# =============================================================================
# app.py  —  The Python web server
# =============================================================================
#
# OCR A-Level Computing — Web Development Worked Example
#
# KEY VOCABULARY
# --------------
# Server-side scripting : code that runs on the SERVER (this file).
#                         The user never sees this code directly.
# Web server            : a program that listens for requests from browsers
#                         and sends back responses.
# Route                 : a URL pattern that the server knows how to handle,
#                         e.g. "/" maps to the home page.
# Request               : a message sent by the browser asking for a page or
#                         submitting form data.
# Response              : what the server sends back to the browser.
#
# HOW THIS FILE FITS IN
# ---------------------
#   Browser  -->  sends HTTP request  -->  this Python server
#   Browser  <--  sends HTTP response <--  this Python server
#
# We use a micro-framework called Flask to keep things simple.
# Flask handles the low-level networking so we can focus on the logic.
# =============================================================================

from flask import Flask, render_template, request

# Create the Flask application object.
# __name__ tells Flask where to find templates and static files.
app = Flask(__name__)


# =============================================================================
# Route 1: the home page  (GET /  or  GET /index)
# =============================================================================
# The @app.route decorator tells Flask: "when a browser asks for '/',
# run the function below and send its return value back as the response."
#
# methods=["GET"] means this route only accepts GET requests
# (the normal kind — just asking to view a page).
# =============================================================================
@app.route("/", methods=["GET"])
def index():
    # render_template() reads the HTML file from the templates/ folder,
    # fills in any placeholders, and returns the finished HTML string
    # to send back to the browser.
    return render_template("index.html")


# =============================================================================
# Route 2: process the form  (POST /greet)
# =============================================================================
# This route handles the form submission.
# When a user clicks "Submit", the browser sends a POST request to /greet
# containing the form data.
#
# POST is used (instead of GET) when sending data to the server because:
#   - POST data is in the request body, not the URL
#   - It is better suited for changing or processing data
# =============================================================================
@app.route("/greet", methods=["POST"])
def greet():
    # -------------------------------------------------------------------------
    # SERVER-SIDE DATA PROCESSING
    # -------------------------------------------------------------------------
    # request.form is a dictionary of all the values the user typed into
    # the HTML form.  The keys match the "name" attributes in the HTML.
    # For example: <input name="student_name"> gives us request.form["student_name"]
    # -------------------------------------------------------------------------

    # Read the student's name from the form.
    # .strip() removes any accidental spaces at the start or end.
    student_name = request.form.get("student_name", "").strip()

    # Read the student's favourite subject.
    subject = request.form.get("subject", "").strip()

    # -------------------------------------------------------------------------
    # SERVER-SIDE VALIDATION
    # -------------------------------------------------------------------------
    # Even though JavaScript already checked the form in the browser,
    # we ALWAYS validate again on the server.
    # Why?  Because anyone can send a request without using our web page —
    # so we cannot trust that client-side validation actually ran.
    # -------------------------------------------------------------------------
    if not student_name or not subject:
        # If either field is empty, send the user back to the form
        # with an error message passed as a template variable.
        return render_template("index.html", error="Please fill in both fields.")

    # -------------------------------------------------------------------------
    # SERVER-SIDE LOGIC: generate a personalised message
    # This is the kind of thing only the server can do — the browser never
    # sees this Python code, only the finished HTML it produces.
    # -------------------------------------------------------------------------
    subject_lower = subject.lower()

    # Build a tailored tip based on the subject entered.
    # (A real app might look this up in a database.)
    tips = {
        "maths":      "Try BBC Bitesize and past papers — practice is key!",
        "english":    "Read widely and practise writing essays with clear arguments.",
        "biology":    "Draw and label diagrams — it really helps memory.",
        "chemistry":  "Flashcards work well for equations and element symbols.",
        "physics":    "Understand the formulas before memorising them.",
        "history":    "Use the PEEL structure: Point, Evidence, Explain, Link.",
        "geography":  "Case studies are vital — make sure you know specific examples.",
        "computing":  "Code every day, even if it is only a few lines!",
        "computer science": "Code every day, even if it is only a few lines!",
    }

    # Look up the tip, or use a default message if the subject isn't listed.
    tip = tips.get(subject_lower, "Keep working hard and ask your teacher for resources!")

    # -------------------------------------------------------------------------
    # Render the result page, passing variables into the template.
    # Jinja2 (Flask's templating engine) replaces {{ student_name }} and
    # {{ subject }} and {{ tip }} in result.html with these values.
    # -------------------------------------------------------------------------
    return render_template(
        "result.html",
        student_name=student_name,
        subject=subject,
        tip=tip,
    )


# =============================================================================
# Start the server
# =============================================================================
# This block only runs when you execute  python app.py  directly.
# debug=True means Flask will:
#   - automatically restart when you save a change to the code
#   - show helpful error messages in the browser
# IMPORTANT: never use debug=True on a real public website.
# =============================================================================
if __name__ == "__main__":
    print("Starting the web server…")
    print("Open your browser and go to:  http://127.0.0.1:5000")
    print("Press Ctrl+C to stop the server.")
    # debug=True is fine for this LOCAL teaching project because:
    #   - it auto-restarts Flask when you save a code change
    #   - it shows helpful error pages in the browser
    # WARNING: NEVER set debug=True on a publicly accessible server — it
    # allows arbitrary code execution via the interactive debugger.
    app.run(debug=True)  # nosec B201 — intentional for local teaching use only
