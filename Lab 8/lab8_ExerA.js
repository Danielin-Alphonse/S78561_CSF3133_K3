document.addEventListener("DOMContentLoaded", () => {
  const yearEl = document.getElementById("copyrightYear");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  const navCollapseEl = document.getElementById("resortNav");
  document.querySelectorAll("#resortNav .nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      if (navCollapseEl && navCollapseEl.classList.contains("show")) {
        bootstrap.Collapse.getOrCreateInstance(navCollapseEl).hide();
      }
    });
  });

  const roomSelect = document.getElementById("roomType");
  document.querySelectorAll("[data-room]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const selectedRoom = btn.getAttribute("data-room");
      if (roomSelect && selectedRoom) {
        roomSelect.value = selectedRoom;
      }
    });
  });

  const form = document.getElementById("bookingForm");
  const alertBox = document.getElementById("enquiryAlert");
  const nameInput = document.getElementById("fullName");
  const emailInput = document.getElementById("emailAddress");

  function validateEmailField() {
    if (!emailInput) return;
    const cleaned = emailInput.value.trim();
    const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(cleaned);
    emailInput.setCustomValidity(isValidEmail ? "" : "Please enter a valid email address.");
  }

  if (emailInput) {
    emailInput.addEventListener("input", validateEmailField);
  }

  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      event.stopPropagation();

      if (nameInput) {
        nameInput.value = nameInput.value.trim();
      }
      validateEmailField();

      form.classList.add("was-validated");

      if (!form.checkValidity()) {
        if (alertBox) {
          alertBox.classList.add("d-none");
        }
        return;
      }

      if (alertBox) {
        alertBox.classList.remove("d-none");
        alertBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    });
  }
});
