// script.js

// --- LOCAL STORAGE UTILITIES ---

function loadState(key, defaultValue) {
    try {
        const serializedState = localStorage.getItem(key);
        if (serializedState === null) {
            return defaultValue;
        }
        return JSON.parse(serializedState);
    } catch (err) {
        console.error("Error loading state from localStorage:", err);
        return defaultValue;
    }
}

function saveState(key, state) {
    try {
        const serializedState = JSON.stringify(state);
        localStorage.setItem(key, serializedState);
    } catch (err) {
        console.error("Error saving state to localStorage:", err);
    }
}

// Global State - Initialized from localStorage
let cart = loadState('cart', []);
let orders = loadState('orders', []);
let isLoggedIn = loadState('isLoggedIn', false); // New state variable
let currentUser = loadState('currentUser', {name: 'Guest', email: ''});
let authMode = 'login'; // 'login' or 'register'

// Mock User Data for initial persistence
let users = loadState('users', [{ email: 'user@zenith.com', password: 'pass', name: 'Aaryan Jagga' }]);

let currentPage = 'homePage'; // UPDATED: Default page changed to 'homePage'
let currentProduct = null;
let checkoutStep = 1;


// Product Data (30 items) - CURRENCY CONVERTED (Mock: $1 = ₹80 for round numbers)
const productsData = [
    // Home & Decor
    { id: 1, name: "Ceramic Diffuser (White)", category: "Home & Decor", price: 3600.00, image: "https://placehold.co/400x400/9ca3af/ffffff?text=Diffuser|Home", description: "Elegant ceramic diffuser for essential oils, bringing calm to any space." },
    { id: 2, name: "Geometric Planter (Concrete)", category: "Home & Decor", price: 2600.00, image: "https://placehold.co/400x400/6b7280/ffffff?text=Planter|Concrete", description: "Hand-poured concrete planter with sharp geometric lines." },
    { id: 3, name: "Linen Throw Blanket (Stone Grey)", category: "Home & Decor", price: 7199.00, image: "https://placehold.co/400x400/d1d5db/333333?text=Linen|Throw", description: "Ultra-soft, heavyweight linen throw for luxurious comfort." },
    { id: 4, name: "Scented Candle (Amber & Musk)", category: "Home & Decor", price: 2240.00, image: "https://placehold.co/400x400/fca5a5/333333?text=Candle|Amber", description: "Slow-burning soy wax candle with deep amber and musk notes." },
    { id: 5, name: "Minimalist Wall Clock (Black Steel)", category: "Home & Decor", price: 4400.00, image: "https://placehold.co/400x400/1f2937/ffffff?text=Clock|Steel", description: "Silent sweeping mechanism in a stark black steel frame." },
    { id: 6, name: "Abstract Art Print (Framed)", category: "Home & Decor", price: 9600.00, image: "https://placehold.co/400x400/e5e7eb/333333?text=Abstract|Art", description: "Original abstract giclée print on heavy archival paper." },
    { id: 7, name: "Wooden Desk Organizer (Walnut)", category: "Home & Decor", price: 3920.00, image: "https://placehold.co/400x400/78350f/ffffff?text=Organizer|Walnut", description: "Solid walnut organizer with modular compartments." },
    { id: 8, name: "Textured Vase (Matte Black)", category: "Home & Decor", price: 5200.00, image: "https://placehold.co/400x400/374151/ffffff?text=Vase|Matte", description: "Matte black ceramic vase with a unique sand-blasted texture." },
    { id: 9, name: "Smart LED Strip Lights", category: "Home & Decor", price: 3199.00, image: "https://placehold.co/400x400/3b82f6/ffffff?text=LED|Smart", description: "App-controlled LED strips with millions of color options." },
    { id: 10, name: "Hand-Blown Glass Carafe", category: "Home & Decor", price: 6000.00, image: "https://placehold.co/400x400/bfdbfe/333333?text=Carafe|Glass", description: "Lead-free glass carafe perfect for water or wine." },
    // Tech & Gadgets
    { id: 11, name: "Wireless Ergonomic Mouse (Matte Black)", category: "Tech & Gadgets", price: 4800.00, image: "https://placehold.co/400x400/1f2937/ffffff?text=Mouse|Ergo", description: "Ergonomic shape designed for long periods of comfortable use." },
    { id: 12, name: "Portable Bluetooth Speaker (Grey Fabric)", category: "Tech & Gadgets", price: 8800.00, image: "https://placehold.co/400x400/9ca3af/333333?text=Speaker|Audio", description: "12-hour battery life and rich, omnidirectional sound." },
    { id: 13, name: "Magnetic Charging Dock (Silver)", category: "Tech & Gadgets", price: 3200.00, image: "https://placehold.co/400x400/94a3b8/ffffff?text=Dock|Charge", description: "Aluminum dock that holds your phone securely while charging." },
    { id: 14, name: "Smartwatch (Minimalist Face)", category: "Tech & Gadgets", price: 15920.00, image: "https://placehold.co/400x400/6C63FF/ffffff?text=Smartwatch|Tech", description: "Focus on essential notifications and activity tracking." },
    { id: 15, name: "Noise-Cancelling Headphones (Beige)", category: "Tech & Gadgets", price: 20000.00, image: "https://placehold.co/400x400/fbcfe8/333333?text=Headphones|NC", description: "Superior noise isolation and audiophile-grade drivers." },
    { id: 16, name: "Ultra-Thin Power Bank", category: "Tech & Gadgets", price: 2800.00, image: "https://placehold.co/400x400/333333/ffffff?text=PowerBank|Slim", description: "Credit card sized battery bank for emergency charging." },
    { id: 17, name: "Desk Lamp with Wireless Charging", category: "Tech & Gadgets", price: 6800.00, image: "https://placehold.co/400x400/a78bfa/ffffff?text=Lamp|Charge", description: "Adjustable task lamp with an integrated Qi charger base." },
    { id: 18, name: "VR Headset (Sleek White)", category: "Tech & Gadgets", price: 31920.00, image: "https://placehold.co/400x400/e5e7eb/666666?text=VR|Headset", description: "Lightweight and powerful virtual reality experience." },
    { id: 19, name: "Compact Projector (Grey)", category: "Tech & Gadgets", price: 12000.00, image: "https://placehold.co/400x400/333333/d1d5db?text=Projector|Mini", description: "Pocket-sized projector for on-the-go presentations or movies." },
    { id: 20, name: "USB-C Multiport Adapter", category: "Tech & Gadgets", price: 4400.00, image: "https://placehold.co/400x400/27272a/ffffff?text=USB-C|Adapter", description: "Adds HDMI, USB 3.0, and charging ports to modern laptops." },
    // Apparel & Accessories
    { id: 21, name: "Unisex Organic Cotton Tee (White)", category: "Apparel & Accessories", price: 3200.00, image: "https://placehold.co/400x400/f3f4f6/333333?text=Tee|White", description: "Sustainably sourced, heavyweight organic cotton t-shirt." },
    { id: 22, name: "Recycled Canvas Tote Bag (Black)", category: "Apparel & Accessories", price: 2000.00, image: "https://placehold.co/400x400/1f2937/ffffff?text=Tote|Black", description: "Durable tote bag made from 100% recycled materials." },
    { id: 23, name: "Minimalist Wallet (Vegan Leather)", category: "Apparel & Accessories", price: 2400.00, image: "https://placehold.co/400x400/333333/f3f4f6?text=Wallet|Vegan", description: "Slim profile wallet with RFID protection." },
    { id: 24, name: "Sterling Silver Ring (Geometric)", category: "Apparel & Accessories", price: 5440.00, image: "https://placehold.co/400x400/94a3b8/333333?text=Ring|Silver", description: "Handcrafted 925 sterling silver ring with an angular design." },
    { id: 25, name: "Slim-Fit Hoodie (Charcoal)", category: "Apparel & Accessories", price: 6320.00, image: "https://placehold.co/400x400/4b5563/ffffff?text=Hoodie|Charcoal", description: "Soft fleece hoodie with a modern, tailored fit." },
    { id: 26, name: "Blue Light Blocking Glasses", category: "Apparel & Accessories", price: 3600.00, image: "https://placehold.co/400x400/6C63FF/ffffff?text=Glasses|Blue", description: "Reduce eye strain from digital screens with clear lenses." },
    { id: 27, name: "Adjustable Cap (Olive Green)", category: "Apparel & Accessories", price: 2800.00, image: "https://placehold.co/400x400/3f6212/ffffff?text=Cap|Olive", description: "Simple six-panel cap with a metal clasp adjustment." },
    { id: 28, name: "Smart Fabric Socks (3-pack)", category: "Apparel & Accessories", price: 1760.00, image: "https://placehold.co/400x400/f3f4f6/333333?text=Socks|Smart", description: "Moisture-wicking, breathable fabric for all-day comfort." },
    { id: 29, name: "Stainless Steel Water Bottle", category: "Apparel & Accessories", price: 2399.00, image: "https://placehold.co/400x400/9ca3af/ffffff?text=Bottle|Steel", description: "Double-walled insulation keeps drinks cold for 24 hours." },
    { id: 30, name: "Reversible Bucket Hat", category: "Apparel & Accessories", price: 3040.00, image: "https://placehold.co/400x400/1f2937/d1d5db?text=Hat|Bucket", description: "One side black, one side charcoal, two looks in one." }
];

