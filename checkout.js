let cart = JSON.parse(localStorage.getItem('cart')) || [];
let selectedPaymentMethod = 'credit';

document.addEventListener('DOMContentLoaded', function() {
    updateCheckoutPage();
    setupEventListeners();
});

function setupEventListeners() {
  
    document.querySelectorAll('.payment-method').forEach(method => {
        method.addEventListener('click', function() {
            document.querySelectorAll('.payment-method').forEach(m => {
                m.classList.remove('selected');
            });
            this.classList.add('selected');
            selectedPaymentMethod = this.getAttribute('data-method');
        });
    });

    document.getElementById('checkoutForm').addEventListener('submit', function(e) {
        e.preventDefault();
        if (cart.length === 0) {
            alert('Your cart is empty! Please add items to your cart before placing an order.');
            return;
        }
        
        
        processOrder();
    });
}


function updateCheckoutPage() {
    const orderItemsContainer = document.getElementById('orderItems');
    const cartCountElement = document.querySelector('.cart-count');
    const subtotalElement = document.getElementById('subtotal');
    const shippingElement = document.getElementById('shipping');
    const taxElement = document.getElementById('tax');
    const totalElement = document.getElementById('total');

    
    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
    cartCountElement.textContent = totalItems;

  
    orderItemsContainer.innerHTML = '';

    if (cart.length === 0) {
        orderItemsContainer.innerHTML = `
            <div class="empty-cart">
                <i class="fas fa-shopping-cart"></i>
                <p>Your cart is empty</p>
                <p><a href="catalog.html">Continue Shopping</a></p>
            </div>
        `;
    } else {
      
        cart.forEach(item => {
            const orderItem = document.createElement('div');
            orderItem.className = 'order-item';
            
            
            const priceValue = parseFloat(item.price.replace('Rs.', ''));
            const totalPrice = priceValue * item.quantity;
            
            orderItem.innerHTML = `
                <img src="${item.image}" alt="${item.title}" class="order-item-image">
                <div class="order-item-details">
                    <div class="order-item-title">${item.title}</div>
                    <div class="order-item-price">${item.price}</div>
                    <div class="order-item-quantity">Quantity: ${item.quantity}</div>
                </div>
                <div class="order-item-total">Rs.${totalPrice.toFixed(2)}</div>
                <button class="order-item-remove" data-id="${item.id}">
                    <i class="fas fa-trash"></i>
                </button>
            `;
            
            orderItemsContainer.appendChild(orderItem);
        });

        
        document.querySelectorAll('.order-item-remove').forEach(button => {
            button.addEventListener('click', function() {
                const bookId = this.getAttribute('data-id');
                removeFromCart(bookId);
            });
        });
    }

    
    const subtotal = cart.reduce((sum, item) => {
        const priceValue = parseFloat(item.price.replace('Rs.', ''));
        return sum + (priceValue * item.quantity);
    }, 0);

    const shipping = 150.00;
    const tax = subtotal * 0.08; // 8% tax
    const total = subtotal + shipping + tax;

    
    subtotalElement.textContent = `Rs.${subtotal.toFixed(2)}`;
    shippingElement.textContent = `Rs.${shipping.toFixed(2)}`;
    taxElement.textContent = `Rs.${tax.toFixed(2)}`;
    totalElement.textContent = `Rs.${total.toFixed(2)}`;
}


function removeFromCart(bookId) {
    cart = cart.filter(item => item.id !== bookId);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCheckoutPage();
}


function processOrder() {
    
    const subtotal = cart.reduce((sum, item) => {
        const priceValue = parseFloat(item.price.replace('Rs.', ''));
        return sum + (priceValue * item.quantity);
    }, 0);

    const shipping = 150.00;
    const tax = subtotal * 0.08;
    const total = subtotal + shipping + tax;

    
    const formData = new FormData(document.getElementById('checkoutForm'));
    const orderData = {
        customer: {
            firstName: formData.get('firstName'),
            lastName: formData.get('lastName'),
            email: formData.get('email'),
            phone: formData.get('phone'),
            address: formData.get('address'),
            city: formData.get('city'),
            postalCode: formData.get('postalCode')
        },
        payment: {
            method: selectedPaymentMethod
        },
        order: {
            items: cart,
            subtotal: subtotal,
            shipping: shipping,
            tax: tax,
            total: total
        }
    };

   
    console.log('Order placed:', orderData);
    

    alert('Order Completed! Thank you for your purchase.');
    
  
    cart = [];
    localStorage.setItem('cart', JSON.stringify(cart));
    window.location.href = 'index.html';
}