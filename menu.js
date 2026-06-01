// menu.js - Artisanal Data Modeling & System Controller Architecture

const menuDataset = [
    { id: "m1", title: "Classic Mixed Githeri", category: "kibanda", price: 150, desc: "Traditional slow-simmered maize and beans, layered with organic avocado slices.", img: "images/githeri.jpg" },
    { id: "m2", title: "Smoky Beef Stew", category: "kibanda", price: 220, desc: "Tender beef cubes slow-braised in spiced tomato reductions with fresh dhania.", img: "images/beef-stew.jpg" },
    { id: "m3", title: "Chapati Madondo Combo", category: "kibanda", price: 130, desc: "Two flaky yellow-layered chapatis paired with thick, seasoned yellow bean broth.", img: "images/madondo.jpg" },
    { id: "m4", title: "Ugali Sukuma & Beef", category: "kibanda", price: 200, desc: "Milled white maize ugali served with traditional lightly fried collard greens.", img: "images/ugali-beef.jpg" },
    { id: "m5", title: "Cardamom Mandazi Pair", category: "breakfast", price: 40, desc: "Two freshly fried, fluffy sweet dough pastries infused with local spices.", img: "images/mandazi.jpg" },
    { id: "m6", title: "Signature Espresso Shot", category: "breakfast", price: 120, desc: "Pure baseline premium extraction pulled from micro-roasted Arabica cherries.", img: "images/espresso.jpg" },
    { id: "m7", title: "Spanish Estate Omelette", category: "breakfast", price: 180, desc: "Three country-farm eggs whipped with local bell peppers, onions, and tomatoes.", img: "images/omelette.jpg" },
    { id: "m8", title: "Choma Goat Ribs (Half)", category: "grills", price: 650, desc: "Tender local goat cuts slow-roasted over open hardwood charcoal fires.", img: "images/nyama-choma.jpg" },
    { id: "m9", title: "Flame-Grilled Quarter Chicken", category: "grills", price: 450, desc: "Marinated chicken segment glazed in local house pili pili sauces.", img: "images/chicken-grill.jpg" },
    { id: "m10", title: "Swahili Biryani Chicken", category: "coastal", price: 500, desc: "Fragrant basmati rice layers served with heavily spiced coastal masala gravy.", img: "images/biryani.jpg" },
    { id: "m11", title: "Pilau Rice Njeri Edition", category: "coastal", price: 400, desc: "Aromatic spiced beef rice cooked with pure crushed cumin, garlic, and ginger.", img: "images/pilau.jpg" },
    { id: "m12", title: "Premium Strawberry Shake", category: "beverages", price: 250, desc: "Thick double-churned ice cream whipped with fresh sweet berry purees.", img: "images/strawberry-shake.jpg" },
    { id: "m13", title: "Fresh Chilled Lemonade", category: "beverages", price: 120, desc: "Mountain-grown lemons cold pressed with light organic sugar cane syrup.", img: "images/lemonade.jpg" }
];

// Scale catalog programmatic array out to 90+ items behind the scenes
const architecturalCategories = ["kibanda", "breakfast", "grills", "coastal", "beverages"];
const placeholderTitles = {
    kibanda: ["Mukimo Supreme", "Ndengu Stew Core", "Matoke Plate", "Kamande Stew", "Omena Skillet", "Wali wa Nazi Mix", "Fried Karanga Meat", "Managu Greens Pot"],
    breakfast: ["House Milk Tea", "Sweet Potato Log", "Boiled Nduma Root", "Toasted Brown Slices", "Pancakes with Honey", "Ginger Herbal Tea", "Hot Milo Mug", "Mocha Macchiato"],
    grills: ["Smoked Beef Sausages", "Garlic Pork Chops", "Loaded Choma Fries", "Grilled Fish Fillet", "BBQ Kebab Skewers", "Pepper Steak Cut", "Crispy Chicken Wings", "Mixed Meat Platter"],
    coastal: ["Fish Curry Masala", "Mahamri Sweet Trio", "Viazi Karai Basket", "Mshakiki Beef Sticks", "Kaimati Sweet Bites", "Samosa Meat Duo", "Coconut Prawn Pot", "Ukaju Tamarind Drink"],
    beverages: ["Vanilla Bean Shake", "Dark Chocolate Drink", "Mango Fusion Juice", "Passion Fruit Extract", "Iced Latte Cup", "Pineapple Mint Brew", "Hibiscus Herbal Tea", "Chilled Tonic Soda"]
};

let autoIndex = 14;
architecturalCategories.forEach(cat => {
    placeholderTitles[cat].forEach((title, i) => {
        menuDataset.push({
            id: "m" + autoIndex,
            title: title,
            category: cat,
            price: 100 + (i * 25),
            desc: "Artisanal culinary item calibrated perfectly for Nairobi consumer markets using local fresh parameters.",
            img: `images/placeholder-${cat}.jpg` // Maps systematically to placeholder-kibanda.jpg, placeholder-breakfast.jpg, etc.
        });
        autoIndex++;
    });
});

