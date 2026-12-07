
// =================================
// 1. SHOPPING CART
// =================================

let cartCount = 0;

const cartDisplay = document.getElementById("cart-count");

const cartButtons = document.querySelectorAll(".product button");

cartButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        cartCount++;

        cartDisplay.textContent = cartCount;

        button.textContent = "Added!";

        alert("Product added to your cart!");

        setTimeout(function() {
            button.textContent = "Add to Cart";
        }, 1000);

    });

});


// =================================
// 2. PRODUCT SEARCH
// =================================

const searchInput = document.getElementById("search");

searchInput.addEventListener("input", function() {

    const searchValue = searchInput.value.toLowerCase();

    const products = document.querySelectorAll(".product");

    products.forEach(function(product) {

        const productName =
            product.querySelector("h3").textContent.toLowerCase();

        if (productName.includes(searchValue)) {
            product.style.display = "";
        } else {
            product.style.display = "none";
        }

    });

});


// =================================
// 3. CONTACT FORM VALIDATION
// =================================

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    alert("Thank you! Your message has been received.");

    contactForm.reset();

});
