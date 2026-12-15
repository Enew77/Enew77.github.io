// 2SKIP site scripts.
// Everything is wrapped in an IIFE (Immediately Invoked Function Expression)
// so the variables stay private and can't clash with other scripts.
(function () {
  "use strict";

  // ==========================================================
  // 1. BACK-TO-TOP BUTTON (every page)
  // ==========================================================
  var topButton = document.createElement("button");
  topButton.type = "button";
  topButton.className = "back-to-top";
  topButton.textContent = "Top";
  topButton.setAttribute("aria-label", "Back to top");
  document.body.appendChild(topButton);

  // Show the button once the page is scrolled down 300px
  window.addEventListener("scroll", function () {
    if (window.scrollY > 300) {
      topButton.classList.add("show");
    } else {
      topButton.classList.remove("show");
    }
  });

  topButton.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // ==========================================================
  // 2. GALLERY LIGHTBOX (only runs on the gallery page)
  // Clicking a photo opens it full size on top of the page.
  // If JavaScript is off, the links still open the full image.
  // ==========================================================
  var items = document.querySelectorAll(".gallery-item");
  if (items.length === 0) {
    return; // not the gallery page, nothing more to do
  }

  var current = 0;         // index of the photo being shown
  var lastFocused = null;  // remembers which thumbnail opened the lightbox
  var touchStartX = 0;

  // Build the lightbox once and keep it hidden until needed
  var box = document.createElement("div");
  box.className = "lightbox";
  box.setAttribute("role", "dialog");
  box.setAttribute("aria-modal", "true");
  box.setAttribute("aria-label", "Photo viewer");

  var bigImage = document.createElement("img");
  var caption = document.createElement("p");
  caption.className = "lightbox-caption";

  var closeBtn = makeButton("lightbox-btn lightbox-close", "\u00D7", "Close photo");
  var prevBtn = makeButton("lightbox-btn lightbox-prev", "\u2039", "Previous photo");
  var nextBtn = makeButton("lightbox-btn lightbox-next", "\u203A", "Next photo");

  box.appendChild(closeBtn);
  box.appendChild(prevBtn);
  box.appendChild(bigImage);
  box.appendChild(caption);
  box.appendChild(nextBtn);
  document.body.appendChild(box);

  function makeButton(className, label, ariaLabel) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = className;
    b.textContent = label;
    b.setAttribute("aria-label", ariaLabel);
    return b;
  }

  function show(index) {
    // Wrap around at either end of the gallery
    current = (index + items.length) % items.length;
    var link = items[current];
    var thumb = link.querySelector("img");
    var label = link.querySelector(".caption");
    bigImage.src = link.getAttribute("href");
    bigImage.alt = thumb.alt;
    caption.textContent = label ? label.textContent.trim() : "";
  }

  function openBox(index) {
    lastFocused = document.activeElement;
    show(index);
    box.classList.add("open");
    document.body.classList.add("no-scroll");
    closeBtn.focus();
  }

  function closeBox() {
    box.classList.remove("open");
    document.body.classList.remove("no-scroll");
    if (lastFocused) {
      lastFocused.focus();
    }
  }

  // Open when a thumbnail is clicked (preventDefault stops the browser
  // from navigating away to the raw image file)
  items.forEach(function (link, index) {
    link.addEventListener("click", function (event) {
      event.preventDefault();
      openBox(index);
    });
  });

  closeBtn.addEventListener("click", closeBox);
  prevBtn.addEventListener("click", function () { show(current - 1); });
  nextBtn.addEventListener("click", function () { show(current + 1); });

  // Clicking the dark background closes it too
  box.addEventListener("click", function (event) {
    if (event.target === box) {
      closeBox();
    }
  });

  // Keyboard: Esc closes, arrow keys move between photos
  document.addEventListener("keydown", function (event) {
    if (!box.classList.contains("open")) {
      return;
    }
    if (event.key === "Escape") {
      closeBox();
    } else if (event.key === "ArrowLeft") {
      show(current - 1);
    } else if (event.key === "ArrowRight") {
      show(current + 1);
    }
  });

  // Swipe left/right on phones
  box.addEventListener("touchstart", function (event) {
    touchStartX = event.changedTouches[0].clientX;
  });

  box.addEventListener("touchend", function (event) {
    var distance = event.changedTouches[0].clientX - touchStartX;
    if (Math.abs(distance) > 50) {
      show(distance > 0 ? current - 1 : current + 1);
    }
  });
})();