// --- CORE UI FUNCTIONS ---

/**
 * Renders the product card HTML element.
 * @param {Object} product
 * @param {boolean} isFeatured
 * @returns {string} HTML string
 */
const renderProductCard = (product, isFeatured = false) => {
    return `
        <div class="bg-white rounded-xl shadow-lg overflow-hidden group hover:shadow-2xl product-card-pop transition-default cursor-pointer" onclick="viewProduct(${product.id})">
            <div class="relative overflow-hidden">
                <img src="${product.image}" onerror="this.onerror=null;this.src='https://placehold.co/400x400/e0e0e0/333333?text=Zenith';" alt="${product.name}" class="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-105">
                ${isFeatured ? '<span class="absolute top-3 right-3 px-3 py-1 bg-aura-secondary text-white text-xs font-bold rounded-full">FEATURED</span>' : ''}
            </div>
            <div class="p-5">
                <p class="text-xs font-semibold uppercase text-aura-medium-text">${product.category}</p>
                <h3 class="text-lg font-bold text-aura-dark-text mt-1 group-hover:text-aura-primary transition-default">${product.name}</h3>
                <p class="text-xl font-extrabold text-aura-dark-text mt-2">₹${product.price.toFixed(2)}</p>
            </div>
        </div>
    `;
};

