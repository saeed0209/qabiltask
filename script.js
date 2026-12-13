document.addEventListener("DOMContentLoaded", () => {
  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav");

  if (menuButton && nav) {
    menuButton.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(open));
      menuButton.textContent = open ? "×" : "☰";
    });
  }

  const toast = document.querySelector(".toast");
  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    window.setTimeout(() => toast.classList.remove("show"), 3500);
  }

  const bookingForm = document.getElementById("bookingForm");
  const pickup = document.getElementById("pickupDate");
  const dropoff = document.getElementById("dropoffDate");
  if (bookingForm && pickup && dropoff) {
    const today = new Date();
    const tomorrow = new Date(today); tomorrow.setDate(today.getDate() + 1);
    const formatDate = date => date.toISOString().split("T")[0];
    pickup.min = formatDate(today);
    dropoff.min = formatDate(tomorrow);
    pickup.value = formatDate(today);
    dropoff.value = formatDate(tomorrow);

    pickup.addEventListener("change", () => {
      const next = new Date(pickup.value);
      next.setDate(next.getDate() + 1);
      dropoff.min = formatDate(next);
      if (dropoff.value < dropoff.min) dropoff.value = dropoff.min;
    });

    bookingForm.addEventListener("submit", event => {
      event.preventDefault();
      const location = document.getElementById("location").value.trim();
      showToast(location ? `Searching available cars in ${location}…` : "Please enter a pickup location.");
      window.setTimeout(() => { window.location.href = "fleet.html"; }, 900);
    });
  }

  document.querySelectorAll(".filter-btn").forEach(button => {
    button.addEventListener("click", () => {
      document.querySelectorAll(".filter-btn").forEach(item => item.classList.remove("active"));
      button.classList.add("active");
      const filter = button.dataset.filter;
      document.querySelectorAll(".fleet-page-grid .car-card").forEach(card => {
        card.classList.toggle("hidden", filter !== "all" && card.dataset.category !== filter);
      });
    });
  });

  const grid = document.querySelector(".car-grid");
  if (grid) {
    const cards = [...grid.querySelectorAll(".car-card")];
    let offset = 0;
    function rotate(direction) {
      offset = (offset + direction + cards.length) % cards.length;
      cards.forEach((card, index) => {
        card.style.order = String((index - offset + cards.length) % cards.length);
      });
      showToast(direction > 0 ? "Showing the next vehicle" : "Showing the previous vehicle");
    }
    document.querySelector(".arrows .next")?.addEventListener("click", () => rotate(1));
    document.querySelector(".arrows .prev")?.addEventListener("click", () => rotate(-1));
  }
});