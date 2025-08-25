document.addEventListener('DOMContentLoaded', () => {

    // --- Product Data ---
    const products = [
        { id: 1, name: 'The Shiva Sutras', price: 499, image: 'https://i.pinimg.com/1200x/4c/a3/e3/4ca3e3e74ad39c62f844db1b7326df3b.jpg', category: 'shiva' },
        { id: 2, name: 'Bhagavad Gita As It Is', price: 799, image: 'https://i.pinimg.com/1200x/16/8b/aa/168baa73729e8a5313e292851e1ebeff.jpg', category: 'vishnu' },
        { id: 3, name: 'Handcrafted Ganesha Idol', price: 1299, image: 'https://i.pinimg.com/736x/51/8f/d7/518fd76318b8d4a0b183b5631b47262b.jpg', category: 'ganesha' },
        { id: 4, name: 'Devi Mahatmyam', price: 599, image: 'https://i.pinimg.com/1200x/d2/8c/4e/d28c4e92765ef525979a9585b3312cff.jpg', category: 'devi & general' },
        { id: 5, name: 'Rudraksha Mala', price: 899, image: 'https://i.pinimg.com/1200x/1c/62/5b/1c625bd9180d5e16978cfbdaddc0b1e4.jpg', category: 'shiva' },
        { id: 6, name: 'The Upanishads', price: 699, image: 'https://i.pinimg.com/1200x/e6/46/f3/e646f3e99c3e62cc72bee14990e63118.jpg', category: 'devi & general' },
        { id: 7, name: 'Vishnu Sahasranama', price: 399, image: 'https://i.pinimg.com/736x/e2/1c/0a/e21c0a6102193aff30f9b064911b99ad.jpg', category: 'vishnu' },
        { id: 8, name: 'Ganapati Atharvashirsa', price: 299, image: 'https://m.media-amazon.com/images/I/51bGXz1wu1L._UF894,1000_QL80_.jpg', category: 'ganesha' },
    ];

    const productGrid = document.getElementById('product-grid');
    const filterButtons = document.querySelectorAll('.filter-btn');

    // --- Product Rendering & Filtering ---
    function renderProducts(filteredProducts) {
        productGrid.innerHTML = '';
        if (filteredProducts.length === 0) {
            productGrid.innerHTML = '<p>No products found in this category.</p>';
            return;
        }
        filteredProducts.forEach(product => {
            const productCard = document.createElement('div');
            productCard.className = 'product-card';
            productCard.innerHTML = `
                <img src="${product.image}" alt="${product.name}" class="product-image">
                <div class="product-info">
                    <div>
                        <h3 class="product-title">${product.name}</h3>
                        <p class="product-price">₹${product.price.toFixed(2)}</p>
                    </div>
                    <button class="add-to-cart-btn" data-id="${product.id}">Add to Cart</button>
                </div>
            `;
            productGrid.appendChild(productCard);
        });
    }

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            const filter = button.dataset.filter;
            if (filter === 'all') {
                renderProducts(products);
            } else {
                const filtered = products.filter(p => p.category === filter);
                renderProducts(filtered);
            }
        });
    });

    // Initial render
    renderProducts(products);

    // --- Cart Logic ---
    let cart = [];
    const cartIcon = document.getElementById('cart-icon');
    const cartModal = document.getElementById('cart-modal');
    const closeCartButton = cartModal.querySelector('.close-button');
    const cartCountSpan = document.getElementById('cart-count');
    const cartItemsContainer = document.getElementById('cart-items-container');
    const cartTotalSpan = document.getElementById('cart-total');

    function updateCartUI() {
        // Update cart icon count
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCountSpan.textContent = totalItems;

        // Update cart modal
        if (cart.length === 0) {
            cartItemsContainer.innerHTML = '<p class="empty-cart-message">Your cart is empty.</p>';
        } else {
            cartItemsContainer.innerHTML = cart.map(item => {
                const product = products.find(p => p.id === item.id);
                return `
                    <div class="cart-item" data-id="${item.id}">
                        <img src="${product.image}" alt="${product.name}" class="cart-item-img">
                        <div class="cart-item-details">
                            <p class="cart-item-title">${product.name}</p>
                            <p class="cart-item-price">₹${product.price.toFixed(2)}</p>
                        </div>
                        <div class="cart-item-actions">
                            <button class="quantity-btn decrease-qty">-</button>
                            <span>${item.quantity}</span>
                            <button class="quantity-btn increase-qty">+</button>
                            <button class="remove-item-btn">×</button>
                        </div>
                    </div>
                `;
            }).join('');
        }

        // Update total price
        const totalCost = cart.reduce((sum, item) => {
            const product = products.find(p => p.id === item.id);
            return sum + (product.price * item.quantity);
        }, 0);
        cartTotalSpan.textContent = totalCost.toFixed(2);
    }
    
    productGrid.addEventListener('click', e => {
        if (e.target.classList.contains('add-to-cart-btn')) {
            const productId = parseInt(e.target.dataset.id);
            const existingItem = cart.find(item => item.id === productId);
            if (existingItem) {
                existingItem.quantity++;
            } else {
                cart.push({ id: productId, quantity: 1 });
            }
            updateCartUI();
        }
    });

    cartItemsContainer.addEventListener('click', e => {
        const cartItemDiv = e.target.closest('.cart-item');
        if (!cartItemDiv) return;

        const productId = parseInt(cartItemDiv.dataset.id);
        const itemInCart = cart.find(item => item.id === productId);

        if (e.target.classList.contains('increase-qty')) {
            itemInCart.quantity++;
        } else if (e.target.classList.contains('decrease-qty')) {
            if (itemInCart.quantity > 1) {
                itemInCart.quantity--;
            } else {
                cart = cart.filter(item => item.id !== productId);
            }
        } else if (e.target.classList.contains('remove-item-btn')) {
            cart = cart.filter(item => item.id !== productId);
        }
        updateCartUI();
    });

    cartIcon.addEventListener('click', () => cartModal.classList.remove('hidden'));
    closeCartButton.addEventListener('click', () => cartModal.classList.add('hidden'));
    cartModal.addEventListener('click', e => {
        if (e.target === cartModal) cartModal.classList.add('hidden');
    });

    // --- Auth Modal Logic ---
    const authModal = document.getElementById('auth-modal');
    const openAuthBtn = document.getElementById('login-signup-btn');
    const closeAuthBtn = document.querySelector('.close-auth-modal');
    const loginForm = document.getElementById('login-form');
    const signupForm = document.getElementById('signup-form');
    const showSignupLink = document.getElementById('show-signup');
    const showLoginLink = document.getElementById('show-login');

    openAuthBtn.addEventListener('click', () => authModal.classList.remove('hidden'));
    closeAuthBtn.addEventListener('click', () => authModal.classList.add('hidden'));
    authModal.addEventListener('click', e => {
        if (e.target === authModal) authModal.classList.add('hidden');
    });

    showSignupLink.addEventListener('click', (e) => {
        e.preventDefault();
        loginForm.classList.add('hidden');
        signupForm.classList.remove('hidden');
    });

    showLoginLink.addEventListener('click', (e) => {
        e.preventDefault();
        signupForm.classList.add('hidden');
        loginForm.classList.remove('hidden');
    });
    
    document.getElementById('login-form-element').addEventListener('submit', e => e.preventDefault());
    document.getElementById('signup-form-element').addEventListener('submit', e => e.preventDefault());


    // --- Chatbot Logic ---
    const chatBubble = document.getElementById('chat-bubble');
    const chatWindow = document.getElementById('chat-window');
    const closeChat = document.getElementById('close-chat');
    const chatBody = document.getElementById('chat-body');
    const userInput = document.getElementById('user-input');
    const sendBtn = document.getElementById('send-btn');

    chatBubble.addEventListener('click', () => {
        chatWindow.classList.remove('hidden');
        chatBubble.classList.add('hidden');
        addBotMessage("Hello! How can I assist you with our spiritual collection today?");
    });
    
    closeChat.addEventListener('click', () => {
        chatWindow.classList.add('hidden');
        chatBubble.classList.remove('hidden');
    });

    function addUserMessage(message) {
        const messageEl = document.createElement('div');
        messageEl.className = 'chat-message user-message';
        messageEl.textContent = message;
        chatBody.appendChild(messageEl);
        chatBody.scrollTop = chatBody.scrollHeight;
    }

    function addBotMessage(message) {
        const messageEl = document.createElement('div');
        messageEl.className = 'chat-message bot-message';
        messageEl.textContent = message;
        chatBody.appendChild(messageEl);
        chatBody.scrollTop = chatBody.scrollHeight;
    }

    function getBotResponse(userText) {
        const text = userText.toLowerCase();
        if (text.includes('hello') || text.includes('hi')) {
            return "Namaste! How may I help you?";
        } else if (text.includes('product') || text.includes('book')) {
            return "You can browse our full collection of books and products under the 'Our Collection' section. We have items related to Shiva, Vishnu, Ganesha, and more.";
        } else if (text.includes('shipping') || text.includes('delivery')) {
            return "We offer shipping across India. Standard delivery takes 5-7 business days. You can check the exact delivery time for your pincode at checkout.";
        } else if (text.includes('return') || text.includes('refund')) {
            return "We have a 15-day return policy for unused products in their original packaging. Please visit our returns page or contact support@atmaveda.com for assistance.";
        } else if (text.includes('thank')) {
            return "You are most welcome! Is there anything else I can help with?";
        } else {
            return "I'm sorry, I'm not sure how to answer that. For complex queries, please email us at support@atmaveda.com.";
        }
    }

    function handleChat() {
        const userText = userInput.value.trim();
        if (userText) {
            addUserMessage(userText);
            userInput.value = '';
            setTimeout(() => {
                const botResponse = getBotResponse(userText);
                addBotMessage(botResponse);
            }, 1000);
        }
    }

    sendBtn.addEventListener('click', handleChat);
    userInput.addEventListener('keypress', e => {
        if (e.key === 'Enter') {
            handleChat();
        }
    });

});