/**
 * Renders products into a target grid and observes them for animations.
 * @param {HTMLElement} targetGrid
 * @param {Array<Object>} list
 */
const renderProducts = (targetGrid, list) => {
    targetGrid.innerHTML = list.map(p => renderProductCard(p, p.id <= 4)).join('');

    // Intersection Observer for Product Card Load Animation (A. Home Page)
    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    targetGrid.querySelectorAll('.product-card-pop').forEach(card => {
        observer.observe(card);
    });
};

/**
 * Simulates client-side routing by showing the target page.
 * @param {string} pageId - The ID of the section to show.
 */
const renderPage = (pageId) => {
    const allPages = document.querySelectorAll('.page-section');
    allPages.forEach(page => page.classList.remove('active'));

    const targetPage = document.getElementById(pageId);
    if (targetPage) {
        targetPage.classList.add('active');
        currentPage = pageId;
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    // Specific page initialization logic
    if (pageId === 'homePage') {
        renderProducts(document.getElementById('featured-products-grid'), productsData.slice(0, 8));
        // Hero Section Entrance Animation (A. Home Page)
        document.querySelectorAll('.hero-text').forEach((el, index) => {
            el.style.opacity = 0;
            el.style.transform = 'translateY(20px)';
            setTimeout(() => {
                el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
                el.style.opacity = 1;
                el.style.transform = 'translateY(0)';
            }, 50 * index);
        });
    } else if (pageId === 'categoriesPage') {
        filterProducts('All'); // Initial render
    } else if (pageId === 'cartPage') {
        updateCartUI();
    } else if (pageId === 'ordersPage') {
        renderOrdersPage(); // NEW: Render orders list
    } else if (pageId === 'profilePage') {
        updateProfileUI();
    }
};

// --- PROFILE / AUTHENTICATION LOGIC (New) ---

const updateProfileUI = () => {
    const statusText = document.getElementById('auth-status-text');
    const username = document.getElementById('profile-username');
    const authButton = document.getElementById('auth-button');
    const ordersCount = document.getElementById('orders-count');

    ordersCount.innerText = orders.length;

    if (isLoggedIn) {
        statusText.innerText = 'Logged In';
        statusText.classList.remove('text-aura-error');
        statusText.classList.add('text-aura-success');
        username.innerText = `${currentUser.name} (${currentUser.email})`;
        authButton.innerText = 'Simulate Logout';
        authButton.onclick = simulateLogout;
        // Update shipping form defaults if available
        const shippingForm = document.getElementById('shipping-form');
        if (shippingForm) {
            shippingForm[0].value = currentUser.name;
            shippingForm[1].value = currentUser.email;
        }

    } else {
        statusText.innerText = 'Logged Out';
        statusText.classList.remove('text-aura-success');
        statusText.classList.add('text-aura-error');
        username.innerText = 'Guest';
        authButton.innerText = 'Simulate Login';
        authButton.onclick = openLoginModal;
    }
}

const openLoginModal = () => {
    document.getElementById('login-modal').classList.add('active');
    // Ensure login view is active when opening modal
    setAuthMode('login');
}

const closeLoginModal = () => {
    document.getElementById('login-modal').classList.remove('active');
}

const toggleAuth = () => {
    if (isLoggedIn) {
        simulateLogout();
    } else {
        openLoginModal();
    }
}

const setAuthMode = (mode) => {
    authMode = mode;
    const title = document.getElementById('auth-title');
    const subtitle = document.getElementById('auth-subtitle');
    const loginForm = document.getElementById('login-form');
    const registerForm = document.getElementById('register-form');
    const toggleButton = document.getElementById('auth-toggle-button');

    if (mode === 'login') {
        title.innerText = 'Simulated Login';
        subtitle.innerText = `Use 'user@zenith.com'/'pass' or register a new account.`;
        loginForm.classList.add('active');
        registerForm.classList.remove('active');
        toggleButton.innerText = 'Need an account? Register';
    } else {
        title.innerText = 'Simulated Registration';
        subtitle.innerText = `Enter details to create your new Zenith account.`;
        loginForm.classList.remove('active');
        registerForm.classList.add('active');
        toggleButton.innerText = 'Already have an account? Login';
    }
}

const toggleAuthMode = () => {
    setAuthMode(authMode === 'login' ? 'register' : 'login');
}

const simulateLogin = (e) => {
    e.preventDefault();
    const form = e.target;
    const email = form[0].value;
    const password = form[1].value;

    const user = users.find(u => u.email === email && u.password === password);

    if (user) {
        isLoggedIn = true;
        currentUser = { name: user.name, email: user.email };
        saveState('isLoggedIn', true);
        saveState('currentUser', currentUser);
        closeLoginModal();
        updateProfileUI();
        showTempFeedback(`Login successful! Welcome, ${user.name}.`, 'success');
        renderPage(currentPage); // Stay on current page, or re-render profile
    } else {
        showTempFeedback('Invalid email or password.', 'error');
    }
}

const simulateRegister = (e) => {
    e.preventDefault();
    const form = e.target;
    const name = form[0].value;
    const email = form[1].value;
    const password = form[2].value;

    if (users.some(u => u.email === email)) {
        showTempFeedback('Registration failed: Email already in use.', 'error');
        return;
    }

    if (password.length < 4) {
         showTempFeedback('Registration failed: Password must be at least 4 characters.', 'error');
         return;
    }

    const newUser = { name, email, password };
    users.push(newUser);
    saveState('users', users);

    // Log in the new user immediately
    isLoggedIn = true;
    currentUser = { name: newUser.name, email: newUser.email };
    saveState('isLoggedIn', true);
    saveState('currentUser', currentUser);

    closeLoginModal();
    updateProfileUI();
    showTempFeedback(`Registration successful! Welcome, ${newUser.name}.`, 'success');
    renderPage('profilePage'); // Redirect to profile after registration
}

const simulateLogout = () => {
    isLoggedIn = false;
    currentUser = {name: 'Guest', email: ''};
    saveState('isLoggedIn', false);
    saveState('currentUser', currentUser);
    updateProfileUI();
    showTempFeedback('Logged out successfully.', 'success');
}


// --- PRODUCT PAGE LOGIC (C. Product Details Page) ---

/**
 * Displays the details for a specific product.
 * @param {number} productId
 */
const viewProduct = (productId) => {
    const product = productsData.find(p => p.id === productId);
    if (!product) return;

    currentProduct = product;
    document.getElementById('main-product-image').src = product.image;
    document.getElementById('product-name').innerText = product.name;
    document.getElementById('product-description').innerText = product.description;
    document.getElementById('product-price').innerText = `₹${product.price.toFixed(2)}`;
    document.getElementById('product-quantity').innerText = '1';
    document.getElementById('selected-variant').innerText = 'White';

    // Simulate Contextual Content Fetch
    document.getElementById('wikipedia-summary').innerHTML = `<span class="font-semibold text-aura-primary">Fetching context for ${product.category}...</span>`;
    setTimeout(() => {
        document.getElementById('wikipedia-summary').innerHTML = getMockWikiContent(product.category);
    }, 500);

    renderPage('productPage');
};

const getMockWikiContent = (category) => {
    // UPDATED: Removed "(Source: Wikipedia)" citation from all mock content
    switch (category) {
        case 'Home & Decor':
            return "In interior design, minimalism is defined by clarity, purpose, and utility. Products like the Ceramic Diffuser or Geometric Planter emphasize form and essential function, reflecting a move away from clutter and toward intentional living. This aesthetic is often linked to Scandinavian and Japanese design principles.";
        case 'Tech & Gadgets':
            return "The minimalist design trend in technology focuses on sleek interfaces, integrated components, and single-purpose devices. Gadgets in this category prioritize seamless user experience over maximalist features, utilizing clean lines and neutral color palettes to blend into modern environments.";
        case 'Apparel & Accessories':
            return "Minimalist fashion, often rooted in quality and sustainability, relies on simple, timeless silhouettes and neutral colors. The focus is on core wardrobe pieces ('essentials') that can be mixed and matched easily, reducing the need for fast fashion cycles.";
        default:
            return "No specific contextual summary found for this item, but its design reflects core minimalist principles.";
    }
}

const changeQuantity = (delta) => {
    const quantityEl = document.getElementById('product-quantity');
    let current = parseInt(quantityEl.innerText);
    let newQty = current + delta;
    if (newQty < 1) newQty = 1;

    quantityEl.innerText = newQty;
    quantityEl.classList.add('quantity-bounce'); // Quantity Change Animation
    setTimeout(() => quantityEl.classList.remove('quantity-bounce'), 200);
};

const updateVariant = (el, variant) => {
    document.getElementById('selected-variant').innerText = variant;
    // Variant Selection Animation
    el.style.transform = 'scale(1.2)';
    setTimeout(() => el.style.transform = 'scale(1)', 150);
    // Simulate image/price update here if needed (not implemented for simplicity)
};

// --- CART LOGIC (D. Cart Page) ---

const updateCartCount = () => {
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById('cart-count').innerText = count > 99 ? '99+' : count;
    document.getElementById('checkout-btn').disabled = cart.length === 0;
    saveState('cart', cart); // Save state

    if (count > 0) {
        // Mini-cart Pulsate Animation
        const cartIcon = document.querySelector('header button[onclick="renderPage(\'cartPage\')"]');
        cartIcon.classList.add('animate-pulse');
        setTimeout(() => cartIcon.classList.remove('animate-pulse'), 500);
    }
};

const addToCart = (productId, quantity) => {
    const product = productsData.find(p => p.id === productId);
    const qty = parseInt(quantity);
    const variant = document.getElementById('selected-variant').innerText;

    const existingItem = cart.find(item => item.id === productId && item.variant === variant);

    if (existingItem) {
        existingItem.quantity += qty;
    } else {
        cart.push({
            id: productId,
            name: product.name,
            price: product.price,
            quantity: qty,
            variant: variant,
            image: product.image
        });
    }

    // Add to Cart Button Click Animation (C. Product Details Page)
    const btn = document.getElementById('add-to-cart-btn');
    const originalText = btn.innerText;

    btn.disabled = true;
    btn.innerHTML = `
        <svg class="animate-spin h-5 w-5 mr-3 inline text-white" viewBox="0 0 24 24">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
        Adding...
    `;

    setTimeout(() => {
        btn.innerHTML = '<svg class="w-6 h-6 inline mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg> Added!';
        btn.classList.add('bg-aura-success', 'shadow-green-200');
        btn.classList.remove('bg-aura-secondary', 'shadow-red-200');

        // Notification Badge Slides In
        const feedback = document.getElementById('cart-feedback-message');
        feedback.classList.remove('hidden');
        feedback.classList.add('text-aura-success');
        feedback.innerText = `${qty}x ${product.name} added to cart!`;

        updateCartCount();

        setTimeout(() => {
            btn.innerText = originalText;
            btn.disabled = false;
            btn.classList.remove('bg-aura-success', 'shadow-green-200');
            btn.classList.add('bg-aura-secondary', 'shadow-red-200');
            feedback.classList.add('hidden');
        }, 1000);
    }, 500);
};

const updateItemQuantity = (index, newQty) => {
    if (newQty < 1) newQty = 1;
    cart[index].quantity = newQty;
    updateCartUI();
};

const removeItem = (index) => {
    // Remove Item Animation (D. Cart Page)
    const itemRow = document.getElementById(`cart-item-${index}`);
    itemRow.style.transform = 'translateX(-100%)';
    itemRow.style.opacity = '0';

    setTimeout(() => {
        cart.splice(index, 1);
        updateCartUI();
    }, 300);
};

const updateCartUI = () => {
    const container = document.getElementById('cart-items-container');
    const emptyMessage = document.getElementById('empty-cart-message');

    if (cart.length === 0) {
        container.innerHTML = '';
        emptyMessage.style.display = 'block';
        document.getElementById('checkout-btn').disabled = true;
        document.getElementById('cart-subtotal').innerText = '₹0.00';
        document.getElementById('cart-total').innerText = '₹0.00';
        updateCartCount();
        return;
    }

    emptyMessage.style.display = 'none';
    let subtotal = 0;

    container.innerHTML = cart.map((item, index) => {
        const itemTotal = item.price * item.quantity;
        subtotal += itemTotal;
        return `
            <div id="cart-item-${index}" class="flex items-center space-x-4 border-b pb-4 last:border-b-0 transition-default">
                <img src="${item.image}" class="w-16 h-16 object-cover rounded-md" alt="${item.name}">
                <div class="flex-grow">
                    <h3 class="font-semibold text-aura-dark-text">${item.name} <span class="text-xs text-aura-medium-text">(${item.variant})</span></h3>
                    <p class="text-sm text-aura-medium-text">₹${item.price.toFixed(2)} ea.</p>
                </div>
                <div class="flex items-center space-x-2">
                    <button class="p-1 hover:bg-gray-100 rounded" onclick="updateItemQuantity(${index}, ${item.quantity - 1})">
                        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 12H4"></path></svg>
                    </button>
                    <span class="quantity-number text-lg font-medium w-6 text-center">${item.quantity}</span>
                    <button class="p-1 hover:bg-gray-100 rounded" onclick="updateItemQuantity(${index}, ${item.quantity + 1})">
                        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path></svg>
                    </button>
                </div>
                <p class="text-lg font-bold w-20 text-right">₹${itemTotal.toFixed(2)}</p>
                <button class="text-aura-secondary hover:text-red-700 transition-default p-1" onclick="removeItem(${index})">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                </button>
            </div>
        `;
    }).join('');

    // Animate Subtotal/Total update (D. Cart Page)
    const totalEl = document.getElementById('cart-total');
    const subtotalEl = document.getElementById('cart-subtotal');
    animateNumber(subtotalEl, subtotal);
    animateNumber(totalEl, subtotal); // Shipping is free, so total = subtotal

    document.getElementById('checkout-btn').disabled = false;
    updateCartCount();
};

// Utility function for number animation (D. Cart Page)
const animateNumber = (element, targetValue) => {
    const startValue = parseFloat(element.innerText.replace('₹', ''));
    const duration = 300;
    let startTime = null;

    const step = (timestamp) => {
        if (!startTime) startTime = timestamp;
        const progress = timestamp - startTime;
        const percentage = Math.min(progress / duration, 1);
        const currentValue = startValue + (targetValue - startValue) * percentage;
        element.innerText = `₹${currentValue.toFixed(2)}`;

        if (percentage < 1) {
            window.requestAnimationFrame(step);
        }
    };
    window.requestAnimationFrame(step);
};

// --- CHECKOUT LOGIC (E. Checkout Pages) ---

// New: Check Auth before starting checkout
const checkAuthAndStartCheckout = () => {
    if (isLoggedIn) {
        startCheckout();
    } else {
        openLoginModal();
        showTempFeedback('Login is required to proceed to checkout.', 'error');
    }
}

const startCheckout = () => {
    checkoutStep = 1;
    updateCheckoutUI();
    renderPage('checkoutPages');
};

const prevCheckoutStep = () => {
    if (checkoutStep > 1) {
        checkoutStep--;
        updateCheckoutUI();
    }
};

const nextCheckoutStep = () => {
    // Simple form validation mock
    const formContainerId = checkoutStep === 1 ? 'checkout-shipping-page' : 'checkout-payment-page';
    const form = document.getElementById(formContainerId)?.querySelector('form');
    if (form && !form.reportValidity()) return;

    if (checkoutStep < 3) {
        checkoutStep++;
        updateCheckoutUI();
    }
};

const updateCheckoutUI = () => {
    const stepWrapper = document.getElementById('step-wrapper');
    const stepDots = document.querySelectorAll('.step-dot');
    const stepLabels = document.querySelectorAll('#checkout-progress > div > span');

    // Slide Transition (E. Checkout Pages)
    stepWrapper.style.transform = `translateX(-${(checkoutStep - 1) * 33.333}%`;

    // Update Progress Indicator
    stepDots.forEach((dot, index) => {
        dot.classList.remove('bg-aura-primary', 'text-white', 'bg-gray-300', 'text-gray-600');
        stepLabels[index].classList.remove('text-aura-primary', 'text-gray-500');
        if (index < checkoutStep) {
            dot.classList.add('bg-aura-primary', 'text-white');
            stepLabels[index].classList.add('text-aura-primary');
        } else {
            dot.classList.add('bg-gray-300', 'text-gray-600');
            stepLabels[index].classList.add('text-gray-500');
        }
    });

    // Specific Step Setup
    if (checkoutStep === 3) {
        // Populate Review Page
        const reviewContainer = document.getElementById('review-items-container');
        reviewContainer.innerHTML = cart.map(item => `
            <div class="flex justify-between text-sm">
                <span class="text-aura-dark-text">${item.quantity}x ${item.name}</span>
                <span class="font-medium">₹${(item.price * item.quantity).toFixed(2)}</span>
            </div>
        `).join('');

        const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
        document.getElementById('review-subtotal').innerText = `₹${subtotal.toFixed(2)}`;
        document.getElementById('review-total').innerText = `₹${subtotal.toFixed(2)}`;
    }
};

const selectPayment = (method) => {
    document.querySelectorAll('.payment-option').forEach(el => {
        el.classList.remove('selected-payment', 'border-aura-primary');
        el.classList.add('border-gray-200');
    });
    document.querySelector(`.payment-option[data-method="${method}"]`).classList.add('selected-payment', 'border-aura-primary');

    // Payment Field Slide Down/Up Animation (E. Checkout Pages)
    const cardForm = document.getElementById('card-form');
    // Card form is shown for 'card' only
    if (method === 'card') {
        cardForm.style.maxHeight = '500px';
        cardForm.style.padding = '1rem';
    } else {
        cardForm.style.maxHeight = '0';
        cardForm.style.padding = '0';
    }
};

// --- I. CUSTOM ANIMATION (Truck Pickup) & FINAL ORDER ---

const placeOrder = async () => {
    const btn = document.querySelector('#checkout-review-page button');
    // Squish and Release Animation (D. Cart Page)
    btn.style.transform = 'scaleX(0.9)';
    setTimeout(() => btn.style.transform = 'scaleX(1.0)', 150);

    // Start Custom Animation
    const overlay = document.getElementById('truck-animation-overlay');
    const capsule = document.getElementById('animation-capsule');
    const scene = document.getElementById('truck-scene');
    const box = document.getElementById('animated-box');
    const doorLeft = document.getElementById('door-left');
    const doorRight = document.getElementById('door-right');
    const message = document.getElementById('processing-message');

    overlay.classList.add('active');

    // 1. Truck enters
    scene.style.animation = 'truck-enter 1s ease-out forwards';
    scene.style.left = '10%'; // Initial position for animation

    await new Promise(r => setTimeout(r, 1000));

    // 2. Truck doors open (Spring animation handled by CSS transition)
    doorLeft.classList.add('door-open');
    doorRight.classList.add('door-open');

    await new Promise(r => setTimeout(r, 600));

    // 3. Box slides in
    box.style.transition = 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
    box.style.opacity = 1;
    box.style.transform = 'translate(-50%, -50%) translateY(0)'; // Box now visible

    await new Promise(r => setTimeout(r, 800));

    // 4. Truck doors close
    doorLeft.classList.remove('door-open');
    doorRight.classList.remove('door-open');

    await new Promise(r => setTimeout(r, 600));

    // 5. Truck drives off
    scene.style.animation = 'truck-exit 0.8s ease-in forwards';
    scene.style.transform = 'translateX(150%)';

    // Morph capsule to message
    capsule.style.width = '300px';
    capsule.style.height = '60px';
    scene.style.opacity = 0;
    message.style.opacity = 1;

    await new Promise(r => setTimeout(r, 1200));

    // Final step: switch page and hide overlay
    const orderId = `#ZNT-${Math.floor(Math.random() * 900000) + 100000}`;
    const orderTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0).toFixed(2);

    // NEW: Save the order
    orders.unshift({
        id: orderId,
        date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }),
        status: 'Processing',
        total: orderTotal,
        items: JSON.parse(JSON.stringify(cart)) // Deep copy of cart items
    });
    saveState('orders', orders); // Save orders to localStorage

    document.getElementById('order-id').innerText = orderId;
    cart = []; // Clear cart
    updateCartCount();

    // Confetti Burst (F. Order Confirmation) - Start pulse animation
    document.getElementById('order-id').classList.add('pulse-animation');
    setTimeout(() => {
        document.getElementById('order-id').classList.remove('pulse-animation');
    }, 3000); // 3 pulses

    overlay.classList.remove('active');
    renderPage('confirmationPage');
};

