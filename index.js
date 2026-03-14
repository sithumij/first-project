
const books = {
    1: {
        title: "Famous Five",
        author: "Enid Blyton",
        description: "Join Julian, Dick, Anne, George and Timmy the dog as they embark on exciting adventures, solve mysteries, and uncover secrets in this classic children's adventure series.",
        type: "Adventure, Children's Fiction",
        price: "Rs.500.00",
        rating: 8.2,
        image: "https://tse2.mm.bing.net/th/id/OIP.tvO4VdHjPlTxTVxwg5qWoQHaLX?rs=1&pid=ImgDetMain&o=7&rm=3"
    },
    2: {
        title: "Harry Potter",
        author: "J.K. Rowling",
        description: "Follow the magical journey of Harry Potter, a young wizard who discovers his true heritage and battles the dark forces that threaten the wizarding world.",
        type: "Fantasy, Young Adult",
        price: "Rs.1225.00",
        rating: 9.5,
        image: "https://m.media-amazon.com/images/I/81YOuOGFCJL._AC_UF1000,1000_QL80_.jpg"
    },
    3: {
        title: "One Hundred Years of Solitude",
        author: "Gabriel García Márquez",
        description: "A masterpiece of magical realism that tells the multi-generational story of the Buendía family in the mythical town of Macondo.",
        type: "Magical Realism, Literary Fiction",
        price: "Rs.975.00",
        rating: 9.0,
        image: "https://m.media-amazon.com/images/I/91GoCrV6emL.jpg"
    },
    4: {
        title: "The Alchemist",
        author: "Paulo Coelho",
        description: "A philosophical novel that follows Santiago, an Andalusian shepherd boy, on his journey to find a worldly treasure and discover his Personal Legend.",
        type: "Philosophical Fiction, Adventure",
        price: "Rs.550.00",
        rating: 8.7,
        image: "https://m.media-amazon.com/images/I/71zHDXu1TaL._AC_UF1000,1000_QL80_.jpg"
    },
    5: {
        title: "The Little Prince",
        author: "Antoine de Saint-Exupéry",
        description: "A poetic tale about a young prince who visits various planets in space, including Earth, and addresses themes of loneliness, friendship, love, and loss.",
        type: "Classic, Philosophical Fiction",
        price: "Rs.865.00",
        rating: 9.3,
        image: "https://m.media-amazon.com/images/I/711MYEbNGVL._SY466_.jpg"
    },
    6: {
        title: "Wimpy Kids",
        author: "Jeff Kinney",
        description: "The hilarious adventures of Greg Heffley as he navigates the challenges of middle school, family life, and friendship in his signature wimpy style.",
        type: "Humor, Children's Fiction",
        price: "Rs.1000.00",
        rating: 8.0,
        image: "https://m.media-amazon.com/images/I/71zl4XJfvaL._SY342_.jpg"
    }
};


let cart = JSON.parse(localStorage.getItem('cart')) || [];
const cartIcon = document.getElementById('cartIcon');
const cartModal = document.getElementById('cartModal');
const closeCartBtn = document.getElementById('closeCart');
const cartItemsContainer = document.getElementById('cartItems');
const emptyCartMessage = document.getElementById('emptyCart');
const cartTotalElement = document.getElementById('cartTotal');
const cartCountElement = document.querySelector('.cart-count');


const modal = document.getElementById('bookModal');
const closeModalBtn = document.getElementById('closeModal');
const bookCards = document.querySelectorAll('.book-card');
const modalAddToCartBtn = document.getElementById('modalAddToCart');
let currentBookId = null;


document.addEventListener('DOMContentLoaded', function() {
    updateCart();
    setupEventListeners();
    setupImageMap();
});


function setupEventListeners() {
    
    bookCards.forEach(card => {
        card.addEventListener('click', function(e) {
            if (e.target.classList.contains('buy-btn')) {
                return;
            }
            
            const bookId = this.getAttribute('data-book');
            currentBookId = bookId;
            const book = books[bookId];
            
            if (book) {
                document.getElementById('modalBookImage').src = book.image;
                document.getElementById('modalBookTitle').textContent = book.title;
                document.getElementById('modalBookAuthor').textContent = `by ${book.author}`;
                document.getElementById('modalBookDescription').textContent = book.description;
                document.getElementById('modalBookType').textContent = book.type;
                document.getElementById('modalBookPrice').textContent = book.price;
                
                document.querySelector('.rating-slider').value = book.rating;
                document.getElementById('modalRatingValue').textContent = `${book.rating} / 10`;
                document.getElementById('modalBookRating').textContent = `${book.rating}/10`;
                
                if (isBookInCart(bookId)) {
                    modalAddToCartBtn.textContent = 'Added to Cart';
                    modalAddToCartBtn.classList.add('added');
                } else {
                    modalAddToCartBtn.textContent = 'Add to Cart';
                    modalAddToCartBtn.classList.remove('added');
                }
                
                modal.classList.add('active');
                document.body.style.overflow = 'hidden';
            }
        });
    });

    
    closeModalBtn.addEventListener('click', function() {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
    });

    
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            modal.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    });


    modalAddToCartBtn.addEventListener('click', function() {
        if (currentBookId) {
            addToCart(currentBookId);
            
            this.textContent = 'Added to Cart';
            this.classList.add('added');
            
            const cardButton = document.querySelector(`.book-card[data-book="${currentBookId}"] .buy-btn`);
            if (cardButton) {
                cardButton.textContent = 'Added to Cart';
                cardButton.classList.add('added');
            }
        }
    });

    
    document.querySelectorAll('.buy-btn').forEach(button => {
        button.addEventListener('click', function(e) {
            e.stopPropagation();
            
            const bookCard = this.closest('.book-card');
            const bookId = bookCard.getAttribute('data-book');
            
            addToCart(bookId);
            
            this.textContent = 'Added to Cart';
            this.classList.add('added');
            
            if (currentBookId === bookId) {
                modalAddToCartBtn.textContent = 'Added to Cart';
                modalAddToCartBtn.classList.add('added');
            }
        });
    });

    cartIcon.addEventListener('click', function() {
        cartModal.classList.add('active');
    });

   
    closeCartBtn.addEventListener('click', function() {
        cartModal.classList.remove('active');
    });
}


