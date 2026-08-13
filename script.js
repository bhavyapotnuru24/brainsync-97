const API = "https://www.themealdb.com/api/json/v1/1/";

let cart = [];
let selectedSlot = "";


// LOAD FOOD
async function loadMeals(category = "Seafood") {

    const container = document.getElementById("foodContainer");

    container.innerHTML =
        "<p class='loading'>🍳 Loading delicious food...</p>";

    try {

        const response =
            await fetch(`${API}filter.php?c=${category}`);

        const data = await response.json();

        displayMeals(data.meals || []);

    } catch (error) {

        container.innerHTML =
            "<p>Unable to load food.</p>";
    }
}


// DISPLAY FOOD
function displayMeals(meals) {

    const container =
        document.getElementById("foodContainer");

    container.innerHTML = "";

    meals.slice(0, 8).forEach(meal => {

        const price =
            Math.floor(Math.random() * 200) + 99;

        container.innerHTML += `

        <div class="food-card">

            <img src="${meal.strMealThumb}">

            <div class="food-info">

                <h3>${meal.strMeal}</h3>

                <p>Freshly prepared • RushBite special</p>

                <div class="food-bottom">

                    <strong>₹${price}</strong>

                    <button
                        class="add-btn"
                        onclick="addToCart('${meal.strMeal}', ${price})">

                        Add to Order +

                    </button>

                </div>

            </div>

        </div>
        `;
    });
}


// SEARCH
async function searchFood() {

    const query =
        document.getElementById("search").value.trim();

    if (!query) {
        loadMeals("Seafood");
        return;
    }

    const response =
        await fetch(`${API}search.php?s=${query}`);

    const data = await response.json();

    displayMeals(data.meals || []);
}


// ADD TO ORDER
function addToCart(name, price) {

    const existing = cart.find(
        item => item.name === name
    );

    if (existing) {

        existing.quantity++;

    } else {

        cart.push({
            name: name,
            price: price,
            quantity: 1
        });
    }

    updateCart();

    // Automatically open cart
    openCart();
}


// UPDATE CART
function updateCart() {

    document.getElementById("cartCount").textContent =
        cart.reduce((sum, item) => sum + item.quantity, 0);

    const container =
        document.getElementById("cartItems");

    container.innerHTML = "";

    let total = 0;

    cart.forEach((item, index) => {

        total += item.price * item.quantity;

        container.innerHTML += `

        <div class="cart-item">

            <div>
                <strong>${item.name}</strong>
                <p>₹${item.price} each</p>
            </div>

            <div class="quantity">

                <button onclick="changeQuantity(${index}, -1)">
                    −
                </button>

                <span>${item.quantity}</span>

                <button onclick="changeQuantity(${index}, 1)">
                    +
                </button>

            </div>

        </div>

        `;
    });

    document.getElementById("total").textContent = total;
}


// QUANTITY
function changeQuantity(index, change) {

    cart[index].quantity += change;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    updateCart();
}


// OPEN CART
function openCart() {

    document
        .getElementById("cartPanel")
        .classList.add("open");

    document
        .getElementById("overlay")
        .classList.add("show");
}


// CLOSE CART
function closeCart() {

    document
        .getElementById("cartPanel")
        .classList.remove("open");

    document
        .getElementById("overlay")
        .classList.remove("show");
}


// CHECKOUT
function openCheckout() {

    if (cart.length === 0) {

        alert("Please add food to your order first!");

        return;
    }

    closeCart();

    document
        .getElementById("checkoutModal")
        .classList.add("show");
}


// CLOSE CHECKOUT
function closeCheckout() {

    document
        .getElementById("checkoutModal")
        .classList.remove("show");
}


// SELECT PICKUP SLOT
function selectSlot(button) {

    document
        .querySelectorAll(".checkout-slots button")
        .forEach(btn => btn.classList.remove("selected"));

    button.classList.add("selected");

    selectedSlot = button.textContent;
}


// PLACE ORDER
function placeOrder() {

    const name =
        document.getElementById("customerName").value;

    const car =
        document.getElementById("carNumber").value;

    if (!name || !car || !selectedSlot) {

        alert(
            "Please enter your name, vehicle number and pickup time."
        );

        return;
    }

    const orderNumber =
        "RB" + Math.floor(1000 + Math.random() * 9000);

    alert(
        `🎉 Order Confirmed!\n\n` +
        `Order: #${orderNumber}\n` +
        `Pickup: ${selectedSlot}\n` +
        `Vehicle: ${car}\n\n` +
        `Your food will be ready when you arrive! 🚗`
    );

    cart = [];

    updateCart();

    closeCheckout();
}


// HERO
function scrollToMenu() {

    document
        .getElementById("menu")
        .scrollIntoView({
            behavior: "smooth"
        });
}


// THEME
function toggleTheme() {

    document.body.classList.toggle("light");
}


// INITIAL FOOD
loadMeals("Seafood");