// --- UTILITY FOR NON-BLOCKING FEEDBACK ---

/**
 * Displays a temporary, non-blocking feedback message.
 * @param {string} message 
 * @param {'success'|'error'} type 
 */
const showTempFeedback = (message, type) => {
    const container = document.getElementById('feedback-container');
    const colorClass = type === 'success' ? 'bg-green-100 text-aura-success border-green-300' : 'bg-red-100 text-aura-error border-red-300';
    const icon = type === 'success' ? 
        '<svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>' :
        '<svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>';

    const feedbackEl = document.createElement('div');
    feedbackEl.className = `p-4 border-2 rounded-xl shadow-lg flex items-center transition-all duration-300 transform translate-x-full opacity-0 ${colorClass}`;
    feedbackEl.innerHTML = icon + message;

    container.appendChild(feedbackEl);

    // Animate in
    setTimeout(() => {
        feedbackEl.classList.remove('translate-x-full', 'opacity-0');
    }, 50);

    // Animate out and remove after 3 seconds
    setTimeout(() => {
        feedbackEl.classList.add('translate-x-full', 'opacity-0');
        feedbackEl.addEventListener('transitionend', () => {
            feedbackEl.remove();
        });
    }, 3000);
};


// --- ORDER MANAGEMENT LOGIC (G & H) ---

