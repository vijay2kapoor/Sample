// Sample product data (inspired by a smoothie shop)
const products = [
    { id: 1, name: 'Berry Blast', category: 'fruit', price: 5.99, description: 'A mix of strawberries, blueberries, and bananas.', image: 'https://images.unsplash.com/photo-1505252585461-9044ba741705?w=300' },
    { id: 2, name: 'Green Goddess', category: 'green', price: 6.49, description: 'Spinach, kale, apple, and lemon.', image: 'https://images.unsplash.com/photo-1553909489-cd47e9c3b90c?w=300' },
    { id: 3, name: 'Tropical Paradise', category: 'fruit', price: 7.99, description: 'Pineapple, mango, and coconut.', image: 'https://images.unsplash.com/photo-1553909489-cd47e9c3b90c?w=300' },
    { id: 4, name: 'Kale Kick', category: 'green', price: 5.49, description: 'Kale, cucumber, and ginger.', image: 'https://images.unsplash.com/photo-1553909489-cd47e9c3b90c?w=300' },
    { id: 5, name: 'Citrus Burst', category: 'fruit', price: 6.99, description: 'Orange, grapefruit, and lime.', image: 'https://images.unsplash.com/photo-1553909489-cd47e9c3b90c?w=300' },
];

let cart = [];
let cartTotal = 0;

// Load products into the DOM
function loadProducts(filter = 'all') {
    const productsContainer = document.getElementById('products');
    productsContainer.innerHTML = '';
    const filteredProducts = filter === 'all' ? products : products.filter(p => p.category === filter);
    filteredProducts.forEach(product => {
        const productDiv = document.createElement('div');
        productDiv.className = 'product';
        productDiv.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p>${product.description}</p>
            <p>$${product.price.toFixed(2)}</p>
            <button onclick="addToCart(${product.id})">Add to Cart</button>
        `;
        productsContainer.appendChild(productDiv);
    });
}

// Filter products
function filterProducts(category) {
    loadProducts(category);
}

// Add to cart
function addToCart(id) {
    const product = products.find(p => p.id === id);
    cart.push(product);
    cartTotal += product.price;
    updateCart();
}

// Update cart display
function updateCart() {
    const cartItems = document.getElementById('cart-items');
    cartItems.innerHTML = '';
    cart.forEach(item => {
        const itemDiv = document.createElement('div');
        itemDiv.className = 'cart-item';
        itemDiv.innerHTML = `<span>${item.name}</span><span>$${item.price.toFixed(2)}</span>`;
        cartItems.appendChild(itemDiv);
    });
    document.getElementById('cart-total').textContent = cartTotal.toFixed(2);
    document.querySelector('.cart-toggle').textContent = `Cart (${cart.length})`;
}

// Toggle cart visibility
function toggleCart() {
    document.getElementById('cart').classList.toggle('open');
}

// Checkout (placeholder)
function checkout() {
    alert('Checkout functionality not implemented yet!');
}

// Initialize
loadProducts();