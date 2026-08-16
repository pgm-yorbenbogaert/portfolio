const currentYear = document.getElementById("year");
if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}

const contactForm = document.querySelector(".contact-form");
if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
        event.preventDefault();
        alert("Bedankt! Je bericht is ontvangen. Ik neem zo snel mogelijk contact op.");
        contactForm.reset();
    });
}