const renderOrdersPage = () => {
    const container = document.getElementById('orders-list-container');
    const emptyMessage = document.getElementById('empty-orders-message');

    if (orders.length === 0) {
        container.innerHTML = '';
        emptyMessage.classList.remove('hidden');
        return;
    }

    emptyMessage.classList.add('hidden');

    const orderHtml = orders.map((order, index) => {
        let statusColor = 'text-aura-primary';
        let statusBg = 'bg-indigo-100';
        let actionButton = `<button onclick="trackOrder('${order.id}')" class="px-3 py-1 text-sm bg-aura-primary text-white rounded-lg hover:bg-aura-primary-dark transition-default mr-2">Track</button>`;
        
        if (order.status === 'Shipped') {
            statusColor = 'text-aura-success';
            statusBg = 'bg-green-100';
        } else if (order.status === 'Cancelled') {
            statusColor = 'text-aura-error';
            statusBg = 'bg-red-100';
            actionButton = `<span class="text-sm text-aura-error">Cancelled</span>`;
        } else if (order.status === 'Processing') {
            // CANCELLATION BUTTON FIXED: uses order.id and calls cancelOrder
            actionButton += `<button onclick="cancelOrder('${order.id}')" class="px-3 py-1 text-sm bg-gray-200 text-aura-dark-text rounded-lg hover:bg-gray-300 transition-default">Cancel</button>`;
        }

        return `
            <div id="order-card-${order.id.replace('#', '')}" class="p-4 border border-gray-100 rounded-xl shadow-md flex flex-col sm:flex-row justify-between items-start sm:items-center transition-all duration-300">
                <div>
                    <p class="font-bold text-lg text-aura-dark-text">${order.id}</p>
                    <p class="text-sm text-aura-medium-text">Placed on: ${order.date}</p>
                    <p class="text-sm font-semibold">Total: <span class="text-aura-primary">₹${order.total}</span></p>
                </div>
                <div class="mt-3 sm:mt-0 flex items-center space-x-4">
                    <span class="px-3 py-1 rounded-full ${statusBg} ${statusColor} text-xs font-semibold">${order.status}</span>
                    <div>${actionButton}</div>
                </div>
            </div>
        `;
    }).join('');

    container.innerHTML = orderHtml;
};

