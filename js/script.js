// Small interactive features for the personal website.
document.addEventListener("DOMContentLoaded", () => {
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  const clock = document.getElementById("live-clock");
  const updateClock = () => {
    if (clock) clock.textContent = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" });
  };
  updateClock();
  if (clock) window.setInterval(updateClock, 1000);

  const greeting = document.getElementById("welcome-message");
  if (greeting) {
    const hour = new Date().getHours();
    const timeGreeting = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";
    greeting.textContent = `${timeGreeting}! Thanks for visiting my website.`;
  }

  const menuButton = document.querySelector(".menu-toggle");
  const navigation = document.querySelector(".nav");
  if (menuButton && navigation) {
    menuButton.addEventListener("click", () => {
      const isOpen = navigation.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(isOpen));
      menuButton.textContent = isOpen ? "✕" : "☰";
    });
  }

  // A friendly notification on the home page (runs only once per page load).
  if (document.body.querySelector(".hero")) {
    window.setTimeout(() => {
      console.log("Welcome to my personal website!");
    }, 800);
  }
});
function closeWelcome() {
  const notification = document.getElementById(
    "welcomeNotification"
  );

  if (notification) {
    notification.style.display = "none";
  }
}