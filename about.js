
document.addEventListener('DOMContentLoaded', function() {
    updateCartCount();
});


function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const totalItems = cart.reduce((total, item) => total + (item.quantity || 1), 0);
    document.querySelector('.cart-count').textContent = totalItems;
}