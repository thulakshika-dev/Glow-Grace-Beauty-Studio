// Mobile Navigation
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", function () {
    navLinks.classList.toggle("active");
});

// Close menu after clicking a navigation link
const navItems = document.querySelectorAll(".nav-links a");

navItems.forEach(function (item) {
    item.addEventListener("click", function () {
        navLinks.classList.remove("active");
    });
});

// Appointment Booking Form
const bookingForm = document.getElementById("booking-form");

bookingForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const customerName = document.getElementById("customer-name").value;
    const selectedService = document.getElementById("service-select").value;

    alert(
        "Thank you, " + customerName +
        "! Your appointment request for " +
        selectedService +
        " has been received."
    );

    bookingForm.reset();
});

// Prevent Past Appointment Dates
const appointmentDate = document.getElementById("appointment-date");

const today = new Date();
const year = today.getFullYear();
const month = String(today.getMonth() + 1).padStart(2, "0");
const day = String(today.getDate()).padStart(2, "0");

const currentDate = `${year}-${month}-${day}`;

appointmentDate.min = currentDate;
// Back to Top Button
const backToTop = document.getElementById("back-to-top");

window.addEventListener("scroll", function () {
    if (window.scrollY > 300) {
        backToTop.style.display = "block";
    } else {
        backToTop.style.display = "none";
    }
});

backToTop.addEventListener("click", function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});