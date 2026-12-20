let cart = JSON.parse(
    localStorage.getItem("cart")
) || [];

function displayCart() {

    let cartItems =
        document.getElementById("cart-items");

    let total = 0;

    cartItems.innerHTML = "";

    if (cart.length === 0) {
        cartItems.innerHTML =
            "<p>Your cart is empty!</p>";
    }

    cart.forEach(function(item, index) {

        let amount = item.price * item.quantity;

        total += amount;

        cartItems.innerHTML += `
            <div class="cart-item">

                <h3>${item.name}</h3>

                <p>Price: ₹${item.price}</p>

                <p>Quantity: ${item.quantity}</p>

                <p>Subtotal: ₹${amount}</p>

                <button onclick="removeItem(${index})">
                    Remove
                </button>

            </div>
        `;

    });

    document.getElementById("total-price")
        .innerText = total;
}


function removeItem(index) {

    cart.splice(index, 1);

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

    displayCart();
}


document.getElementById("address-form")
.addEventListener("submit", function(event) {

    event.preventDefault();

    if (cart.length === 0) {
        alert("Please add products to your cart!");
        return;
    }

    let name =
        document.getElementById("customer-name").value;

    document.getElementById("order-message")
        .innerText =
        "Thank you " + name +
        "! Your demo order has been placed.";

    localStorage.removeItem("cart");

    cart = [];

    displayCart();

    document.getElementById("address-form").reset();

});


displayCart();