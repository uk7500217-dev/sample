// Products Database
const products = [
    // Baby Items
    {
        id: 1,
        name: "Baby Blanket",
        category: "baby",
        price: "PKR 2,500",
        description: "Soft, breathable crochet blanket perfect for newborns. Made with baby-safe yarn. Size: 30x40 inches. Available in multiple colors.",
        image: "https://images.pexels.com/photos/1309644/crib-baby-blanket-toy-1309644.jpeg?auto=compress&cs=tinysrgb&w=600",
        inStock: true
    },
    {
        id: 2,
        name: "Baby Booties Set",
        category: "baby",
        price: "PKR 1,200",
        description: "Adorable crochet booties for babies 0-6 months. Set includes 2 pairs. Soft sole design.",
        image: "https://images.pexels.com/photos/9607487/baby-booties-wool-knitting-9607487.jpeg?auto=compress&cs=tinysrgb&w=600",
        inStock: true
    },
    {
        id: 3,
        name: "Baby Hat & Mittens Set",
        category: "baby",
        price: "PKR 1,500",
        description: "Keep your baby warm with this matching hat and mitten set. Stretchy and comfortable fit.",
        image: "https://images.pexels.com/photos/4195349/baby-girl-winter-hat-4195349.jpeg?auto=compress&cs=tinysrgb&w=600",
        inStock: true
    },
    {
        id: 4,
        name: "Baby Rattle Toy",
        category: "baby",
        price: "PKR 800",
        description: "Cute crochet rattle toy perfect for sensory play. Safe and non-toxic.",
        image: "https://images.pexels.com/photos/14800205/baby-toys-crochet-rattle-14800205.jpeg?auto=compress&cs=tinysrgb&w=600",
        inStock: true
    },

    // Home Decor
    {
        id: 5,
        name: "Throw Blanket",
        category: "home",
        price: "PKR 4,500",
        description: "Cozy crochet throw blanket perfect for sofa or bed. Size: 50x60 inches. Modern design.",
        image: "https://images.pexels.com/photos/5708909/crochet-blanket-on-sofa-5708909.jpeg?auto=compress&cs=tinysrgb&w=600",
        inStock: true
    },
    {
        id: 6,
        name: "Decorative Pillow Cover",
        category: "home",
        price: "PKR 1,800",
        description: "Beautiful textured pillow cover to add warmth to any room. Size: 18x18 inches.",
        image: "https://images.pexels.com/photos/2779038/crochet-pillow-on-bed-2779038.jpeg?auto=compress&cs=tinysrgb&w=600",
        inStock: true
    },
    {
        id: 7,
        name: "Table Runner",
        category: "home",
        price: "PKR 2,200",
        description: "Elegant crochet table runner for dining table. Length: 60 inches. Beautiful lace pattern design.",
        image: "https://images.pexels.com/photos/4594699/table-runner-crochet-decor-4594699.jpeg?auto=compress&cs=tinysrgb&w=600",
        inStock: true
    },
    {
        id: 8,
        name: "Coaster Set (6 pcs)",
        category: "home",
        price: "PKR 600",
        description: "Set of 6 colorful crochet coasters. Protects your tables in style. Washable.",
        image: "https://images.pexels.com/photos/11997090/crochet-coasters-set-11997090.jpeg?auto=compress&cs=tinysrgb&w=600",
        inStock: true
    },

    // Wearables
    {
        id: 9,
        name: "Winter Scarf",
        category: "wearable",
        price: "PKR 3,000",
        description: "Warm and stylish infinity scarf. Length: 70 inches. Perfect for winter. Available in Grey, Beige, Navy.",
        image: "https://images.pexels.com/photos/897256/winter-scarf-knit-wool-897256.jpeg?auto=compress&cs=tinysrgb&w=600",
        inStock: true
    },
    {
        id: 10,
        name: "Crochet Cardigan",
        category: "wearable",
        price: "PKR 5,500",
        description: "Beautiful open-front cardigan. Perfect for layering. Sizes S-XXL available.",
        image: "https://images.pexels.com/photos/7675600/crochet-cardigan-fashion-7675600.jpeg?auto=compress&cs=tinysrgb&w=600",
        inStock: true
    },
    {
        id: 11,
        name: "Beanie Hat",
        category: "wearable",
        price: "PKR 1,200",
        description: "Warm and cozy beanie hat. One size fits most. Multiple colors available.",
        image: "https://images.pexels.com/photos/917494/winter-cold-cold-weather-hat-917494.jpeg?auto=compress&cs=tinysrgb&w=600",
        inStock: true
    },
    {
        id: 12,
        name: "Fingerless Gloves",
        category: "wearable",
        price: "PKR 900",
        description: "Stylish fingerless gloves. Perfect for using phone while keeping hands warm.",
        image: "https://images.pexels.com/photos/2753559/winter-hand-gloves-2753559.jpeg?auto=compress&cs=tinysrgb&w=600",
        inStock: true
    },

    // Amigurumi Toys
    {
        id: 13,
        name: "Teddy Bear",
        category: "toys",
        price: "PKR 1,800",
        description: "Adorable crochet teddy bear. Size: 10 inches. Perfect gift for kids.",
        image: "https://images.pexels.com/photos/5733645/crochet-teddy-bear-toy-5733645.jpeg?auto=compress&cs=tinysrgb&w=600",
        inStock: true
    },
    {
        id: 14,
        name: "Bunny Rabbit",
        category: "toys",
        price: "PKR 1,600",
        description: "Cute crochet bunny with floppy ears. Size: 8 inches. Available in Pink, White, Grey.",
        image: "https://images.pexels.com/photos/5733643/crochet-bunny-rabbit-toy-5733643.jpeg?auto=compress&cs=tinysrgb&w=600",
        inStock: true
    },
    {
        id: 15,
        name: "Unicorn Plush",
        category: "toys",
        price: "PKR 2,200",
        description: "Magical crochet unicorn with rainbow mane. Size: 12 inches.",
        image: "https://images.pexels.com/photos/6707471/crochet-unicorn-toy-6707471.jpeg?auto=compress&cs=tinysrgb&w=600",
        inStock: true
    },
    {
        id: 16,
        name: "Dinosaur Toy",
        category: "toys",
        price: "PKR 1,500",
        description: "Friendly crochet dinosaur. Perfect for little adventurers. Size: 9 inches.",
        image: "https://images.pexels.com/photos/5733644/crochet-dinosaur-toy-5733644.jpeg?auto=compress&cs=tinysrgb&w=600",
        inStock: true
    },

    // Accessories
    {
        id: 17,
        name: "Tote Bag",
        category: "accessories",
        price: "PKR 2,500",
        description: "Sturdy crochet tote bag. Perfect for shopping or daily use.",
        image: "https://images.pexels.com/photos/1049680/handmade-bag-crochet-1049680.jpeg?auto=compress&cs=tinysrgb&w=600",
        inStock: true
    },
    {
        id: 18,
        name: "Keychain (Animal)",
        category: "accessories",
        price: "PKR 400",
        description: "Cute crochet animal keychain. Available in various animals.",
        image: "https://images.pexels.com/photos/5733642/crochet-keychain-toy-5733642.jpeg?auto=compress&cs=tinysrgb&w=600",
        inStock: true
    },
    {
        id: 19,
        name: "Phone Case",
        category: "accessories",
        price: "PKR 1,200",
        description: "Crochet phone case cover. Fits most smartphone models.",
        image: "https://images.pexels.com/photos/6995806/crochet-phone-case-6995806.jpeg?auto=compress&cs=tinysrgb&w=600",
        inStock: true
    },
    {
        id: 20,
        name: "Hair Accessories Set",
        category: "accessories",
        price: "PKR 600",
        description: "Set of 5 crochet hair clips and scrunchies. Beautiful designs.",
        image: "https://images.pexels.com/photos/13088895/crochet-hair-accessories-13088895.jpeg?auto=compress&cs=tinysrgb&w=600",
        inStock: true
    },

    // Gift Sets
    {
        id: 21,
        name: "New Baby Gift Set",
        category: "gifts",
        price: "PKR 4,500",
        description: "Complete gift set: Blanket + Booties + Hat + Rattle. Beautiful gift box included.",
        image: "https://images.pexels.com/photos/1273272/baby-gift-set-crochet-1273272.jpeg?auto=compress&cs=tinysrgb&w=600",
        inStock: true
    },
    {
        id: 22,
        name: "Winter Warmth Set",
        category: "gifts",
        price: "PKR 5,000",
        description: "Scarf + Beanie + Gloves set. Perfect winter gift. Multiple color options.",
        image: "https://images.pexels.com/photos/897256/winter-scarf-knit-wool-897256.jpeg?auto=compress&cs=tinysrgb&w=600",
        inStock: true
    },
    {
        id: 23,
        name: "Home Decor Set",
        category: "gifts",
        price: "PKR 3,800",
        description: "Pillow cover + Coasters + Small throw. Complete home decor package.",
        image: "https://images.pexels.com/photos/2779038/crochet-pillow-on-bed-2779038.jpeg?auto=compress&cs=tinysrgb&w=600",
        inStock: true
    },
    {
        id: 24,
        name: "Amigurumi Gift Box",
        category: "gifts",
        price: "PKR 3,500",
        description: "2 small amigurumi toys in a beautiful gift box. Choose any animals.",
        image: "https://images.pexels.com/photos/5733645/crochet-teddy-bear-toy-5733645.jpeg?auto=compress&cs=tinysrgb&w=600",
        inStock: true
    }
];

