// Initialiser AOS quand le document est chargé
document.addEventListener('DOMContentLoaded', function() {
    // Initialiser AOS
    AOS.init({
        duration: 800,
        easing: 'ease-in-out',
        once: false,
        offset: 100
    });

    // Ajouter écouteurs d'événements aux boutons du panier
    const addCartButtons = document.querySelectorAll('.btn-add-cart');
    addCartButtons.forEach(button => {
        button.addEventListener('click', function() {
            const productName = this.closest('.product-card').querySelector('.product-name').textContent;
            const productPrice = this.closest('.product-card').querySelector('.product-price').textContent;
            showNotification(`${productName} ${productPrice} ajouté au panier!`);
            this.textContent = 'Ajouté ✓';
            this.style.background = '#27ae60';
            setTimeout(() => {
                this.textContent = 'Ajouter au panier';
                this.style.background = '';
            }, 2000);
        });
    });

    // Smooth scroll pour les liens internes
    const links = document.querySelectorAll('a[href^="#"]');
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth' });
                }
            }
        });
    });
});

// Fonction pour afficher les notifications
function showNotification(message) {
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #27ae60;
        color: white;
        padding: 15px 25px;
        border-radius: 5px;
        z-index: 2000;
        animation: slideInRight 0.5s ease;
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
    `;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// Animation slideInRight
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            opacity: 0;
            transform: translateX(100px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }
`;
document.head.appendChild(style);

// Fonction pour filtrer les produits
function filterProducts(category) {
    const products = document.querySelectorAll('.product-card');
    products.forEach(product => {
        if (category === 'all' || product.dataset.category === category) {
            product.style.display = 'block';
            AOS.refresh();
        } else {
            product.style.display = 'none';
        }
    });
}

// Compteur de panier
let cartCount = 0;

function updateCartCount() {
    cartCount++;
    const cartBadge = document.querySelector('.cart-badge');
    if (cartBadge) {
        cartBadge.textContent = cartCount;
    }
}
