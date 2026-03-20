// =============================================================================
// static/js/script.js  —  Client-side JavaScript
// =============================================================================
//
// OCR A-Level Computing — Web Development Worked Example
//
// KEY VOCABULARY
// --------------
// JavaScript       : a programming language that runs INSIDE the browser.
//                    It can change the page without contacting the server.
// Client-side      : this code runs on the USER'S computer, not the server.
// DOM              : Document Object Model — the browser's representation of
//                    the HTML page as objects that JavaScript can read/change.
// Event            : something that happens in the browser, e.g. a click,
//                    a key press, or the page finishing loading.
// Event listener   : a function that runs when a specific event occurs.
// Validation       : checking that input is correct BEFORE submitting.
//
// WHY USE JAVASCRIPT HERE?
// ------------------------
// Without JavaScript, the form would still work — the server validates too.
// But JavaScript gives IMMEDIATE feedback:
//   - character counters update as you type
//   - errors appear before the form is submitted
//   - the page does NOT need to reload for these checks
// This is a key advantage of client-side scripting.
// =============================================================================


// =============================================================================
// WAIT FOR THE PAGE TO LOAD
// =============================================================================
// "DOMContentLoaded" fires when the browser has finished parsing the HTML
// and built the DOM.  We wait for this before looking for elements, because
// if the script ran before the HTML was ready, getElementById() would return
// null (element not found).
// =============================================================================
document.addEventListener("DOMContentLoaded", function () {

  // ---------------------------------------------------------------------------
  // GET REFERENCES TO HTML ELEMENTS
  // ---------------------------------------------------------------------------
  // document.getElementById() finds the element with a matching id="" attribute.
  // We store these in variables so we don't have to search the DOM repeatedly.
  // ---------------------------------------------------------------------------

  var nameInput      = document.getElementById("student_name");
  var nameCounter    = document.getElementById("nameCounter");
  var nameError      = document.getElementById("nameError");

  var subjectInput   = document.getElementById("subject");
  var subjectCounter = document.getElementById("subjectCounter");
  var subjectError   = document.getElementById("subjectError");

  var form           = document.getElementById("greetForm");
  var jsMessage      = document.getElementById("jsMessage");

  // Only run the rest of the code if the form is on this page.
  // (result.html doesn't have these elements, so we guard against null.)
  if (!form) return;


  // ---------------------------------------------------------------------------
  // CHARACTER COUNTERS
  // ---------------------------------------------------------------------------
  // An "input" event fires every time the user changes the value of an <input>.
  // We use it to show how many characters have been typed and how many remain.
  // ---------------------------------------------------------------------------

  // Helper function — updates a counter span for a given input.
  // Functions let us reuse the same logic instead of copying it.
  function updateCounter(inputEl, counterEl, maxLength) {
    var remaining = maxLength - inputEl.value.length;
    // innerText changes the visible text content of an element.
    counterEl.innerText = remaining + " characters remaining";

    // Change colour to red when getting close to the limit.
    if (remaining <= 10) {
      counterEl.style.color = "#d62828";  // red
    } else {
      counterEl.style.color = "";         // reset to stylesheet default
    }
  }

  // Add the event listeners for both inputs.
  nameInput.addEventListener("input", function () {
    updateCounter(nameInput, nameCounter, 50);
    // Clear the error message as soon as the user starts typing again.
    nameError.innerText = "";
  });

  subjectInput.addEventListener("input", function () {
    updateCounter(subjectInput, subjectCounter, 60);
    subjectError.innerText = "";
  });

  // Initialise the counters on page load (in case the browser pre-fills a value).
  updateCounter(nameInput, nameCounter, 50);
  updateCounter(subjectInput, subjectCounter, 60);


  // ---------------------------------------------------------------------------
  // FORM VALIDATION
  // ---------------------------------------------------------------------------
  // The "submit" event fires when the user clicks the submit button.
  // We can call event.preventDefault() to STOP the form sending — useful if
  // we find errors that need fixing first.
  //
  // This is CLIENT-SIDE VALIDATION.
  // Note: the server ALSO validates (see app.py) because a user could bypass
  // this JavaScript check by submitting data directly.
  // ---------------------------------------------------------------------------

  form.addEventListener("submit", function (event) {

    // Assume everything is valid until we find a problem.
    var isValid = true;

    // --- Check: name must not be empty ---
    var trimmedName = nameInput.value.trim();   // .trim() removes leading/trailing spaces
    if (trimmedName === "") {
      nameError.innerText = "Please enter your name.";
      isValid = false;
    }

    // --- Check: name must be at least 2 characters ---
    if (trimmedName.length === 1) {
      nameError.innerText = "Name must be at least 2 characters long.";
      isValid = false;
    }

    // --- Check: subject must not be empty ---
    var trimmedSubject = subjectInput.value.trim();
    if (trimmedSubject === "") {
      subjectError.innerText = "Please enter your favourite subject.";
      isValid = false;
    }

    // If any check failed, stop the form from submitting.
    if (!isValid) {
      // Prevent the browser from sending the form to the server.
      event.preventDefault();
      // Show a summary message below the button.
      jsMessage.innerText = "⚠️ Please fix the errors above before submitting.";
      jsMessage.style.color = "#d62828";
    } else {
      // All checks passed — let the user know the form is being sent.
      // The page will reload with the server's response.
      jsMessage.innerText = "✅ Sending your details to the server…";
      jsMessage.style.color = "#2dc653";
    }
  });


  // ---------------------------------------------------------------------------
  // FOCUS THE FIRST INPUT ON PAGE LOAD
  // ---------------------------------------------------------------------------
  // A small quality-of-life improvement: move the cursor straight to the
  // first text box so the user can start typing immediately.
  // .focus() is a built-in DOM method.
  // ---------------------------------------------------------------------------
  nameInput.focus();

});  // end DOMContentLoaded
