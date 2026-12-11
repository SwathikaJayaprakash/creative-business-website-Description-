// Welcome Message
window.addEventListener("load", function () {
    console.log("Welcome to Nova Business!");
});

// Contact Form Validation
const contactForm = document.querySelector("form");

if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();

        if (name === "" || email === "" || message === "") {
            alert("Please fill in all fields.");
        } else {
            alert("Thank you, " + name + "! Your message has been received.");
            contactForm.reset();
        }
    });
}

// Navigation Highlight
const currentPage = window.location.pathname.split("/").pop();

document.querySelectorAll("nav a").forEach(function (link) {
    if (link.getAttribute("href") === currentPage) {
        link.style.color = "#38bdf8";
    }
});