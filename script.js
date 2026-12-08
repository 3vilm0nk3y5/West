const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.primary-nav');
if (menuButton && nav) {
  menuButton.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open navigation menu');
  }));
}
document.getElementById('year').textContent = new Date().getFullYear();


// EMR booking integration placeholder.
// When the EMR booking URL is ready, set BOOKING_URL below.
// The same URL will be applied to every "Book an appointment" link.
const BOOKING_URL = "";
document.querySelectorAll(".booking-link").forEach(link => {
  if (BOOKING_URL.trim()) {
    link.href = BOOKING_URL.trim();
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.removeAttribute("data-booking-placeholder");
  } else {
    link.addEventListener("click", event => {
      event.preventDefault();
      alert("Online appointment booking will be available soon. Please call (770) 942-6903 to arrange your visit.");
    });
  }
});
