// DOM events practice: mouseenter on a heading and click on a button.

const heading = document.getElementById("heading");
const message = document.getElementById("message");
const button = document.getElementById("change-button");

// When the mouse enters the heading, show a greeting in the paragraph.
// (mouseenter does not bubble, so it must be attached to a specific element,
// not to `document`.)
function showGreeting() {
  message.innerText = "Namaste Bachho";
}

// When the button is clicked, change its text and style.
function restyleButton() {
  button.innerText = "PW Skills";
  button.style.color = "red";
  button.style.backgroundColor = "black";
  button.style.padding = "16px";
  button.style.border = "2px solid yellow";
}

heading.addEventListener("mouseenter", showGreeting);
button.addEventListener("click", restyleButton);
