const books = {
    1: {
        title: "To Kill a Mockingbird",
        author: "Harper Lee",
        description: "A gripping and heart-wrenching story of racial injustice and childhood innocence in the American South. Through the eyes of young Scout Finch, we witness her father's courageous defense of a black man wrongly accused of a terrible crime.",
        type: "Classic, Fiction",
        price: "Rs.750.00",
        rating: 9.0,
        image: "https://m.media-amazon.com/images/I/71FxgtFKcQL._AC_UF1000,1000_QL80_.jpg"
    },
    2: {
        title: "1984",
        author: "George Orwell",
        description: "A dystopian social science fiction novel that examines the consequences of totalitarianism, mass surveillance, and repressive regimentation of all persons and behaviors within society.",
        type: "Dystopian, Science Fiction",
        price: "Rs.680.00",
        rating: 5.0,
        image: "https://m.media-amazon.com/images/I/71kxa1-0mfL._AC_UF1000,1000_QL80_.jpg"
    },
    3: {
        title: "Pride and Prejudice",
        author: "Jane Austen",
        description: "A romantic novel of manners that depicts the emotional development of protagonist Elizabeth Bennet, who learns the error of making hasty judgments and comes to appreciate the difference between the superficial and the essential.",
        type: "Romance, Classic",
        price: "Rs.620.00",
        rating: 8.0,
        image: "https://m.media-amazon.com/images/I/71Q1tPupKjL._AC_UF1000,1000_QL80_.jpg"
    },
    4: {
        title: "The Hobbit",
        author: "J.R.R. Tolkien",
        description: "A fantasy novel that follows the quest of home-loving Bilbo Baggins, who is swept into an epic quest to reclaim the lost Dwarf Kingdom of Erebor from the fearsome dragon Smaug.",
        type: "Fantasy, Adventure",
        price: "Rs.850.00",
        rating: 7.0,
        image: "https://tse3.mm.bing.net/th/id/OIP.2rEyDZToTEGLPYNKG4AGGQHaKX?rs=1&pid=ImgDetMain&o=7&rm=3"
    },
    5: {
        title: "The Kite Runner",
        author: "Khaled Hosseini",
        description: "A powerful story of friendship, betrayal, and redemption set against the backdrop of Afghanistan's turbulent history, from the fall of the monarchy to the rise of the Taliban regime.",
        type: "Historical Fiction, Drama",
        price: "Rs.800.00",
        rating: 6.0,
        image: "https://www.bookishelf.com/wp-content/uploads/2020/02/Book-Review-The-Kite-Runner-by-Khaled-Hosseini.jpg"
    },
    6: {
        title: "The Hunger Games",
        author: "Suzanne Collins",
        description: "A dystopian novel set in a post-apocalyptic nation where teenagers are selected to participate in a televised death match called the Hunger Games, which the government uses to control the population.",
        type: "Dystopian, Young Adult",
        price: "Rs.780.00",
        rating: 5.0,
        image: "https://m.media-amazon.com/images/I/91IMwiZCOHL._SL1500_.jpg"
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
                
             
                document.querySelector('.modal-rating-slider').value = book.rating;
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