// ============================================
// VERDI - Product Catalog with Auto-Pricing
// All prices in USD
// ============================================

const products = [
    {
        id: "eco-bamboo-brush-001",
        name: "Eco-Friendly Bamboo Hair Brush",
        description: "Sustainable bamboo brush with natural bristles. Zero waste, plastic-free. Perfect for all hair types.",
        supplier_cost: 4.50,
        shipping_cost: 0,  // Free shipping from supplier
        your_margin: 0.65,  // 65% profit margin
        images: ["https://placehold.co/400x400/e8f5e9/2e7d32?text=Bamboo+Brush"],
        category: "bathroom",
        featured: true
    },
    {
        id: "bamboo-toothbrush-4pk-002",
        name: "Bamboo Toothbrush - 4 Pack",
        description: "Set of 4 biodegradable bamboo toothbrushes with soft BPA-free bristles. Compostable handles.",
        supplier_cost: 6.00,
        shipping_cost: 0,
        your_margin: 0.70,  // 70% profit margin
        images: ["https://placehold.co/400x400/e8f5e9/2e7d32?text=Bamboo+Toothbrush"],
        category: "bathroom",
        featured: true
    },
    {
        id: "reusable-shopping-bags-003",
        name: "Reusable Shopping Bags - Set of 5",
        description: "Machine washable cotton mesh produce bags. Perfect for grocery shopping. Plastic-free alternative.",
        supplier_cost: 8.00,
        shipping_cost: 0,
        your_margin: 0.68,  // 68% profit margin
        images: ["https://placehold.co/400x400/e8f5e9/2e7d32?text=Shopping+Bags"],
        category: "kitchen",
        featured: true
    },
    {
        id: "beeswax-wraps-004",
        name: "Beeswax Food Wraps - 3 Pack",
        description: "Reusable and compostable food wraps made with organic cotton, beeswax, and tree resin.",
        supplier_cost: 7.50,
        shipping_cost: 0,
        your_margin: 0.72,  // 72% profit margin
        images: ["https://placehold.co/400x400/e8f5e9/2e7d32?text=Beeswax+Wraps"],
        category: "kitchen",
        featured: true
    },
    {
        id: "stainless-steel-straws-005",
        name: "Stainless Steel Straws - 8 Pack",
        description: "Set of 8 reusable metal straws with cleaning brush and travel pouch. Dishwasher safe.",
        supplier_cost: 5.00,
        shipping_cost: 0,
        your_margin: 0.75,  // 75% profit margin
        images: ["https://placehold.co/400x400/e8f5e9/2e7d32?text=Metal+Straws"],
        category: "kitchen",
        featured: false
    }
];

// ============================================
// AUTO-PRICING FUNCTION
// Formula: (cost + shipping) × (1 + margin)
// ============================================

function calculatePrice(product) {
    const base = product.supplier_cost + product.shipping_cost;
    const finalPrice = base * (1 + product.your_margin);
    return finalPrice.toFixed(2);
}

// Add calculated price to each product
function addPricesToProducts() {
    for (let i = 0; i < products.length; i++) {
        products[i].price = parseFloat(calculatePrice(products[i]));
        products[i].price_formatted = `$${products[i].price.toFixed(2)}`;
    }
}

// Update a product's supplier cost and recalculate price
function updateSupplierCost(productId, newCost) {
    const product = products.find(p => p.id === productId);
    if (product) {
        product.supplier_cost = newCost;
        product.price = parseFloat(calculatePrice(product));
        product.price_formatted = `$${product.price.toFixed(2)}`;
        console.log(`✅ Updated ${product.name}: new price = ${product.price_formatted}`);
        return true;
    }
    return false;
}

// Get all products
function getAllProducts() {
    addPricesToProducts();
    return products;
}

// Get product by ID
function getProductById(id) {
    addPricesToProducts();
    return products.find(p => p.id === id);
}

// Get products by category
function getProductsByCategory(category) {
    addPricesToProducts();
    return products.filter(p => p.category === category);
}

// Get featured products
function getFeaturedProducts() {
    addPricesToProducts();
    return products.filter(p => p.featured === true);
}

// Initialize prices when page loads
addPricesToProducts();

// Export for use in other files (if using modules)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { products, getAllProducts, getProductById, getProductsByCategory, getFeaturedProducts, updateSupplierCost };
}