function setupImageMap() {
    const areas = document.querySelectorAll('map area');
    const tooltip = document.getElementById('mapTooltip');
    const heroImage = document.querySelector('.hero-image img');
    
    areas.forEach(area => {
        area.addEventListener('mouseenter', function(e) {
            const title = this.getAttribute('title');
            tooltip.textContent = title;
            tooltip.classList.add('active');
            
            
            const rect = heroImage.getBoundingClientRect();
            const coords = this.getAttribute('coords').split(',');
            const x = parseInt(coords[0]) + rect.left;
            const y = parseInt(coords[1]) + rect.top;
            
            tooltip.style.left = x + 'px';
            tooltip.style.top = (y - 40) + 'px';
        });
        
        area.addEventListener('mouseleave', function() {
            tooltip.classList.remove('active');
        });
    });
}


function addToCart(bookId) {
    const book = books[bookId];
    
    const existingItem = cart.find(item => item.id === bookId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: bookId,
            title: book.title,
            price: book.price,
            image: book.image,
            quantity: 1
        });
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCart();
    showCartNotification(`${book.title} added to cart!`);
}


function removeFromCart(bookId) {
    cart = cart.filter(item => item.id !== bookId);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCart();
}


function updateCart() {
    const totalItems = cart.reduce((total, item) => total + (item.quantity || 1), 0);
    cartCountElement.textContent = totalItems;
    
    cartItemsContainer.innerHTML = '';
    
    if (cart.length === 0) {
        cartItemsContainer.appendChild(emptyCartMessage);
    } else {
        emptyCartMessage.remove();
        
        cart.forEach(item => {
            const cartItem = document.createElement('div');
            cartItem.className = 'cart-item';
            
            const priceValue = parseFloat(item.price.replace('Rs.', '').replace(',', ''));
            const totalPrice = priceValue * item.quantity;
            
            cartItem.innerHTML = `
                <img src="${item.image}" alt="${item.title}" class="cart-item-image">
                <div class="cart-item-details">
                    <div class="cart-item-title">${item.title}</div>
                    <div class="cart-item-price">${item.price} x ${item.quantity}</div>
                    <div class="cart-item-total">Rs.${totalPrice.toFixed(2)}</div>
                    <button class="cart-item-remove" data-id="${item.id}">Remove</button>
                </div>
            `;
            
            cartItemsContainer.appendChild(cartItem);
        });
        
       
        document.querySelectorAll('.cart-item-remove').forEach(button => {
            button.addEventListener('click', function() {
                const bookId = this.getAttribute('data-id');
                removeFromCart(bookId);
                
                
                const cardButton = document.querySelector(`.book-card[data-book="${bookId}"] .buy-btn`);
                if (cardButton) {
                    cardButton.textContent = 'Add to Cart';
                    cardButton.classList.remove('added');
                }
                
                if (currentBookId === bookId) {
                    modalAddToCartBtn.textContent = 'Add to Cart';
                    modalAddToCartBtn.classList.remove('added');
                }
            });
        });
    }
    
 
    const total = cart.reduce((sum, item) => {
        const priceValue = parseFloat(item.price.replace('Rs.', '').replace(',', ''));
        return sum + (priceValue * item.quantity);
    }, 0);
    
    cartTotalElement.textContent = `Rs.${total.toFixed(2)}`;
}


function isBookInCart(bookId) {
    return cart.some(item => item.id === bookId);
}


function showCartNotification(message) {
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background-color: #52AD56;
        color: white;
        padding: 12px 20px;
        border-radius: 5px;
        box-shadow: 0 3px 10px rgba(0,0,0,0.2);
        z-index: 1002;
        transition: transform 0.3s ease;
        transform: translateY(100px);
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.transform = 'translateY(0)';
    }, 10);
    
    setTimeout(() => {
        notification.style.transform = 'translateY(100px)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}