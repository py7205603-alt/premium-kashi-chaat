
/* =========================
   FOOD ITEMS DATA
========================= */

const foodItems = [

    {
        name: "Pani Puri",
        category: "Chaat",
        price: 40,
        image: "images/food/pani-puri.jpg",
        description: "Crispy puris with spicy tangy water."
    },

    {
        name: "Dahi Puri",
        category: "Chaat",
        price: 60,
        image: "images/food/dahi-puri.jpg",
        description: "Fresh curd, chutneys and crispy puris."
    },

    {
        name: "Aloo Tikki",
        category: "Snacks",
        price: 50,
        image: "images/food/aloo-tikki.jpg",
        description: "Crispy potato patties with chutney."
    },

    {
        name: "Masala Dosa",
        category: "South Indian",
        price: 100,
        image: "images/food/dosa.jpg",
        description: "Golden dosa with sambar and chutney."
    },

    {
        name: "Hakka Noodles",
        category: "Chinese",
        price: 90,
        image: "images/food/noodles.jpg",
        description: "Stir-fried noodles with vegetables."
    },

    {
        name: "Cold Coffee",
        category: "Beverages",
        price: 80,
        image: "images/food/coffee.jpg",
        description: "Refreshing chilled creamy coffee."
    },

    {
        name: "Gulab Jamun",
        category: "Sweets",
        price: 40,
        image: "images/food/gulab-jamun.jpg",
        description: "Soft traditional sweet in sugar syrup."
    },
    {
    name: "Cheese Pizza",
    category: "Pizza",
    price: 120,
    image: "images/food/cheese-pizza.jpg",
    description:"Sweet corn, creamy cheese and herbs."
},

{
    name: "Farm House Pizza",
    category: "Pizza",
    price: 180,
    image: "images/food/farm-house-pizza.jpg",
    description:"Fresh capsicum, onion, tomato and mushroom."
},

{
    name: "Paneer Pizza",
    category: "Pizza",
    price: 160,
    image: "images/food/paneer-pizza.jpg",
    description:"Spicy paneer, veggies and melted cheese."
}

];


/* =========================
   DISPLAY FOOD ITEMS
========================= */

const foodGrid = document.getElementById("foodGrid");
const categoryTitle = document.getElementById("categoryTitle");
const itemCount = document.getElementById("itemCount");

function displayFoodItems(category = "All Items") {

    const filteredItems = category === "All Items"
        ? foodItems
        : foodItems.filter(item => item.category === category);

    categoryTitle.textContent = category;

    itemCount.textContent = filteredItems.length + " Items";

    foodGrid.innerHTML = "";

    filteredItems.forEach(item => {

        const foodCard = document.createElement("article");

        foodCard.className = "food-card";

        foodCard.innerHTML = `
            <div class="food-image-wrap">
                <img
                    src="${item.image}"
                    alt="${item.name}"
                    class="food-image"
                    loading="lazy"
                >
            </div>

            <div class="food-details">

                <div class="food-title-row">
                    <h3>${item.name}</h3>
                    <span class="food-price">₹${item.price}</span>
                </div>

                <p class="food-description">
                    ${item.description}
                </p>

                <span class="food-category">
                    ${item.category}
                </span>

            </div>
        `;

        foodGrid.appendChild(foodCard);

    });

}


/* =========================
   CATEGORY FILTER
========================= */

const categoryButtons = document.querySelectorAll(".category-btn");

categoryButtons.forEach(button => {

    button.addEventListener("click", function () {

        categoryButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        this.classList.add("active");

        const selectedCategory = this.dataset.category;

        displayFoodItems(selectedCategory);

    });

});


/* =========================
   SIDEBAR OPEN / CLOSE
========================= */

const openSidebar = document.getElementById("openSidebar");
const closeSidebar = document.getElementById("closeSidebar");
const sidebarOverlay = document.getElementById("sidebarOverlay");

function showSidebar() {
    sidebarOverlay.classList.add("show");
}

function hideSidebar() {
    sidebarOverlay.classList.remove("show");
}

openSidebar.addEventListener("click", showSidebar);

closeSidebar.addEventListener("click", hideSidebar);

sidebarOverlay.addEventListener("click", function(event) {

    if (event.target === sidebarOverlay) {
        hideSidebar();
    }

});


/* =========================
   INITIAL DISPLAY
========================= */

displayFoodItems();