const trackOrder = (orderId) => {
    const order = orders.find(o => o.id === orderId);
    if (!order) return;
    
    document.getElementById('tracking-order-id').innerText = orderId;
    const trackingContainer = document.getElementById('tracking-details');
    
    const steps = [
        { name: 'Order Placed', time: '5 minutes ago', status: 'Shipped', current: false },
        { name: 'Processing', time: 'Currently', status: 'Processing', current: true },
        { name: 'Quality Check', time: 'Expected 24 hrs', status: 'Processing', current: false },
        { name: 'Shipped', time: 'Expected 2-4 days', status: 'Pending', current: false },
        { name: 'Delivered', time: 'Expected 5-7 days', status: 'Pending', current: false }
    ];

    const currentStepIndex = steps.findIndex(step => order.status.includes(step.status));
    
    const trackingHtml = steps.map((step, index) => {
        const isActive = index <= currentStepIndex;
        const lineClass = index < steps.length - 1 ? (isActive ? 'bg-aura-primary' : 'bg-gray-300') : 'hidden';
        const dotClass = isActive ? 'bg-aura-primary text-white' : 'bg-gray-300 text-gray-500';

        return `
            <div class="flex items-start">
                <div class="flex flex-col items-center mr-6">
                    <div class="w-8 h-8 rounded-full ${dotClass} flex items-center justify-center font-bold transition-default transform ${step.current ? 'scale-110 shadow-md' : ''}">
                        ${isActive ? '<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>' : (index + 1)}
                    </div>
                    <div class="w-1 ${lineClass} h-16"></div>
                </div>
                <div class="pb-8">
                    <h3 class="font-bold text-lg ${isActive ? 'text-aura-dark-text' : 'text-gray-500'}">${step.name}</h3>
                    <p class="text-sm text-aura-medium-text">${step.time}</p>
                </div>
            </div>
        `;
    }).join('');

    trackingContainer.innerHTML = `<div class="flex flex-col">${trackingHtml}</div>`;
    renderPage('trackOrderPage');
};

