document.addEventListener("DOMContentLoaded", () => {
  const menuButton = document.getElementById("menuButton");
  const nav = document.getElementById("mainNav");

  if (menuButton && nav) {
    menuButton.addEventListener("click", () => {
      const open = nav.classList.toggle("hidden") === false;
      menuButton.setAttribute("aria-expanded", String(open));
      menuButton.textContent = open ? "×" : "☰";
    });
  }

  const toast = document.getElementById("toast") || document.querySelector(".toast");
  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.remove("translate-y-24", "opacity-0");
    toast.classList.add("translate-y-0", "opacity-100", "show");
    window.setTimeout(() => {
      toast.classList.add("translate-y-24", "opacity-0");
      toast.classList.remove("translate-y-0", "opacity-100", "show");
    }, 3500);
  }

  const bookingForm = document.getElementById("bookingForm");
  const pickup = document.getElementById("pickupDate");
  const dropoff = document.getElementById("dropoffDate");
  if (bookingForm && pickup && dropoff) {
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(today.getDate() + 1);
    const formatDate = date => {
      const year = date.getFullYear();
      const month = String(date.getMonth() + 1).padStart(2, "0");
      const day = String(date.getDate()).padStart(2, "0");
      return `${year}-${month}-${day}`;
    };

    pickup.min = formatDate(today);
    dropoff.min = formatDate(tomorrow);
    pickup.value = formatDate(today);
    dropoff.value = formatDate(tomorrow);

    pickup.addEventListener("change", () => {
      const next = new Date(`${pickup.value}T12:00:00`);
      next.setDate(next.getDate() + 1);
      dropoff.min = formatDate(next);
      if (dropoff.value < dropoff.min) dropoff.value = dropoff.min;
    });

    bookingForm.addEventListener("submit", event => {
      event.preventDefault();
      const location = document.getElementById("location").value.trim();
      showToast(location ? `Searching available cars in ${location}…` : "Please enter a pickup location.");
      if (location) window.setTimeout(() => { window.location.href = "fleet.html"; }, 900);
    });
  }

  document.querySelectorAll(".filter-btn").forEach(button => {
    button.addEventListener("click", () => {
      document.querySelectorAll(".filter-btn").forEach(item => {
        item.classList.remove("border-royal", "bg-royal", "text-white");
        item.classList.add("border-slate-300", "bg-white", "text-royal");
      });
      button.classList.add("border-royal", "bg-royal", "text-white");
      button.classList.remove("border-slate-300", "bg-white", "text-royal");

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