// Function to display products
function displayProducts(productsToShow = products) {
    const productsGrid = document.getElementById('products-grid');
    if (!productsGrid) return;

    productsGrid.innerHTML = '';

    productsToShow.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <img src="${product.image}" alt="${product.name}" class="product-image" onerror="this.src='https://via.placeholder.com/300x250?text=Product+Image'">
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <div class="product-price">${product.price}</div>
                <p class="product-description">${product.description.substring(0, 100)}${product.description.length > 100 ? '...' : ''}</p>
                <div class="product-buttons">
                    <a href="https://wa.me/923254049702?text=Hi!%20I'm%20interested%20in%20${encodeURIComponent(product.name)}%20(${product.price})" 
                       target="_blank" class="btn btn-whatsapp btn-sm">
                        <i class="fab fa-whatsapp"></i> Order
                    </a>
                </div>
            </div>
        `;
        productsGrid.appendChild(productCard);
    });
}

// Function to display featured products on homepage
function displayFeaturedProducts() {
    const featuredGrid = document.getElementById('featured-products');
    if (!featuredGrid) return;

    const featuredProducts = products.slice(0, 4);

    featuredGrid.innerHTML = '';

    featuredProducts.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <img src="${product.image}" alt="${product.name}" class="product-image" onerror="this.src='https://via.placeholder.com/300x250?text=Product+Image'">
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <div class="product-price">${product.price}</div>
                <p class="product-description">${product.description.substring(0, 80)}...</p>
                <div class="product-buttons">
                    <a href="https://wa.me/923254049702?text=Hi!%20I'm%20interested%20in%20${encodeURIComponent(product.name)}%20(${product.price})" 
                       target="_blank" class="btn btn-whatsapp btn-sm">
                        <i class="fab fa-whatsapp"></i> Order
                    </a>
                </div>
            </div>
        `;
        featuredGrid.appendChild(productCard);
    });
}

