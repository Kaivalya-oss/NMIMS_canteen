const foodItems = [
            {id: 's1', name: 'Butter Sada Dosa' , description: 'Crispy dosa served with butter, coconut chutney, and sambar.', price: 50.00, category: 'South Indian', image: '400x250/3b82f6/ffffff?text=Dosa'},
            {id: 's2', name: 'Masala Dosa', description: 'Crispy dosa filled with spiced potato masala, served with chutney and sambar.', price: 60.00, category: 'South Indian', image: '400x250/3b82f6/ffffff?text=Masala+Dosa'},
            {id: 's3', name: 'Rava Dosa', description: 'Thin and crispy dosa made from semolina, served with chutney and sambar.', price: 55.00, category: 'South Indian', image: '400x250/3b82f6/ffffff?text=Rava+Dosa'},
            {id: 's4', name: 'Idli Sambhar', description: 'Steamed rice cakes served with spicy sambar and coconut chutney.', price: 40.00, category: 'South Indian', image: '400x250/3b82f6/ffffff?text=Idli+Sambhar'},
            {id: 's5', name: 'Vada Sambhar', description: 'Crispy lentil doughnuts served with spicy sambar and coconut chutney.', price: 45.00, category: 'South Indian', image: '400x250/3b82f6/ffffff?text=Vada+Sambhar'},
            {id: 's6', name: 'Uttapam', description: 'Thick pancake topped with onions, tomatoes, and chilies, served with chutney and sambar.', price: 70.00, category: 'South Indian', image: '400x250/3b82f6/ffffff?text=Uttapam'},
            {id: 'c1', name:'Hakka Noodles', description: 'Stir-fried noodles with vegetables and choice of protein, seasoned with soy sauce and spices.', price: 80.00, category: 'Chinese', image: '400x250/f97316/ffffff?text=Hakka+Noodles'},
            {id: 'c2', name:'Chow Mein', description: 'Stir-fried noodles with vegetables and choice of protein, flavored with soy sauce and garlic.', price: 85.00, category: 'Chinese', image: '400x250/f97316/ffffff?text=Chow+Mein'},
            {id: 'c3', name:'Manchurian', description: 'Deep-fried vegetable or chicken balls in a tangy and spicy sauce.', price: 90.00, category: 'Chinese', image: '400x250/f97316/ffffff?text=Manchurian'},
            {id: 'c4', name:'Spring Rolls', description: 'Crispy rolls filled with vegetables or meat, served with a dipping sauce.', price: 70.00, category: 'Chinese', image: '400x250/f97316/ffffff?text=Spring+Rolls'},
        ];

        const categorizedItems = foodItems.reduce((acc, item) => {
            if (!acc[item.category]) { acc[item.category] = []; }
            acc[item.category].push(item);
            return acc;
        }, {});

        function renderMenu() {
            const container = document.getElementById('menu-container');
            container.innerHTML = '';

            for (const category in categorizedItems) {
                const categoryMarkup = `
                    <h2 class="category-title">${category}</h2>
                    <div class="category-grid">
                        ${categorizedItems[category].map(item => `
                            <div class="food-item">
                                <div class="item-image-container">
                                    <img src="https://placehold.co/${item.image}" alt="${item.name}" class="item-image">
                                </div>
                                <div class="item-details">
                                    <h3>${item.name}</h3>
                                    <p>${item.description}</p>
                                    <div class="price-controls">
                                        <div class="item-price">₹${item.price.toFixed(2)}</div>
                                        <div class="quantity-control">
                                            <label for="qty-${item.id}">Qty:</label>
                                            <div class="quantity-stepper">
                                                <button class="qty-btn step-minus" onclick="adjustQuantity('qty-${item.id}', -1)">−</button>
                                                <input type="number" id="qty-${item.id}"
                                                    data-price="${item.price}"
                                                    class="quantity-input"
                                                    min="0" value="0"
                                                    oninput="calculateTotal()"
                                                    onchange="calculateTotal()">
                                                <button class="qty-btn step-plus" onclick="adjustQuantity('qty-${item.id}', 1)">+</button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                `;
                container.innerHTML += categoryMarkup;
            }
            calculateTotal();
        }

        function adjustQuantity(inputId, adjustment) {
            const input = document.getElementById(inputId);
            if (!input) return;

            let currentValue = parseInt(input.value) || 0;
            let newValue = currentValue + adjustment;
            
            if (newValue < 0) { newValue = 0; }

            input.value = newValue;
            calculateTotal();
        }

        function calculateTotal() {
            const inputs = document.querySelectorAll('.quantity-input');
            let total = 0;

            inputs.forEach(input => {
                const quantity = parseInt(input.value) || 0;
                const price = parseFloat(input.dataset.price);

                if (quantity > 0) {
                    total += quantity * price;
                }
            });
            document.getElementById('total-amount').textContent = `₹${total.toFixed(2)}`;
        }

        function handleOrder() {
            const totalText = document.getElementById('total-amount').textContent;
            const modal = document.getElementById('order-modal');
            const modalTitle = modal.querySelector('h3');
            const modalMessageContainer = modal.querySelector('p');

            if (totalText === '$0.00') {
                modalTitle.textContent = 'Order Empty!';
                modalTitle.style.color = 'var(--primary-blue)'; 
                modalMessageContainer.innerHTML = 'Please select at least one item before placing an order.';
            } else {
                modalTitle.textContent = 'Order Placed!';
                modalTitle.style.color = 'var(--accent-green)'; 
                modalMessageContainer.innerHTML = `Thank you for your order! Your total is <span style="font-weight: 700; color: var(--primary-blue);">${totalText}</span>. We will begin preparing your meal shortly.`;
            }

            modal.classList.remove('is-hidden');
            modal.classList.add('visible');
        }

        function closeModal() {
            const modal = document.getElementById('order-modal');
            modal.classList.remove('visible');
            
            setTimeout(() => { modal.classList.add('is-hidden'); }, 300);

            document.querySelectorAll('.quantity-input').forEach(input => input.value = '0');
            calculateTotal();
        }

        window.onload = renderMenu;
