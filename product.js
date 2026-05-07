// FOR PRODUCT LIST (DATA)
const products = [
    { id: 1, name: "Cat", price: 5000, emoji: "😽" },
    { id: 2, name: "Dog", price: 7000, emoji: "🐶" },
    { id: 3, name: "Matcha Powder", price: 500, emoji: "🍵" },
    { id: 4, name: "Laptop", price: 20000, emoji: "💻" },
    { id: 5, name: "iPhone-16 Pro Max", price: 30000, emoji: "📱" },
    { id: 6, name: "Headphones", price: 2000, emoji: "🎧" }
];

// CART (load from storage if available)
let cart = JSON.parse(localStorage.getItem("cart")) || {};

// SHOW PRODUCTS
function showProducts(productArray = products) {

    let productHTML = "";

    productArray.forEach(product => {

// Check if already in cart <h3>${product.image} ${product.name}</h3>
        let alreadyInCart = cart[product.id];

        productHTML += `
        <div class="product">
        <h3>${product.emoji} ${product.name}</h3>    
            <p>Price: ₱${product.price}</p>

            <button onclick="addToCart(${product.id})"
                ${alreadyInCart ? "disabled" : ""}>
                ${alreadyInCart ? "Already in Cart" : "Add to Cart"}
            </button>
        </div>
        `;
    });

    document.getElementById("productList").innerHTML = productHTML;
}

// ADD TO CART
function addToCart(productId) {

// If not yet in cart
    if (!cart[productId]) {

        let selectedProduct = products.find(p => p.id === productId);

        cart[productId] = {
            ...selectedProduct,
            quantity: 1
        };
    }

    updateCart();
}

// UPDATE CART DISPLAY
function updateCart() {

    let cartHTML = "";
    let totalPrice = 0;
    let totalItems = 0;

    let keys = Object.keys(cart);

// If cart is empty
    if (keys.length === 0) {
        cartHTML = "<p>Empty</p>";
    }

    keys.forEach(id => {

        let item = cart[id];

        let subtotal = item.price * item.quantity;

        totalPrice += subtotal;
        totalItems += item.quantity;

        cartHTML += `
        <div class="cart-item">
            <b>${item.name}</b><br>
            ₱${item.price} x ${item.quantity} = ₱${subtotal}<br>

            <button onclick="changeQuantity(${id}, 1)">+</button>
            <button onclick="changeQuantity(${id}, -1)">-</button>
            <button onclick="removeItem(${id})">Remove</button>
        </div>
        `;
    });

// Show cart items
    document.getElementById("cartItems").innerHTML = cartHTML;

// Show total price
    document.getElementById("total").innerText = "Total: ₱" + totalPrice;

// Show number of items (badge)
    document.getElementById("cartCount").innerText = totalItems;

// Save to local storage_
    localStorage.setItem("cart", JSON.stringify(cart));

// Refresh product buttons
    showProducts();
}

// CHANGE QUANTITY (+ / -)
function changeQuantity(id, value) {

    cart[id].quantity += value;

// If quantity becomes 0, remove item
    if (cart[id].quantity <= 0) {
        delete cart[id];
    }

    updateCart();
}

// REMOVE ITEM
function removeItem(id) {
    delete cart[id];
    updateCart();
}

// CLEAR CART
function clearCart() {
    cart = {};
    updateCart();
}

// CHECKOUT_
function checkout() {
    alert("Checkout Successful! Thank you for buying!");
    clearCart();
}

// SEARCH PRODUCT_
function searchProduct() {

    let searchValue = document
        .getElementById("search")
        .value
        .toLowerCase();

    let filteredProducts = products.filter(product =>
        product.name.toLowerCase().includes(searchValue)
    );

    showProducts(filteredProducts);
}

// INITIAL LOAD
showProducts();
updateCart();