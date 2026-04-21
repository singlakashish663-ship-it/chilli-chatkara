// Cart Logic
let cart = JSON.parse(localStorage.getItem('chilli_cart')) || [];

function updateCartCount() {
    const countElement = document.getElementById('cart-count');
    if (countElement) {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        countElement.innerText = totalItems;
    }
}

function saveCart() {
    localStorage.setItem('chilli_cart', JSON.stringify(cart));
    updateCartCount();
}

// Add to Cart
document.querySelectorAll('.add-to-cart').forEach(button => {
    button.addEventListener('click', () => {
        const id = button.getAttribute('data-id');
        const name = button.getAttribute('data-name');
        const price = parseInt(button.getAttribute('data-price'));

        const existingItem = cart.find(item => item.id === id);

        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({ id, name, price, quantity: 1 });
        }

        saveCart();
        
        // Visual feedback
        const originalText = button.innerText;
        button.innerText = 'Added!';
        button.style.background = '#2ecc71';
        setTimeout(() => {
            button.innerText = originalText;
            button.style.background = '';
        }, 1000);
    });
});

// Render Cart Page
function renderCart() {
    const tableBody = document.getElementById('cart-table-body');
    const container = document.getElementById('cart-items-container');
    const emptyMsg = document.getElementById('empty-cart-msg');
    const totalPriceElement = document.getElementById('total-price');

    if (!tableBody) return;

    if (cart.length === 0) {
        container.style.display = 'none';
        emptyMsg.style.display = 'block';
        return;
    }

    container.style.display = 'block';
    emptyMsg.style.display = 'none';
    tableBody.innerHTML = '';

    let total = 0;

    cart.forEach(item => {
        const subtotal = item.price * item.quantity;
        total += subtotal;

        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${item.name}</td>
            <td>₹${item.price}</td>
            <td>
                <button class="btn-qty" onclick="changeQty('${item.id}', -1)">-</button>
                <span style="margin: 0 10px;">${item.quantity}</span>
                <button class="btn-qty" onclick="changeQty('${item.id}', 1)">+</button>
            </td>
            <td>₹${subtotal}</td>
            <td><i class="fas fa-trash" style="color: var(--accent-color); cursor: pointer;" onclick="removeItem('${item.id}')"></i></td>
        `;
        tableBody.appendChild(row);
    });

    totalPriceElement.innerText = `₹${total}`;
}

window.changeQty = function(id, delta) {
    const item = cart.find(i => i.id === id);
    if (item) {
        item.quantity += delta;
        if (item.quantity <= 0) {
            cart = cart.filter(i => i.id !== id);
        }
        saveCart();
        renderCart();
    }
}

window.removeItem = function(id) {
    cart = cart.filter(i => i.id !== id);
    saveCart();
    renderCart();
}

// Login Logic
const loginForm = document.getElementById('login-form');
if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Login Successful! Redirecting to menu...');
        window.location.href = 'menu.html';
    });
}

// Checkout Logic
const checkoutBtn = document.getElementById('checkout-btn');
if (checkoutBtn) {
    checkoutBtn.addEventListener('click', () => {
        alert('Thank you for your order! Your spicy meal is being prepared.');
        cart = [];
        saveCart();
        renderCart();
    });
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    updateCartCount();
    renderCart();
});
