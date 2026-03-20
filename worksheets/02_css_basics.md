# Worksheet 2 — CSS Basics

**OCR A-Level Computer Science — Web Development**

---

## What you need to know (OCR specification)

- CSS is used to control the **appearance** of HTML elements.
- CSS rules consist of a **selector**, **property**, and **value**.
- CSS can be applied inline, in a `<style>` block, or in a separate `.css` file (best practice).
- Classes and IDs allow specific elements to be targeted for styling.

---

## Key vocabulary

| Term | Definition |
|------|-----------|
| **CSS** | Cascading Style Sheets — the language that controls how a web page looks |
| **Rule** | A complete CSS instruction: `selector { property: value; }` |
| **Selector** | Identifies which element(s) to style |
| **Property** | The aspect to change, e.g. `color`, `font-size`, `padding` |
| **Value** | The setting for a property, e.g. `red`, `16px`, `bold` |
| **Class** | A reusable label added with `class="name"` in HTML; selected with `.name` in CSS |
| **ID** | A unique label added with `id="name"` in HTML; selected with `#name` in CSS |
| **Box model** | The idea that every element is a box with content, padding, border, and margin |
| **Cascade** | Rules lower in the CSS file (or more specific) override earlier/less specific ones |

---

## How CSS rules work

Open `static/css/style.css` and look for a simple rule like this:

```css
h1 {
  font-size: 1.9rem;
  color: #3a86ff;
}
```

- `h1` is the **selector** — this targets ALL `<h1>` elements.
- `font-size` and `color` are **properties**.
- `1.9rem` and `#3a86ff` are the **values**.
- The whole block `{ ... }` is the **declaration block**.

### Colour formats in CSS

```css
color: red;           /* named colour */
color: #3a86ff;       /* hex code — #RRGGBB (red, green, blue in hex) */
color: rgb(58, 134, 255);  /* rgb() function */
```

---

## Classes vs IDs

### Class (`.name`) — reusable

```css
/* CSS */
.info-box {
  background: white;
  border: 1px solid grey;
}
```

```html
<!-- HTML — apply to MULTIPLE elements -->
<section class="info-box">...</section>
<div class="info-box">...</div>
```

### ID (`#name`) — unique

```css
/* CSS */
#submitBtn {
  background: blue;
}
```

```html
<!-- HTML — use on ONE element only -->
<button id="submitBtn">Submit</button>
```

> **Rule of thumb:** Use classes for styling. Use IDs when JavaScript needs to find a specific element.

---

## Step-by-step tasks

### Task 1 — Change the primary colour

1. Open `static/css/style.css`.
2. At the top, inside `:root { ... }`, find:
   ```css
   --colour-primary: #3a86ff;
   ```
3. Change it to a different colour, e.g. green (`#2dc653`) or red (`#d62828`).
4. Save the file and refresh the browser.
5. Notice how multiple elements change at once — because they all reference `var(--colour-primary)`.

> **Concept:** CSS custom properties (variables) let you define a value once and reuse it everywhere. Changing the variable updates the whole site.

---

### Task 2 — Change the font

1. In `style.css`, find:
   ```css
   --font-body: 'Segoe UI', Arial, sans-serif;
   ```
2. Change it to `Georgia, serif` and refresh.
3. Then try `'Courier New', monospace`.
4. Describe the visual effect of each font choice.

---

### Task 3 — Style a specific element

1. Find the `.info-box` rule in `style.css`.
2. Add a new property to give the box a thicker border:
   ```css
   border-width: 2px;
   ```
3. Then try changing `border-left` to use `--colour-secondary` instead of `--colour-primary`.

---

### Task 4 — Add a hover effect to the info boxes

1. After the `.info-box` rule, add a new rule:
   ```css
   .info-box:hover {
     box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
     transform: translateY(-2px);
     transition: box-shadow 0.2s, transform 0.2s;
   }
   ```
2. Save and hover over an info box in the browser.
3. The `:hover` pseudo-class applies styles only while the mouse is over the element.

---

### Task 5 — Adjust spacing

1. Find the `body` rule and increase `padding` to `0 2rem`.
2. Find `h1` and change `font-size` to `2.5rem`.
3. Experiment with `margin` on paragraphs to increase the vertical space between them.

---

## Extension challenges

- **Add a dark mode:** Use a media query `@media (prefers-color-scheme: dark) { ... }` to change background and text colours when the user's system is in dark mode.
- **Animate the button:** Add a `@keyframes` animation that makes the submit button gently pulse.
- **Responsive layout:** Look at the existing `@media (max-width: 600px)` block. Add more rules to improve the mobile appearance.
- **Custom fonts from Google Fonts:** Add a `<link>` to a Google Fonts stylesheet in the HTML `<head>`, then update `--font-body` in the CSS.

---

## Quick recap questions

1. What does CSS stand for?
2. Write an example CSS rule that turns all paragraph text blue.
3. What is the difference between a **class** selector and an **ID** selector?
4. Why is it better to put CSS in a separate `.css` file rather than inside the HTML?
5. What does `:hover` mean in CSS?
6. What are CSS custom properties (variables) and why are they useful?
