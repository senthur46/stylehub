
// GET CART FROM LOCAL STORAGE
function getCart() {
    return JSON.parse(localStorage.getItem("cart")) || [];
}

// SAVE CART
function saveCart(cart) {
    localStorage.setItem("cart", JSON.stringify(cart));
}

// ADD TO CART
function addToCart(id, name, price, image) {

    let cart = getCart();

    let product = cart.find(item => item.id === id);

    if (product) {
        product.quantity++;
    } else {
        cart.push({
            id: id,
            name: name,
            price: price,
            image: image,
            quantity: 1
        });
    }

    saveCart(cart);

    updateCartCount();

    alert(name + " added to cart!");
}

// UPDATE CART COUNT
function updateCartCount() {

    let cart = getCart();

    let count = cart.reduce(
        (total, item) => total + item.quantity, 0
    );

    let countElement = document.getElementById("cart-count");

    if (countElement) {
        countElement.innerText = count;
    }
}

// DISPLAY CART PRODUCTS
function displayCart() {

    let cart = getCart();

    let container = document.getElementById("cart-items");
    let totalElement = document.getElementById("total");

    if (!container || !totalElement) return;

    container.innerHTML = "";

    if (cart.length === 0) {
        container.innerHTML = "<h2>Your cart is empty!</h2>";
        totalElement.innerText = "Total: ₹0";
        return;
    }

    let total = 0;

    cart.forEach((item, index) => {

        total += item.price * item.quantity;

        container.innerHTML += `
            <div class="cart-product">

                <img src="${item.image}" alt="${item.name}">

                <div class="details">
                    <h3>${item.name}</h3>
                    <p>Price: ₹${item.price}</p>

                    <div class="quantity">
                        <button onclick="changeQuantity(${index}, -1)">-</button>

                        <span>${item.quantity}</span>

                        <button onclick="changeQuantity(${index}, 1)">+</button>
                    </div>

                    <p>Subtotal: ₹${item.price * item.quantity}</p>

                    <button class="remove"
                        onclick="removeItem(${index})">
                        Remove
                    </button>
                </div>

            </div>
        `;
    });

    totalElement.innerText = "Total: ₹" + total;
}

// CHANGE QUANTITY
function changeQuantity(index, amount) {

    let cart = getCart();

    cart[index].quantity += amount;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    saveCart(cart);
    displayCart();
    updateCartCount();
}

// REMOVE PRODUCT
function removeItem(index) {

    let cart = getCart();

    cart.splice(index, 1);

    saveCart(cart);
    displayCart();
    updateCartCount();
}

// EMPTY THE ENTIRE CART
function clearCart() {

    localStorage.removeItem("cart");

    displayCart();
    updateCartCount();
}

// RUN WHEN PAGE LOADS
updateCartCount();
displayCart();
