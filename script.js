    function addToCart(name, price) {

    let cart = JSON.parse(
        localStorage.getItem("cart")
    ) || [];

    let product = cart.find(
        item => item.name === name
    );

    if (product) {
        product.quantity++;
    } else {
        cart.push({
            name: name,
            price: price,
            quantity: 1
        });
    }

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

    alert(name + " added to cart!");
}


function showProducts(category) {

    let products =
        document.querySelectorAll(".product");

    products.forEach(function(product) {

        if (
            category === "all" ||
            product.dataset.category === category
        ) {
            product.style.display = "block";
        } else {
            product.style.display = "none";
        }

    });

}