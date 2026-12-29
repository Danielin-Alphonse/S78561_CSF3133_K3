document.addEventListener("DOMContentLoaded", () => {
  const cart = [];
  const badgeEl = document.getElementById("cartCountBadge");
  const cartListEl = document.getElementById("cartItemsList");
  const cartTotalEl = document.getElementById("cartTotalDisplay");
  const deliveryNoteEl = document.getElementById("deliveryNote");
  const clearCartBtn = document.getElementById("clearCartBtn");
  const toastEl = document.getElementById("cartToast");
  const toastBodyEl = document.getElementById("cartToastBody");
  const toastInstance = toastEl ? bootstrap.Toast.getOrCreateInstance(toastEl) : null;

  function renderCart() {
    if (badgeEl) {
      badgeEl.textContent = String(cart.length);
    }

    if (!cartListEl || !cartTotalEl) return;

    cartListEl.innerHTML = "";

    if (cart.length === 0) {
      const emptyItem = document.createElement("li");
      emptyItem.className = "list-group-item text-secondary px-0";
      emptyItem.textContent = "Your cart is currently empty.";
      cartListEl.appendChild(emptyItem);
      cartTotalEl.textContent = "RM 0.00";
      if (deliveryNoteEl) deliveryNoteEl.classList.add("d-none");
      return;
    }

    let total = 0;
    cart.forEach((item, index) => {
      total += item.price;
      const li = document.createElement("li");
      li.className = "list-group-item d-flex justify-content-between align-items-center px-0";
      li.textContent = `${index + 1}. ${item.name}`;

      const priceSpan = document.createElement("span");
      priceSpan.className = "fw-semibold";
      priceSpan.textContent = `RM ${item.price.toFixed(2)}`;

      li.appendChild(priceSpan);
      cartListEl.appendChild(li);
    });

    cartTotalEl.textContent = `RM ${total.toFixed(2)}`;
    if (deliveryNoteEl) {
      deliveryNoteEl.classList.toggle("d-none", total <= 100);
    }
  }

  document.querySelectorAll(".add-to-cart-btn").forEach((button) => {
    button.addEventListener("click", () => {
      const name = button.getAttribute("data-name") || "Item";
      const price = parseFloat(button.getAttribute("data-price") || "0");
      cart.push({ name, price });
      renderCart();

      if (toastBodyEl && toastInstance) {
        toastBodyEl.textContent = `${name} (RM ${price.toFixed(2)}) added to cart.`;
        toastInstance.show();
      }
    });
  });

  if (clearCartBtn) {
    clearCartBtn.addEventListener("click", () => {
      cart.length = 0;
      renderCart();
    });
  }

  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      if (!contactForm.checkValidity()) {
        event.preventDefault();
        event.stopPropagation();
      } else {
        event.preventDefault();
        alert("Message sent! We will get back to you soon.");
        contactForm.reset();
        contactForm.classList.remove("was-validated");
        return;
      }
      contactForm.classList.add("was-validated");
    });
  }

  renderCart();
});