// Category filter functionality
function setupCategoryFilter() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    if (!filterButtons.length) return;

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            const category = button.getAttribute('data-category');

            if (category === 'all') {
                displayProducts(products);
            } else {
                const filtered = products.filter(product => product.category === category);
                displayProducts(filtered);
            }
        });
    });
}

// Get category from URL parameter
function getCategoryFromURL() {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get('category');
}

// Initialize page based on URL
function initializePage() {
    const category = getCategoryFromURL();
    if (category && window.location.pathname.includes('products.html')) {
        const filtered = products.filter(product => product.category === category);
        displayProducts(filtered);

        // Activate corresponding filter button
        setTimeout(() => {
            const buttons = document.querySelectorAll('.filter-btn');
            buttons.forEach(btn => {
                if (btn.getAttribute('data-category') === category) {
                    btn.classList.add('active');
                } else if (category && btn.getAttribute('data-category') === 'all') {
                    btn.classList.remove('active');
                }
            });
        }, 100);
    }
}

// Mobile menu toggle
function setupMobileMenu() {
    const mobileMenuBtn = document.querySelector('.mobile-menu');
    const navLinks = document.querySelector('.nav-links');

    if (mobileMenuBtn && navLinks) {
        mobileMenuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }
}

// Run functions when page loads
document.addEventListener('DOMContentLoaded', () => {
    displayProducts();
    displayFeaturedProducts();
    setupCategoryFilter();
    setupMobileMenu();
    initializePage();
});