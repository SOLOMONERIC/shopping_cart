// Shopping Cart JavaScript
document.addEventListener("DOMContentLoaded", function () {
  // Get all necessary elements
  const totalPriceElement = document.querySelector(".total");
  const plusButtons = document.querySelectorAll(".fa-plus-circle");
  const minusButtons = document.querySelectorAll(".fa-minus-circle");
  const deleteButtons = document.querySelectorAll(".fa-trash-alt");
  const heartButtons = document.querySelectorAll(".fa-heart");
  const quantitySpans = document.querySelectorAll(".quantity");
  const unitPrices = document.querySelectorAll(".unit-price");

  // Initialize total price
  let totalPrice = 0;

  // Function to update total price
  function updateTotalPrice() {
    totalPrice = 0;

    // Loop through all products and calculate total
    quantitySpans.forEach((quantitySpan, index) => {
      const quantity = parseInt(quantitySpan.textContent);
      const unitPriceText = unitPrices[index].textContent;
      const unitPrice = parseInt(unitPriceText.replace(" $", ""));

      totalPrice += quantity * unitPrice;
    });

    totalPriceElement.textContent = totalPrice + " $";
  }

  // Function to get parent card element
  function getParentCard(element) {
    return element.closest(".card");
  }

  // Add event listeners for plus buttons
  plusButtons.forEach((button, index) => {
    button.addEventListener("click", function () {
      const quantitySpan = quantitySpans[index];
      let currentQuantity = parseInt(quantitySpan.textContent);
      currentQuantity++;
      quantitySpan.textContent = currentQuantity;
      updateTotalPrice();
    });
  });

  // Add event listeners for minus buttons
  minusButtons.forEach((button, index) => {
    button.addEventListener("click", function () {
      const quantitySpan = quantitySpans[index];
      let currentQuantity = parseInt(quantitySpan.textContent);

      // Don't allow negative quantities
      if (currentQuantity > 0) {
        currentQuantity--;
        quantitySpan.textContent = currentQuantity;
        updateTotalPrice();
      }
    });
  });

  // Add event listeners for delete buttons
  deleteButtons.forEach((button, index) => {
    button.addEventListener("click", function () {
      const card = getParentCard(button);
      const quantitySpan = quantitySpans[index];

      // Reset quantity to 0
      quantitySpan.textContent = "0";

      // Hide the card with animation
      card.style.transition = "opacity 0.3s ease, transform 0.3s ease";
      card.style.opacity = "0";
      card.style.transform = "scale(0.9)";

      // After animation, hide completely
      setTimeout(() => {
        card.style.display = "none";
        updateTotalPrice();
      }, 300);
    });
  });

  // Add event listeners for heart buttons (like functionality)
  heartButtons.forEach((button) => {
    button.addEventListener("click", function () {
      // Toggle heart color between default and red
      if (button.style.color === "red") {
        button.style.color = "black";
        button.classList.remove("liked");
      } else {
        button.style.color = "red";
        button.classList.add("liked");
      }
    });
  });

  // Add hover effects for interactive elements
  function addHoverEffects() {
    const interactiveElements = document.querySelectorAll('i[class*="fa-"]');

    interactiveElements.forEach((element) => {
      element.addEventListener("mouseenter", function () {
        this.style.transform = "scale(1.1)";
        this.style.transition = "transform 0.2s ease";
      });

      element.addEventListener("mouseleave", function () {
        this.style.transform = "scale(1)";
      });
    });
  }

  // Initialize hover effects
  addHoverEffects();

  // Function to restore deleted items (optional feature)
  function restoreItem(cardElement, index) {
    cardElement.style.display = "block";
    cardElement.style.opacity = "1";
    cardElement.style.transform = "scale(1)";
    updateTotalPrice();
  }

  // Add keyboard support for accessibility
  document.addEventListener("keydown", function (e) {
    const focusedElement = document.activeElement;

    // If focused on a plus button and Enter/Space is pressed
    if (
      focusedElement.classList.contains("fa-plus-circle") &&
      (e.key === "Enter" || e.key === " ")
    ) {
      e.preventDefault();
      focusedElement.click();
    }

    // If focused on a minus button and Enter/Space is pressed
    if (
      focusedElement.classList.contains("fa-minus-circle") &&
      (e.key === "Enter" || e.key === " ")
    ) {
      e.preventDefault();
      focusedElement.click();
    }

    // If focused on a heart button and Enter/Space is pressed
    if (
      focusedElement.classList.contains("fa-heart") &&
      (e.key === "Enter" || e.key === " ")
    ) {
      e.preventDefault();
      focusedElement.click();
    }

    // If focused on a delete button and Enter/Space is pressed
    if (
      focusedElement.classList.contains("fa-trash-alt") &&
      (e.key === "Enter" || e.key === " ")
    ) {
      e.preventDefault();
      focusedElement.click();
    }
  });

  // Make icons focusable for keyboard navigation
  const allIcons = document.querySelectorAll('i[class*="fa-"]');
  allIcons.forEach((icon) => {
    icon.setAttribute("tabindex", "0");
    icon.setAttribute("role", "button");

    // Add appropriate aria-labels for accessibility
    if (icon.classList.contains("fa-plus-circle")) {
      icon.setAttribute("aria-label", "Increase quantity");
    } else if (icon.classList.contains("fa-minus-circle")) {
      icon.setAttribute("aria-label", "Decrease quantity");
    } else if (icon.classList.contains("fa-heart")) {
      icon.setAttribute("aria-label", "Add to favorites");
    } else if (icon.classList.contains("fa-trash-alt")) {
      icon.setAttribute("aria-label", "Remove item");
    }
  });

  // Initialize the total price on page load
  updateTotalPrice();

  console.log("Shopping cart functionality initialized successfully!");
});