const cancelOrder = (orderId) => {
    const orderIndex = orders.findIndex(o => o.id === orderId);
    const orderElement = document.getElementById(`order-card-${orderId.replace('#', '')}`);

    if (orderIndex !== -1 && orders[orderIndex].status === 'Processing') {
        
        if (orderElement) {
            // 1. Start Animation (Cancel Animation)
            orderElement.classList.add('order-cancel-animation');

            // 2. Update data and re-render AFTER animation completes
            setTimeout(() => {
                orders[orderIndex].status = 'Cancelled';
                saveState('orders', orders); // Save updated orders to localStorage
                showTempFeedback(`Order ${orderId} successfully cancelled!`, 'success');
                renderOrdersPage();
            }, 600); // Matches animation duration
        }

    } else if (orderIndex !== -1 && orders[orderIndex].status !== 'Processing') {
         showTempFeedback(`Cannot cancel order ${orderId}. Status is ${orders[orderIndex].status}.`, 'error');
    }
};


// --- EVENT LISTENERS & INITIALIZATION ---

document.addEventListener('DOMContentLoaded', () => {
    renderPage('homePage'); // UPDATED: Start on the Home Page

    // Set up Filter/Sort Logic (B. Categories Page)
    document.querySelectorAll('.category-filter-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            document.querySelectorAll('.category-filter-btn').forEach(b => {
                b.classList.remove('bg-aura-primary', 'text-white', 'active-filter');
                b.classList.add('bg-white', 'text-aura-dark-text');
            });
            e.target.classList.add('bg-aura-primary', 'text-white', 'active-filter');
            e.target.classList.remove('bg-white', 'text-aura-dark-text');
            filterProducts(e.target.dataset.category);
        });
    });

    document.getElementById('sort-dropdown').addEventListener('change', (e) => {
        filterProducts(document.querySelector('.active-filter').dataset.category);
    });

    // Initial Product Render for Categories Page (used when clicking Shop All)
    renderProducts(document.getElementById('all-products-grid'), productsData);

    // Handle Navigation between checkout steps
    document.getElementById('shipping-form').addEventListener('submit', (e) => {
        e.preventDefault();
        nextCheckoutStep();
    });
});

