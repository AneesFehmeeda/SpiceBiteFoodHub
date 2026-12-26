// Initial Food Menu Dataset with Attractive Food Images
let menuItems = [ 
{ 
id: 1, 
name: "Hyderabadi Dum Biryani", 
category: "Main Course", 
price: 240, 
image:"https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=600" 
}, 
{ id: 2, 
name: "Crispy Cheese Burger", 
category: "Fast Food", 
price: 150, 
image:"https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600" 
}, 
{ 
id: 3, 
name: "Margherita Farmhouse Pizza", 
category: "Fast Food", 
price: 290, 
image:"https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=600" 
}, 
{ 
id: 4, 
name: "Paneer Butter Masala & Naan", 
category: "Main Course", 
price: 210, 
image:"https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=600" 
}, 
{ 
id: 5, 
name: "Chocolate Lava Brownie", 
category: "Dessert", 
price: 130, 
image:"https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=600" 
},
{
id: 6,
name: "cheese cake",
category: "Dessert",
price: 120,
image:"https://images.unsplash.com/photo-1524351199678-941a58a3df50?auto=format&fit=crop&w=800&q=80"
},
{
id: 7,
name: "spicy Noodles",
category: "Fast Food",
price: 100,
image:"https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=800&q=80"
}
];
let cart = [];
// DOM References
const foodGrid = document.getElementById("food-grid");
const cartBtn =
document.getElementById("cart-btn");
const cartModal = document.getElementById("cart-modal");
const closeCartBtn = document.getElementById("close-cart");
const cartItemsContainer = document.getElementById("cart-items");
const cartCountEl = document.getElementById("cart-count");
const cartTotalEl = document.getElementById("cart-total");
const checkoutBtn = document.getElementById("checkout-btn");
const addFoodForm = document.getElementById("add-food-form");
const filterBtns = document.querySelectorAll(".filter-btn");
// Render Food Cards
function renderMenu(category = "all") { 
foodGrid.innerHTML = ""; const filtered = category === "all" 
? menuItems
 : menuItems.filter((item) => item.category === category); 
filtered.forEach((item) => { 
const card = document.createElement("div"); card.className = "food-card"; 
card.innerHTML = 
` <img src="${item.image}" alt="${item.name}" /> 
<div class="food-info"> 
<span class="food-category">${item.category}</span> 
<h3 class="food-title">${item.name}</h3> 
<div class="food-bottom"> 
<span class="price">&#8377;${item.price}</span> <button class="btn-primary" onclick="addToCart(${item.id})"> 
+ Add to Cart 
</button> 
</div> 
</div> 
`; 
foodGrid.appendChild(card); 
});
}
// Add Item to Cart
function addToCart(id) { 
const dish = menuItems.find((item) => item.id === id); 
const existing = cart.find((item) => item.id === id); 
if (existing) { 
existing.qty += 1; 
} else { 
cart.push({ ...dish, qty: 1 }); 
} 
updateCartUI();
}
// Remove Item from Cart
function removeFromCart(id) { 
cart = cart.filter((item) => item.id !== id); updateCartUI();
}
// Update Cart Modal & Counter
function updateCartUI(){
cartCountEl.textContent = cart.reduce((sum, item) => sum + item.qty, 0); cartItemsContainer.innerHTML = ""; 
let total = 0; 
if(cart.length===0) { 
cartItemsContainer.innerHTML = "<p>Your cart is empty.</p>"; 
} else { 
cart.forEach((item) => { 
total += item.price * item.qty; 
const row = document.createElement("div"); row.className = "cart-item"; 
row.innerHTML = ` 
<span>${item.name} (x${item.qty})</span> 
<div> 
<strong>&#8377;${item.price * item.qty}</strong> 
<button onclick="removeFromCart(${item.id})" style="margin-left:8px;color:red;border:none;background:none;cursor:pointer;">Remove</button> </div> 
`; 
cartItemsContainer.appendChild(row); 
}); 
} 
cartTotalEl.textContent = total;
}
// Admin Form: Add New Food Item Dynamically
addFoodForm.addEventListener("submit", (e) => { 
e.preventDefault(); 
const newDish = { 
id: Date.now(), 
name:document.getElementById("food-name").value.trim(), 
category: document.getElementById("food-category").value, price:Number(document.getElementById("food-price").value), 
image:document.getElementById("food-image").value.trim() }; 
menuItems.push(newDish); 
renderMenu("all"); 
addFoodForm.reset(); 
alert("New dish added to the menu!");
});
// Category Filter Buttons
filterBtns.forEach((btn) => { btn.addEventListener("click", () => { filterBtns.forEach((b) => b.classList.remove("active")); btn.classList.add("active"); renderMenu(btn.dataset.category); 
});
});
// Cart Modal Events 
cartBtn.addEventListener("click", () => cartModal.classList.remove("hidden"));
closeCartBtn.addEventListener("click", () => cartModal.classList.add("hidden"));
checkoutBtn.addEventListener("click", () => { 
if (cart.length === 0) { 
alert("Please add food items to your cart first!"); 
return; 
} 
alert("Order Placed Successfully! Thank you for ordering with SpiceBite.");
cart = []; 
updateCartUI();
cartModal.classList.add("hidden");
});
// Initial Load
renderMenu();
updateCartUI();