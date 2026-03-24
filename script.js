
        // Global variables
        let cart = [];
        let total = 0;
        let currentSlide = 0;
        let sliderInterval;

        // Enhanced Continuous Smooth Slider
        function initSlider() {
            const track = document.getElementById('sliderTrack');
            const cards = track.children;
            const cardWidth = 330; // card width + margin

            function slide() {
                currentSlide++;
                const offset = -currentSlide * cardWidth;
                track.style.transform = `translateX(${offset}px)`;
                
                // Seamless reset for continuous loop
                if (currentSlide >= 12) { // 12 unique cards
                    setTimeout(() => {
                        track.style.transition = 'none';
                        currentSlide = 0;
                        track.style.transform = 'translateX(0)';
                        setTimeout(() => {
                            track.style.transition = 'transform 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
                        }, 100);
                    }, 800);
                }
            }

            // Auto slide every 2.5 seconds for smoother flow
            sliderInterval = setInterval(slide, 2500);
        }

        // Soap Search Functionality
        document.getElementById('soapSearch').addEventListener('input', function() {
            const searchTerm = this.value.toLowerCase();
            const products = document.querySelectorAll('.product');
            
            products.forEach(product => {
                const name = product.dataset.name.toLowerCase();
                if (name.includes(searchTerm) || searchTerm === '') {
                    product.style.display = 'block';
                    product.style.opacity = '1';
                    product.style.transform = 'translateY(0)';
                } else {
                    product.style.opacity = '0';
                    product.style.transform = 'translateY(20px)';
                    setTimeout(() => {
                        product.style.display = 'none';
                    }, 300);
                }
            });
        });

        // Quantity Controls (up to 100+)
        function changeQty(btn, delta) {
            const qtyDisplay = btn.parentElement.querySelector('.qty-display');
            let qty = parseInt(qtyDisplay.textContent);
            qty = Math.max(1, Math.min(100, qty + delta)); // 1-100 limit
            qtyDisplay.textContent = qty;
        }

        // Add to Cart
        function addToCart(btn) {
            const product = btn.closest('.product');
            const name = product.querySelector('h3').textContent;
            const price = parseInt(product.dataset.price);
            const qtyDisplay = product.querySelector('.qty-display');
            const qty = parseInt(qtyDisplay.textContent);
            const itemCost = price * qty;
            
            cart.push({name, qty, price, itemCost});
            total += itemCost;
            updateCart();
            btn.textContent = 'Added! 🎉';
            btn.style.background = '#4CAF50';
            setTimeout(() => {
                btn.textContent = 'Add to Cart';
                btn.style.background = '';
            }, 1500);
        }

        function updateCart() {
            const cartEl = document.getElementById('cart');
            const itemsEl = document.getElementById('cart-items');
            const totalEl = document.getElementById('total');
            
            if (cart.length === 0) {
                cartEl.classList.add('hidden');
                return;
            }
            cartEl.classList.remove('hidden');
            
            itemsEl.innerHTML = cart.map(item => 
                `<div class="cart-item">
                    <span>${item.name} (x${item.qty})</span>
                    <span>₹${item.itemCost}</span>
                </div>`
            ).join('');
            totalEl.textContent = `Total: ₹${total}`;
        }

        function openOrderForm() {
            document.getElementById('items').value = cart.map(item => 
                `${item.name} x${item.qty} = ₹${item.itemCost}`
            ).join('\n');
            document.getElementById('orderForm').style.display = 'flex';
        }

        function closeOrderForm() {
            document.getElementById('orderForm').style.display = 'none';
        }

        // Order Form Submit
        document.getElementById('orderFormElement').addEventListener('submit', function(e) {
            e.preventDefault();
            const formData = {
                name: document.getElementById('name').value,
                phone: document.getElementById('phone').value,
                place: document.getElementById('place').value,
                pincode: document.getElementById('pincode').value,
                state: document.getElementById('state').value,
                address: document.getElementById('address').value,
                items: document.getElementById('items').value,
                total
            };
            
            const message = `🆕 *NEW ORDER from Avenza!*\n\n👤 *Name:* ${formData.name}\n📱 *Phone:* ${formData.phone}\n📍 *Place:* ${formData.place}, ${formData.pincode}\n🗺️ *State:* ${formData.state}\n🏠 *Address:* ${formData.address}\n\n🛒 *ORDER ITEMS:*\n${formData.items}\n\n💰 *TOTAL: ₹${formData.total}*\n\n⚡ Please confirm & process!`;
            
            const whatsappUrl = `https://wa.me/91822069469?text=${encodeURIComponent(message)}`;
            window.open(whatsappUrl, '_blank');
            
            alert('✅ Order sent to WhatsApp 8220694769! Please complete payment.');
            cart = [];
            total = 0;
            updateCart();
            closeOrderForm();
        });

        // Feedback System
        let feedbacks = JSON.parse(localStorage.getItem('avenzaFeedbacks')) || [
            {text: 'Absolutely luxurious! Best soaps ever! ⭐⭐⭐⭐⭐', stars: 5},
            {text: 'Premium quality, amazing scent! ⭐⭐⭐⭐⭐', stars: 5},
            {text: 'Love the home-made feel! ⭐⭐⭐⭐☆', stars: 4}
        ];

        function renderFeedbacks() {
            const list = document.getElementById('feedback-list');
            list.innerHTML = feedbacks.map(fb => `
                <div class="feedback-item">
                    <div class="stars">${'★'.repeat(fb.stars)}${'☆'.repeat(5 - fb.stars)}</div>
                    <p>"${fb.text}"</p>
                </div>
            `).join('');
        }

        function addFeedback() {
            const text = document.getElementById('new-feedback').value.trim();
            const stars = parseInt(document.getElementById('feedback-stars').value);
            if (text) {
                feedbacks.unshift({text, stars});
                localStorage.setItem('avenzaFeedbacks', JSON.stringify(feedbacks));
                renderFeedbacks();
                document.getElementById('new-feedback').value = '';
                alert('🎉 Thank you for your feedback!');
            }
        }

        // Smooth Scroll Navigation
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                target.scrollIntoView({ behavior: 'smooth' });
            });
        });

        // Initialize
        window.addEventListener('load', () => {
            initSlider();
            renderFeedbacks();
        });
    