document.addEventListener('DOMContentLoaded', () => {
    // --- Cart System (localStorage) ---
    let cart = JSON.parse(localStorage.getItem('aurelia_cart')) || [];
    
    const cartToggleBtn = document.getElementById('cart-toggle');
    const closeCartBtn = document.getElementById('close-cart');
    const cartSidebar = document.getElementById('cart-sidebar');
    const cartOverlay = document.getElementById('cart-overlay');
    const cartCountEl = document.getElementById('cart-count');
    const cartItemsContainer = document.getElementById('cart-items-container');
    const cartTotalAmountEl = document.getElementById('cart-total-amount');
    const checkoutBtn = document.getElementById('checkout-btn');

    function toggleCart() {
        cartSidebar.classList.toggle('open');
        cartOverlay.classList.toggle('open');
    }

    if(cartToggleBtn) cartToggleBtn.addEventListener('click', toggleCart);
    if(closeCartBtn) closeCartBtn.addEventListener('click', toggleCart);
    if(cartOverlay) cartOverlay.addEventListener('click', toggleCart);

    function updateCartUI() {
        // Update count
        cartCountEl.textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
        
        // Render items
        cartItemsContainer.innerHTML = '';
        let total = 0;

        if (cart.length === 0) {
            cartItemsContainer.innerHTML = '<p style="text-align:center; color:#888; margin-top:20px;">Your acquisition room is empty.</p>';
        } else {
            cart.forEach((item, index) => {
                total += item.price * item.quantity;
                const itemEl = document.createElement('div');
                itemEl.classList.add('cart-item');
                itemEl.innerHTML = `
                    <img src="${item.image}" alt="${item.name}">
                    <div class="cart-item-details">
                        <div class="cart-item-title">${item.name}</div>
                        <div class="cart-item-price">$${(item.price * item.quantity).toFixed(2)}</div>
                        <div>Qty: ${item.quantity}</div>
                        <button class="remove-item" data-index="${index}">Remove</button>
                    </div>
                `;
                cartItemsContainer.appendChild(itemEl);
            });
        }

        // Update total
        cartTotalAmountEl.textContent = `$${total.toFixed(2)}`;
        
        // Attach remove events
        document.querySelectorAll('.remove-item').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const idx = e.target.getAttribute('data-index');
                cart.splice(idx, 1);
                saveCart();
            });
        });
    }

    function saveCart() {
        localStorage.setItem('aurelia_cart', JSON.stringify(cart));
        updateCartUI();
    }

    // Add to cart buttons on Boutique page
    const addToCartBtns = document.querySelectorAll('.btn-add-to-cart');
    addToCartBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const card = e.target.closest('.product-card');
            const id = card.getAttribute('data-id');
            const name = card.getAttribute('data-name');
            const price = parseFloat(card.getAttribute('data-price'));
            const image = card.getAttribute('data-image');

            const existingItem = cart.find(item => item.id === id);
            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                cart.push({ id, name, price, image, quantity: 1 });
            }
            saveCart();
            
            // Visual feedback
            const originalText = e.target.textContent;
            e.target.textContent = "Added";
            e.target.style.backgroundColor = "var(--color-gold)";
            setTimeout(() => {
                e.target.textContent = originalText;
                e.target.style.backgroundColor = "";
            }, 1500);
        });
    });

    // Checkout process
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', async () => {
            if (cart.length === 0) return alert("Your cart is empty.");
            
            const total = parseFloat(cartTotalAmountEl.textContent.replace('$', ''));
            const originalText = checkoutBtn.textContent;
            checkoutBtn.textContent = "Processing...";
            checkoutBtn.disabled = true;

            try {
                const res = await fetch('/api/checkout', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ items: cart, total: total })
                });
                const data = await res.json();
                
                if(data.status === "success") {
                    alert(data.message);
                    cart = [];
                    saveCart();
                    toggleCart();
                }
            } catch (err) {
                alert("An error occurred during checkout.");
            } finally {
                checkoutBtn.textContent = originalText;
                checkoutBtn.disabled = false;
            }
        });
    }

    // Initialize Cart UI
    updateCartUI();

    // --- AI Stylist Chatbot Logic (Concierge Page) ---
    const chatInput = document.getElementById('chat-input');
    const sendChatBtn = document.getElementById('send-chat');
    const chatBox = document.getElementById('chat-box');

    if (chatInput && sendChatBtn && chatBox) {
        async function sendMessage() {
            const message = chatInput.value.trim();
            if (!message) return;

            // Add user message
            addMessageToChat(message, 'user-message');
            chatInput.value = '';

            // Add typing indicator
            const typingId = 'typing-' + Date.now();
            addMessageToChat('Stylist is typing...', 'ai-message', typingId);

            try {
                const res = await fetch('/api/chat', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ message })
                });
                const data = await res.json();
                
                // Remove typing indicator and add AI response
                document.getElementById(typingId).remove();
                addMessageToChat(data.reply, 'ai-message');
            } catch (err) {
                document.getElementById(typingId).remove();
                addMessageToChat('I apologize, but our concierge line is currently unavailable.', 'ai-message');
            }
        }

        function addMessageToChat(text, className, id = null) {
            const msgEl = document.createElement('div');
            msgEl.classList.add('chat-message', className);
            if(id) msgEl.id = id;
            msgEl.innerHTML = `<p>${text}</p>`;
            chatBox.appendChild(msgEl);
            chatBox.scrollTop = chatBox.scrollHeight;
        }

        sendChatBtn.addEventListener('click', sendMessage);
        chatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') sendMessage();
        });
    }
});
