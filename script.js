// PRODUCT INFORMATION

const products = [
    {id:1, name:"Baby Diapers", category:"Diapers & Wipes", price:499, emoji:"🧷"},
    {id:2, name:"Baby Wipes", category:"Diapers & Wipes", price:199, emoji:"🧻"},
    {id:3, name:"Feeding Bottle", category:"Feeding & Nursing", price:349, emoji:"🍼"},
    {id:4, name:"Baby Bibs", category:"Feeding & Nursing", price:179, emoji:"🥣"},
    {id:5, name:"Baby Dress", category:"Baby Clothing", price:599, emoji:"👕"},
    {id:6, name:"Baby Shoes", category:"Baby Clothing", price:329, emoji:"👟"},
    {id:7, name:"Baby Blanket", category:"Nursery & Maternity", price:699, emoji:"🛏️"},
    {id:8, name:"Baby Monitor", category:"Nursery & Maternity", price:1899, emoji:"📹"},
    {id:9, name:"Teddy Bear", category:"Toys & Books", price:449, emoji:"🧸"},
    {id:10, name:"Baby Story Book", category:"Toys & Books", price:299, emoji:"📚"}
];

let cart = [];
let username = "";
let orders = [];

// NAVIGATION FUNCTION

function showPage(pageName) {

    document.querySelectorAll(".page").forEach(page => {
        page.classList.remove("active");
    });

    document.getElementById(pageName).classList.add("active");

    if (pageName === "cart") {
        displayCart();
    }

    if (pageName === "checkout") {
        displaySummary();
    }

    if (pageName === "account") {
        updateAccount();
    }

    window.scrollTo(0, 0);
}

// PRODUCT DESIGN

function productHTML(product) {

    return `
        <div class="product">

            <div class="emoji">${product.emoji}</div>

            <h3>${product.name}</h3>

            <p>${product.category}</p>

            <p class="price">₹${product.price}</p>

            <button onclick="viewDetails(${product.id})">
                View Details
            </button>

            <button onclick="addToCart(${product.id})">
                Add to Cart
            </button>

        </div>
    `;
}

// DISPLAY PRODUCTS

function displayProducts() {

    let search = document.getElementById("search").value.toLowerCase();

    let category = document.getElementById("categoryFilter").value;

    let filtered = products.filter(product => {

        return product.name.toLowerCase().includes(search) &&
        (category === "all" || product.category === category);

    });

    document.getElementById("productList").innerHTML =
        filtered.length
        ? filtered.map(productHTML).join("")
        : "<p>No products found.</p>";
}

// FEATURED PRODUCTS

function displayFeatured() {

    document.getElementById("featured").innerHTML =
        products.slice(0, 4).map(productHTML).join("");

}

// CATEGORY FILTER

function filterCategory(category) {

    document.getElementById("categoryFilter").value = category;

    document.getElementById("search").value = "";

    displayProducts();

    showPage("products");

}

// PRODUCT DETAILS

function viewDetails(id) {

    let product = products.find(item => item.id === id);

    document.getElementById("detailContent").innerHTML = `

        <div style="font-size:60px">${product.emoji}</div>

        <h2>${product.name}</h2>

        <p>Category: ${product.category}</p>

        <h2 style="color:#e85d7a">
            Price: ₹${product.price}
        </h2>

        <button onclick="addToCart(${product.id})">
            Add to Cart
        </button>

    `;

    showPage("details");
}

// ADD TO CART

function addToCart(id) {

    let item = cart.find(product => product.id === id);

    if (item) {

        item.quantity++;

    } else {

        let product = products.find(product => product.id === id);

        cart.push({...product, quantity:1});

    }

    updateCount();

    alert("Product added to shopping cart!");
}

// UPDATE CART COUNT

function updateCount() {

    let count = cart.reduce(
        (sum, item) => sum + item.quantity, 0
    );

    document.getElementById("cartCount").innerText = count;

}

// DISPLAY SHOPPING CART

function displayCart() {

    let total = 0;

    let html = "";

    cart.forEach(item => {

        let subtotal = item.price * item.quantity;

        total += subtotal;

        html += `

            <div class="cart-item">

                <div>
                    <h3>${item.emoji} ${item.name}</h3>
                    <p>Price: ₹${item.price}</p>
                </div>

                <div>

                    <button onclick="changeQuantity(${item.id},-1)">
                        -
                    </button>

                    ${item.quantity}

                    <button onclick="changeQuantity(${item.id},1)">
                        +
                    </button>

                    <button onclick="removeItem(${item.id})">
                        Remove
                    </button>

                </div>

                <b>₹${subtotal}</b>

            </div>

        `;

    });

    document.getElementById("cartItems").innerHTML =
        html || "<p>Your shopping cart is empty.</p>";

    document.getElementById("total").innerText =
        "Total Amount: ₹" + total;

}

// CHANGE QUANTITY

function changeQuantity(id, amount) {

    let item = cart.find(product => product.id === id);

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
        removeItem(id);
        return;
    }

    displayCart();

    updateCount();

}

// REMOVE PRODUCT

function removeItem(id) {

    cart = cart.filter(product => product.id !== id);

    displayCart();

    updateCount();

}

// CHECKOUT SUMMARY

function displaySummary() {

    let total = 0;

    let html = "";

    cart.forEach(item => {

        let subtotal = item.price * item.quantity;

        total += subtotal;

        html += `<p>${item.name} × ${item.quantity} = ₹${subtotal}</p>`;

    });

    html += `<h3>Total Amount: ₹${total}</h3>`;

    document.getElementById("orderSummary").innerHTML = html;

}

// PLACE ORDER

document.getElementById("checkoutForm").addEventListener("submit", function(event) {

    event.preventDefault();

    if (cart.length === 0) {

        alert("Your shopping cart is empty!");

        return;

    }

    let name = document.getElementById("customerName").value;

    let total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
    );

    orders.push({
        name: name,
        total: total
    });

    alert("Your order has been placed successfully!");

    cart = [];

    updateCount();

    this.reset();

    showPage("account");

});

// LOGIN AND REGISTER

document.getElementById("loginForm").addEventListener("submit", function(event) {

    event.preventDefault();

    username = document.getElementById("loginName").value;

    alert("Welcome to LittleNest, " + username);

    showPage("account");

});

// ACCOUNT DETAILS

function updateAccount() {

    document.getElementById("profile").innerText =
        username
        ? "Welcome, " + username
        : "Please login to view your profile.";

    let history = document.getElementById("history");

    if (orders.length === 0) {

        history.innerHTML = "No orders available.";

    } else {

        history.innerHTML = orders.map(order => `
            <p>
                Customer: ${order.name}<br>
                Order Total: ₹${order.total}
            </p>
        `).join("");

    }

}

// CONTACT FORM

document.getElementById("contactForm").addEventListener("submit", function(event) {

    event.preventDefault();

    alert("Thank you for contacting LittleNest!");

    this.reset();

});

// START WEBSITE

displayFeatured();

displayProducts();

updateCount();