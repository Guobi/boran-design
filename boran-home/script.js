// Boran — Home screen: light interactivity
(function () {
  "use strict";

  // --- Bottom tab bar: switch the active tab -------------------------------
  const tabs = document.querySelectorAll(".tab");
  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      tabs.forEach((t) => t.classList.remove("is-active"));
      tab.classList.add("is-active");
      console.log("Tab selected:", tab.dataset.tab);
      // Hook real navigation here, e.g. location.hash = tab.dataset.tab;
    });
  });

  // --- Navigation cards ----------------------------------------------------
  const cards = document.querySelectorAll(".nav-card");
  cards.forEach((card) => {
    card.addEventListener("click", () => {
      const route = card.dataset.route;
      console.log("Open section:", route);
      // Hook real navigation here, e.g. location.hash = route;
    });
  });
})();
