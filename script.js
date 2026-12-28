/* =========================================
   GAURAV G. DHAK — NAVIGATION
========================================= */

document.documentElement.classList.add("js");

const menuButton = document.querySelector(".menu-toggle");
const navigation = document.getElementById("primary-navigation");

function closeMenu() {
  navigation.classList.remove("is-open");

  menuButton.setAttribute("aria-expanded", "false");
  menuButton.setAttribute("aria-label", "Open navigation menu");
}

function toggleMenu() {
  const isOpen = menuButton.getAttribute("aria-expanded") === "true";

  if (isOpen) {
    closeMenu();
  } else {
    navigation.classList.add("is-open");

    menuButton.setAttribute("aria-expanded", "true");
    menuButton.setAttribute("aria-label", "Close navigation menu");
  }
}

menuButton.addEventListener("click", toggleMenu);

/* Close menu after selecting a navigation link */

navigation.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", closeMenu);
});

/* Close menu using Escape */

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeMenu();
    menuButton.focus();
  }
});

/* Close menu when clicking outside */

document.addEventListener("click", (event) => {
  const clickedInsideMenu = navigation.contains(event.target);
  const clickedButton = menuButton.contains(event.target);

  if (!clickedInsideMenu && !clickedButton) {
    closeMenu();
  }
});

/* Close mobile menu when returning to desktop layout */

window.addEventListener("resize", () => {
  if (window.innerWidth > 850) {
    closeMenu();
  }
});
