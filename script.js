const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const filterButtons = document.querySelectorAll(".filter-btn");
const destinationCards = document.querySelectorAll(".destination-card");
const cultureItems = document.querySelectorAll(".culture-item");
const cultureDetail = document.querySelector("#cultureDetail");
const plannerForm = document.querySelector(".planner-form");
const routeResult = document.querySelector("#routeResult");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.addEventListener("click", (event) => {
  if (event.target.matches("a")) {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  }
});

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selected = button.dataset.filter;

    filterButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");

    destinationCards.forEach((card) => {
      const shouldShow = selected === "all" || card.dataset.category === selected;
      card.classList.toggle("is-hidden", !shouldShow);
    });
  });
});

cultureItems.forEach((item) => {
  item.addEventListener("click", () => {
    cultureItems.forEach((button) => button.classList.remove("active"));
    item.classList.add("active");
    cultureDetail.textContent = item.dataset.detail;
  });
});

plannerForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const days = Number(document.querySelector("#daysInput").value);
  const interest = document.querySelector("#interestInput").value;
  const route = getRoute(days, interest);

  routeResult.textContent = route;
});

function getRoute(days, interest) {
  const routes = {
    classic: ["Colombo", "Sigiriya", "Kandy", "Ella", "Galle"],
    beach: ["Negombo", "Galle", "Mirissa", "Tangalle", "Arugam Bay"],
    wildlife: ["Wilpattu", "Sigiriya", "Minneriya", "Ella", "Yala"],
    culture: ["Anuradhapura", "Polonnaruwa", "Sigiriya", "Kandy", "Dambulla"]
  };

  const shortRoutes = {
    classic: ["Colombo", "Sigiriya", "Kandy"],
    beach: ["Negombo", "Galle", "Mirissa"],
    wildlife: ["Wilpattu", "Minneriya", "Yala"],
    culture: ["Anuradhapura", "Sigiriya", "Kandy"]
  };

  const longRoutes = {
    classic: ["Colombo", "Anuradhapura", "Sigiriya", "Kandy", "Ella", "Yala", "Galle"],
    beach: ["Negombo", "Bentota", "Galle", "Mirissa", "Tangalle", "Trincomalee", "Arugam Bay"],
    wildlife: ["Wilpattu", "Minneriya", "Knuckles", "Ella", "Udawalawe", "Yala", "Sinharaja"],
    culture: ["Anuradhapura", "Polonnaruwa", "Sigiriya", "Dambulla", "Kandy", "Galle", "Colombo"]
  };

  if (days <= 5) {
    return shortRoutes[interest].join(" -> ");
  }

  if (days >= 10) {
    return longRoutes[interest].join(" -> ");
  }

  return routes[interest].join(" -> ");
}
