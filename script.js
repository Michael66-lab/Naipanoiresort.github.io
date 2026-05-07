const header = document.querySelector("[data-header]");
const navToggle = document.querySelector("[data-nav-toggle]");
const nav = document.querySelector("[data-nav]");
const gallery = document.querySelector("[data-gallery]");
const filterButtons = document.querySelectorAll("[data-filter]");
const lightbox = document.querySelector("[data-lightbox]");
const lightboxImage = document.querySelector("[data-lightbox-image]");
const lightboxClose = document.querySelector("[data-lightbox-close]");
const bookingForm = document.querySelector("[data-booking-form]");

const setHeaderState = () => {
  header.classList.toggle("is-scrolled", window.scrollY > 20);
};

setHeaderState();
window.addEventListener("scroll", setHeaderState, { passive: true });

navToggle.addEventListener("click", () => {
  const isOpen = header.classList.toggle("is-open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

nav.addEventListener("click", (event) => {
  if (event.target.matches("a")) {
    header.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
  }
});

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;

    filterButtons.forEach((item) => item.classList.toggle("is-active", item === button));

    gallery.querySelectorAll("[data-category]").forEach((card) => {
      card.classList.toggle("is-hidden", filter !== "all" && card.dataset.category !== filter);
    });
  });
});

gallery.addEventListener("click", (event) => {
  const card = event.target.closest("[data-image]");
  if (!card) return;

  lightboxImage.src = card.dataset.image;
  lightboxImage.alt = card.querySelector("img").alt;

  if (typeof lightbox.showModal === "function") {
    lightbox.showModal();
    document.body.classList.add("no-scroll");
  }
});

const closeLightbox = () => {
  lightbox.close();
  document.body.classList.remove("no-scroll");
};

lightboxClose.addEventListener("click", closeLightbox);
lightbox.addEventListener("close", () => document.body.classList.remove("no-scroll"));
lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) closeLightbox();
});

bookingForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(bookingForm);
  const name = formData.get("name");
  const requestType = formData.get("requestType");

  const body = [
    `Name: ${name}`,
    `Email: ${formData.get("email")}`,
    `Request type: ${requestType}`,
    `Check-in: ${formData.get("checkin")}`,
    `Check-out: ${formData.get("checkout")}`,
    `Guests: ${formData.get("guests")}`,
    "",
    "Notes:",
    formData.get("notes") || "None provided",
  ].join("\n");

  const mailto = new URL("mailto:reservations@naipanoiresort.co.ke");
  mailto.searchParams.set("subject", `Naipanoi Resort ${requestType} request from ${name}`);
  mailto.searchParams.set("body", body);

  window.location.href = mailto.toString();
});
