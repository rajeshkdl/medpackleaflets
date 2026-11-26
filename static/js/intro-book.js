
document.addEventListener("DOMContentLoaded", function () {
  const intro = document.getElementById("book-intro");
  const openButton = document.getElementById("open-site-button");

  if (!intro || !openButton) {
    console.error("MedPack intro: required HTML elements were not found.");
    return;
  }

  // Keep the page behind the intro from scrolling.
  document.body.classList.add("intro-active");

  let isOpening = false;

  openButton.addEventListener("click", function () {
    if (isOpening) return;

    isOpening = true;
    openButton.disabled = true;

    // Start the book-opening animation.
    intro.classList.add("is-opening");

    // Unlock page scrolling.
    document.body.classList.remove("intro-active");

    // Remove the intro after the cover has opened.
    window.setTimeout(function () {
      intro.remove();
    }, 1400);
  });
});
