Zenith Goods: Curated Minimalist E-Commerce Store

Zenith Goods is a responsive, single-page application (SPA) designed to showcase modern e-commerce principles, minimalist design, and smooth user interactions using only HTML, Tailwind CSS, and vanilla JavaScript. It simulates a full shopping workflow from product browsing to order placement and tracking.

Features

This project demonstrates several core front-end concepts and features:

Responsive Design: Fully optimized layout for mobile, tablet, and desktop viewports.

Client-Side Routing: Simulated multi-page structure using JavaScript to hide/show sections (Home, Shop, Product, Cart, Orders) without requiring a server reload.

Authentication Flow (Mock): Includes a simulated login/registration modal to protect the checkout process.

Shopping Cart Logic: Add, remove, and update quantities of items with persistent storage (using localStorage).

Multi-Step Checkout: Guided checkout flow (Shipping > Payment > Review) with responsive UI transitions.

Order Management: Orders are saved locally, and users can view the order history and track/cancel recent orders.

Custom CSS Animations: Includes unique CSS keyframe animations for checkout (e.g., the order confirmation "Truck Pickup" animation) and UI feedback (e.g., product card fade-in).

Filtering and Sorting: Functionality on the main shop page to filter products by category and sort by name/price.
 Technology Stack

HTML5: Core page structure.

Tailwind CSS (CDN): Used exclusively for utility-first styling and responsive design.

Vanilla JavaScript (ES6+): Handles all logic, state management, routing, local storage, and DOM manipulation.

🚀 Getting Started

Since this is a client-side application, getting it running locally is simple.

Prerequisites

You only need a modern web browser and a code editor (like VS Code).

Local Installation

Clone the Repository:

git clone [Your Repository URL Here]
cd Zenith-Project


Open in VS Code:

code .


Launch with Live Server:

In VS Code, install the Live Server extension by Ritwick Dey.

Right-click on index.html in the file explorer and select Open with Live Server.

The application will open in your default browser, providing live reloading whenever you save changes to index.html, style.css, or script.js.

 Project Structure

This project follows the standard separation of concerns:
Zenith-Project/
├── index.html     # Main structural markup and content
├── style.css      # Custom CSS rules and animations
└── script.js      # All JavaScript application logic (state, routing, cart, orders)

