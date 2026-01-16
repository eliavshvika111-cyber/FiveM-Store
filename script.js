// ================== CART DATA ==================
let cart = [];

// ================== CATEGORY SWITCH ==================
function showCategory(id) {
    const categories = document.querySelectorAll('.category');
    categories.forEach(cat => cat.classList.remove('active'));

    const target = document.getElementById(id);
    if (target) {
        target.classList.add('active');
    }
}

// ================== GANG PRICE UPDATE ==================
function updateGangPrice(select) {
    if (!select) return;

    const priceSpan = select.parentElement.querySelector('.price');
    if (!priceSpan) return;

    const price = select.value;
    priceSpan.textContent = price + '.00 USD';
}

// ================== GIFT TOGGLE ==================
function toggleGift(checkbox) {
    if (!checkbox) return;

    const giftBox = checkbox.closest('.gift-box');
    if (!giftBox) return;

    const input = giftBox.querySelector('.gift-input');
    if (!input) return;

    input.style.display = checkbox.checked ? 'block' : 'none';
}

// ================== ADD TO CART WITH GIFT ==================
function addToCartWithGift(button, name, price) {
    if (!button) return;

    const itemBox = button.parentElement;
    const giftInput = itemBox.querySelector('.gift-input');
    const giftTo = giftInput && giftInput.value.trim() !== ''
        ? giftInput.value.trim()
        : null;

    addToCart(name, price, giftTo);
}

// ================== ADD TO CART ==================
function addToCart(name, price, giftTo = null) {
    const existing = cart.find(
        item => item.name === name && item.giftTo === giftTo
    );

    if (existing) {
        existing.qty++;
    } else {
        cart.push({
            name: name,
            price: price,
            qty: 1,
            giftTo: giftTo
        });
    }

    renderCart();
}

// ================== REMOVE ITEM ==================
function removeItem(index) {
    if (index < 0 || index >= cart.length) return;

    const item = cart[index];
    item.qty--;

    if (item.qty <= 0) {
        cart.splice(index, 1);
    }

    renderCart();
}

// ================== CLEAR CART ==================
function clearCart() {
    cart.length = 0;
    renderCart();
}

// ================== RENDER CART ==================
function renderCart() {
    const cartItems = document.getElementById('cart-items');
    const totalSpan = document.getElementById('cart-total');
    const countSpan = document.getElementById('cart-count');

    if (!cartItems || !totalSpan) return;

    cartItems.innerHTML = '';
    let total = 0;
    let count = 0;

    cart.forEach((item, index) => {
        total += item.price * item.qty;
        count += item.qty;

        cartItems.innerHTML += `
            <div class="cart-item">
                <div><b>${item.name}</b></div>
                ${item.giftTo ? `<div>🎁 מתנה ל: <b>${item.giftTo}</b></div>` : ''}
                <span>${item.qty} × ${item.price}.00 USD</span>
                <button class="remove-btn" onclick="removeItem(${index})">−</button>
            </div>
        `;
    });

    totalSpan.textContent = total.toFixed(2) + ' USD';
    if (countSpan) {
        countSpan.textContent = count;
    }
}