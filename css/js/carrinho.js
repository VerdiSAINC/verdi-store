// ============================================
// VERDI - Shopping Cart Functionality
// ============================================

// Cart key for localStorage
const CART_KEY = 'verdi_cart';

// Get cart from localStorage
function getCart() {
    const cart = localStorage.getItem(CART_KEY);
    return cart ? JSON.parse(cart) : [];
}

// Save cart to localStorage
function saveCart(cart) {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
    updateCartCountDisplay();
}

// Add product to cart
function addToCart(productId, quantity = 1) {
    const product = getProductById(productId);
    if (!product) {
        console.error('Product not found:', productId);
        return false;
    }
    
    const cart = getCart();
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            quantity: quantity,
            image: product.images[0]
        });
    }
    
    saveCart(cart);
    
    // Show feedback
    alert(`${product.name} added to cart!`);
    
    return true;
}

// Remove item from cart
function removeFromCart(productId) {
    let cart = getCart();
    cart = cart.filter(item => item.id !== productId);
    saveCart(cart);
    return cart;
}

// Update item quantity
function updateQuantity(productId, newQuantity) {
    if (newQuantity < 1) {
        return removeFromCart(productId);
    }
    
    const cart = getCart();
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity = newQuantity;
        saveCart(cart);
    }
    return cart;
}

// Get cart total
function getCartTotal() {
    const cart = getCart();
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
}

// Clear entire cart
function clearCart() {
    localStorage.removeItem(CART_KEY);
    updateCartCountDisplay();
}

// Render cart on carrinho.html page
function renderCart() {
    const cartContainer = document.getElementById('cartItems');
    const cartTotalElement = document.getElementById('cartTotal');
    const checkoutButton = document.getElementById('checkoutBtn');
    
    if (!cartContainer) return;
    
    const cart = getCart();
    
    if (cart.length === 0) {
        cartContainer.innerHTML = `
            <div style="text-align: center; padding: 60px;">
                <h3>Your cart is empty</h3>
                <p>Looks like you haven't added anything yet.</p>
                <a href="produtos.html" class="btn btn-primary" style="margin-top: 20px;">Start Shopping</a>
            </div>
        `;
        if (cartTotalElement) cartTotalElement.textContent = '$0.00';
        if (checkoutButton) checkoutButton.disabled = true;
        return;
    }
    
    let html = '<table style="width:100%; border-collapse: collapse;">';
    html += `
        <thead>
            <tr><th>Product</th><th>Price</th><th>Quantity</th><th>Total</th><th></th></tr>
        </thead>
        <tbody>
    `;
    
    cart.forEach(item => {
        const itemTotal = (item.price * item.quantity).toFixed(2);
        html += `
            <tr style="border-bottom: 1px solid #ddd;">
                <td style="padding: 15px;">
                    <strong>${item.name}</strong>
                </td>
                <td style="padding: 15px;">$${item.price.toFixed(2)}</td>
                <td style="padding: 15px;">
                    <input type="number" value="${item.quantity}" min="1" 
                           data-id="${item.id}" class="qty-input" 
                           style="width: 60px; padding: 5px;">
                </td>
                <td style="padding: 15px;">$${itemTotal}</td>
                <td style="padding: 15px;">
                    <button data-id="${item.id}" class="remove-item" 
                            style="background: none; border: none; color: #e53935; cursor: pointer;">🗑️</button>
                </td>
            </tr>
        `;
    });
    
    html += '</tbody></table>';
    cartContainer.innerHTML = html;
    
    const total = getCartTotal();
    if (cartTotalElement) cartTotalElement.textContent = `$${total.toFixed(2)}`;
    if (checkoutButton) checkoutButton.disabled = false;
    
    // Add event listeners for quantity inputs
    document.querySelectorAll('.qty-input').forEach(input => {
        input.addEventListener('change', (e) => {
            const productId = input.getAttribute('data-id');
            const newQty = parseInt(input.value);
            updateQuantity(productId, newQty);
            renderCart();
            updateCartCountDisplay();
        });
    });
    
    // Add event listeners for remove buttons
    document.querySelectorAll('.remove-item').forEach(button => {
        button.addEventListener('click', (e) => {
            const productId = button.getAttribute('data-id');
            removeFromCart(productId);
            renderCart();
            updateCartCountDisplay();
        });
    });
}

// Update cart count in header (defined in index.html as well)
function updateCartCountDisplay() {
    const cartCountElement = document.getElementById('cartCount');
    if (cartCountElement) {
        const cart = getCart();
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCountElement.textContent = totalItems;
    }
}

// Go to checkout
function goToCheckout() {
    const cart = getCart();
    if (cart.length === 0) {
        alert('Your cart is empty. Add some products first!');
        return;
    }
    window.location.href = 'checkout.html';
}