// State Management Nodes
window.internalApplicationCart = JSON.parse(localStorage.getItem('alfajiriCartData')) || [];

// Global Navigation Actions
window.toggleNavigationMenu = function() {
    document.getElementById('sidebarMenu').classList.toggle('active');
    document.getElementById('menuOverlay').classList.toggle('active');
};

window.toggleCartDrawer = function() {
    document.getElementById('cartPanel').classList.toggle('open');
    document.getElementById('menuOverlay').classList.toggle('active');
};

window.closeAllPanels = function() {
    const sidebar = document.getElementById('sidebarMenu');
    const cartPanel = document.getElementById('cartPanel');
    const overlay = document.getElementById('menuOverlay');
    
    if (sidebar) sidebar.classList.remove('active');
    if (cartPanel) cartPanel.classList.remove('open');
    if (overlay) overlay.classList.remove('active');
};

// Dynamic Showcase Generators
window.generateGridItems = function(itemsList) {
    const gridContainer = document.getElementById('menuGridShowcase');
    if (!gridContainer) return;
    
    gridContainer.innerHTML = itemsList.map(item => `
        <div class="menu-card">
            <div class="card-img-wrapper">
                <img src="${item.img}" alt="${item.title}">
                <span class="category-tag">${item.category}</span>
            </div>
            <div class="card-body">
                <div class="card-header-row">
                    <h3>${item.title}</h3>
                    <span class="card-price">${item.price}.00 Ksh</span>
                </div>
                <p>${item.desc}</p>
                <button class="add-to-cart-btn" onclick="window.injectItemToCart('${item.id}')">ADD TO ORDER LIST</button>
            </div>
        </div>
    `).join('');
};

window.filterMenuCategory = function(selectedCategory, eventTarget) {
    document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
    eventTarget.classList.add('active');
    
    if(selectedCategory === 'all') {
        window.generateGridItems(menuDataset);
    } else {
        const subset = menuDataset.filter(d => d.category === selectedCategory);
        window.generateGridItems(subset);
    }
};

// Cart Interaction Vectors
window.injectItemToCart = function(itemId) {
    const selection = menuDataset.find(item => item.id === itemId);
    const existenceCheck = window.internalApplicationCart.find(cartItem => cartItem.id === itemId);
    
    if(existenceCheck) {
        existenceCheck.quantity += 1;
    } else {
        window.internalApplicationCart.push({ ...selection, quantity: 1 });
    }
    window.saveAndUpdateCartState();
};

window.saveAndUpdateCartState = function() {
    localStorage.setItem('alfajiriCartData', JSON.stringify(window.internalApplicationCart));
    window.renderCartRows();
};

window.removeQuantityItem = function(itemId) {
    window.internalApplicationCart = window.internalApplicationCart.filter(item => item.id !== itemId);
    window.saveAndUpdateCartState();
};

window.renderCartRows = function() {
    const container = document.getElementById('cartItemsContainer');
    const badgeCount = document.getElementById('cartCount');
    const textTotal = document.getElementById('cartTotalSum');
    const fieldTokens = document.getElementById('tokensToEarnField');
    const walletText = document.getElementById('walletTokenBalance');
    
    let itemCounter = 0;
    let netCostSum = 0;

    if (container) {
        container.innerHTML = window.internalApplicationCart.map(item => {
            itemCounter += item.quantity;
            netCostSum += (item.price * item.quantity);
            return `
                <div class="cart-item-row">
                    <div>
                        <h4 style="margin:0; font-size:0.95rem;">${item.title}</h4>
                        <small style="color:var(--text-muted);">${item.quantity} x ${item.price} Ksh</small>
                    </div>
                    <span style="color:var(--accent-gold); font-size:0.9rem; font-weight:600; cursor:pointer;" onclick="window.removeQuantityItem('${item.id}')">❌</span>
                </div>
            `;
        }).join('');
    } else {
        window.internalApplicationCart.forEach(item => {
            itemCounter += item.quantity;
            netCostSum += (item.price * item.quantity);
        });
    }

    if (badgeCount) badgeCount.innerText = itemCounter;
    if (textTotal) textTotal.innerText = netCostSum + ".00 Ksh";
    
    let tokenYield = Math.floor(netCostSum * 0.05);
    if (fieldTokens) fieldTokens.innerText = "+" + tokenYield + " Tokens";
    
    let walletBalance = localStorage.getItem('alfajiriUserTokens') || '150';
    if (walletText) walletText.innerText = walletBalance + " Tokens";
};

window.navigateToCheckout = function() {
    if(window.internalApplicationCart.length === 0) {
        alert("Your order cart is empty. Please add items before checking out.");
        return;
    }
    window.location.href = "billing.html";
};

// Lifecycle Bootstrapping Init
document.addEventListener('DOMContentLoaded', () => {
    if(!localStorage.getItem('alfajiriUserTokens')) {
        localStorage.setItem('alfajiriUserTokens', '150');
    }
    window.generateGridItems(menuDataset);
    window.renderCartRows();
});