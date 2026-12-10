// IIFE (Immediately Invoked Function Expression):
// The function is defined and called right away, so all variables inside
// stay private and don't pollute the global scope or clash with other scripts.
(function () { "use strict";
  // Strict mode: catches common mistakes by throwing errors
  // (e.g. using a variable that was never declared).
 

  

  // Create a new <button> element in memory (not on the page yet).
  var button = document.createElement("button");

  // Make it a plain button so it never submits a form by accident.
  button.type = "button";

  // Add a CSS class so your stylesheet can position and style it.
  button.className = "back-to-top";

  // The visible text inside the button.
  button.textContent = "Top";

  // Accessible name for screen readers (clearer than just "Top").
  button.setAttribute("aria-label", "Back to top");

  // Insert the button into the page, at the end of <body>.
  document.body.appendChild(button);

  // ----- Show/hide the button based on scroll position -----

  // Run this function every time the user scrolls the window.
  window.addEventListener("scroll", function () {
    // window.scrollY = how many pixels the page has been scrolled vertically.
    if (window.scrollY > 300) {
      // Scrolled down more than 300px: add the "show" class.
      // Your CSS should make the button visible when this class is present.
      button.classList.add("show");
    } else {
      // Near the top of the page: remove the class to hide the button again.
      button.classList.remove("show");
    }
  });

  // ----- Scroll to top when clicked -----

  // Run this function when the user clicks the button.
  button.addEventListener("click", function () {
    // Scroll to the very top of the page (y position 0).
    // behavior: "smooth" animates the scroll instead of jumping instantly.
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
})(); // The trailing () is what actually calls the function immediately.