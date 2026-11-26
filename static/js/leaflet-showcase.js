
document.addEventListener("DOMContentLoaded", function () {
  const stage = document.getElementById("leaflet-stage");
  const cards = document.querySelectorAll(".showcase-card");
  const title = document.getElementById("showcase-title");

  if (!stage || !cards.length) {
    console.warn("MedPack showcase: leaflet cards were not found.");
    return;
  }

  // Select a leaflet card when clicked.
  cards.forEach(function (card) {
    card.addEventListener("click", function () {
      cards.forEach(function (item) {
        item.classList.remove("is-selected");
        item.setAttribute("aria-pressed", "false");
      });

      card.classList.add("is-selected");
      card.setAttribute("aria-pressed", "true");
      stage.classList.add("has-selection");

      if (title) {
        title.textContent =
          card.getAttribute("data-title") || "Selected leaflet";
      }
    });
  });

  // Mouse movement gives the leaflets a subtle 3D movement.
  stage.addEventListener("pointermove", function (event) {
    if (event.pointerType === "touch") return;

    const rect = stage.getBoundingClientRect();

    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;

    stage.style.setProperty("--move-x", `${x * 18}px`);
    stage.style.setProperty("--move-y", `${y * 18}px`);
  });

  // Reset the movement when the pointer leaves.
  stage.addEventListener("pointerleave", function () {
    stage.style.setProperty("--move-x", "0px");
    stage.style.setProperty("--move-y", "0px");
  });
});
