/* ============================================
   FutureTech Solutions - Interactivity Script
   ============================================ */

document.addEventListener("DOMContentLoaded", function () {
    const contactForm = document.getElementById("contactForm");
    const alertBox = document.getElementById("formAlert");

    // Only run form logic if we are on contact.html
    if (contactForm) {
        contactForm.addEventListener("submit", function (event) {
            event.preventDefault();
            event.stopPropagation();

            // Bootstrap built-in client-side validation check
            if (!contactForm.checkValidity()) {
                contactForm.classList.add("was-validated");
                return;
            }

            // Show dynamic success alert if valid
            const userName = document.getElementById("fullName").value.trim();
            alertBox.className = "alert alert-success mt-4";
            alertBox.innerHTML = `<strong>Thank you, ${userName}!</strong> Your inquiry has been received by FutureTech Solutions. We will reply within 24 hours.`;
            alertBox.classList.remove("d-none");

            // Reset form fields and validation styles
            contactForm.reset();
            contactForm.classList.remove("was-validated");
        });
    }
});