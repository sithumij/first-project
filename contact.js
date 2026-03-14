
document.addEventListener('DOMContentLoaded', function() {
    
    updateCartCount();
    
    
    setupEventListeners();
});


function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
    document.querySelector('.cart-count').textContent = totalItems;
}


function setupEventListeners() {
    
    const slider = document.getElementById("rateSlider");
    const output = document.getElementById("rateValue");
    
    slider.addEventListener("input", () => {
        output.textContent = slider.value + " / 10";
    });

    document.getElementById('contactForm').addEventListener('submit', function(e) {
        e.preventDefault();
        
     
        const formData = new FormData(this);
        const contactData = {
            name: formData.get('name'),
            gender: formData.get('gender'),
            email: formData.get('email'),
            message: formData.get('message'),
            feedback: formData.get('feedback'),
            rating: formData.get('rating')
        };
        
      
        console.log('Contact form submitted:', contactData);
        
        alert('Thank you for your message! We will get back to you soon.');
        
        this.reset();
        output.textContent = '8 / 10';
        slider.value = 8;
    });
}