const filterProducts = (category) => {
    const grid = document.getElementById('all-products-grid');
    // Product Listing Reload Animation (B. Categories Page)
    grid.style.opacity = 0;
    grid.style.transform = 'translateY(10px)';

    setTimeout(() => {
        const filtered = category === 'All'
            ? productsData
            : productsData.filter(p => p.category === category);

        // Apply Sorting
        const sortValue = document.getElementById('sort-dropdown').value;
        filtered.sort((a, b) => {
            if (sortValue === 'name-asc') return a.name.localeCompare(b.name);
            if (sortValue === 'price-asc') return a.price - b.price;
            if (sortValue === 'price-desc') return b.price - a.price;
            return 0;
        });

        renderProducts(grid, filtered);
        // Fade back in
        grid.style.opacity = 1;
        grid.style.transform = 'translateY(0)';
    }, 300);
};

// Expose functions globally for HTML event handlers
window.renderPage = renderPage;
window.viewProduct = viewProduct;
window.changeQuantity = changeQuantity;
window.updateVariant = updateVariant;
window.addToCart = addToCart;
window.updateItemQuantity = updateItemQuantity;
window.removeItem = removeItem;
window.checkAuthAndStartCheckout = checkAuthAndStartCheckout;
window.nextCheckoutStep = nextCheckoutStep;
window.prevCheckoutStep = prevCheckoutStep;
window.selectPayment = selectPayment;
window.placeOrder = placeOrder;
window.trackOrder = trackOrder;
window.cancelOrder = cancelOrder;
window.toggleAuth = toggleAuth;
window.openLoginModal = openLoginModal;
window.closeLoginModal = closeLoginModal;
window.toggleAuthMode = toggleAuthMode;
window.simulateLogin = simulateLogin;
window.simulateRegister = simulateRegister;
window.simulateLogout = simulateLogout;