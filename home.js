// home.js

import  addProduct  from "./addProduct.js";
import  {handleProductBind}  from "./addProduct.js";
import { handleCartBind } from "./cart.js";
import { getApiBaseUrl } from "./index.js";

let allProducts = [];

const home = () => {
    return `<div id="products-container" class="products"></div>`;
};

export const handleHomeBind = () => {
    const productsDiv = document.getElementById("products-container");
    const searchInput = document.getElementById("search-input");
    const addProductLink = document.getElementById("add-product-link");
    const cartLink = document.getElementById("cart-link");

    const fetchAndDisplayProducts = async () => {
        try {
            const apiBaseUrl = getApiBaseUrl();
            console.log(apiBaseUrl);
            console.log(`${apiBaseUrl}/api/products/all`)
            const response = await fetch(`${apiBaseUrl}/api/products/all`);
            console.log(response);
            const products = await response.json();
            console.log(products);
            allProducts = products;
            displayProducts(allProducts);
        } catch (error) {
            console.error("Failed to fetch products:", error);
            productsDiv.innerHTML = `<p>Failed to load products. Please try again later.</p>`;
        }
    };

    const displayProducts = (products) => {
        productsDiv.innerHTML = '';
        if (products.length === 0) {
            productsDiv.innerHTML = `<p>No products found.</p>`;
            return;
        }
        
        products.forEach(product => {
            productsDiv.innerHTML += `
                <div class="product-card">
                    <img src="${product.image}" alt="${product.title}">
                    <div class="product-info">
                        <p class="product-title">${product.title}</p>
                        <p class="product-price">₹ ${product.price}</p>
                        <p class="product-description">${product.description}</p>
                        <p class="product-category">${product.category}</p>
                    </div>
                     <div class="spacer"></div>
                    <div class="product-actions">
                        <button class="add-to-cart-btn" data-product-id="${product._id}">Add to Cart</button>
                    </div>
                </div>
            `;
        });

        bindAddToCartButtons();
    };

    const bindAddToCartButtons = () => {
        document.querySelectorAll('.add-to-cart-btn').forEach(button => {
            button.addEventListener('click', (e) => {
                const productId = e.target.dataset.productId;
                const productToAdd = allProducts.find(p => p._id === productId);
                if (productToAdd) {
                    addToCart(productToAdd);
                }
            });
        });
    };

    const addToCart = (product) => {
        let cartItems = JSON.parse(sessionStorage.getItem("cart")) || [];
        const existingItem = cartItems.find(item => item._id === product._id);
    
        if (existingItem) {
            alert("This product is already in your cart. You can change the quantity in the cart view.");
        } else {
            cartItems.push({ ...product, quantity: 1 });
            sessionStorage.setItem("cart", JSON.stringify(cartItems));
            updateCartCount();
            alert(`${product.title} has been added to your cart.`);
        }
    };

    if (addProductLink) {
        addProductLink.addEventListener('click', (e) => {
            e.preventDefault();
            history.pushState({}, "", "/addProduct");
            const root = document.getElementById('root');
            root.innerHTML = ''; 
            root.innerHTML = addProduct(); 
            handleProductBind(); 
        });
    }

    if (cartLink) {
        cartLink.addEventListener('click', (e) => {
            e.preventDefault();
            history.pushState({}, "", "/cart");
        });
    }

    if (searchInput) {
        searchInput.addEventListener("input", (e) => {
            const query = e.target.value.toLowerCase();
            const filteredProducts = allProducts.filter(p =>
                p.title.toLowerCase().includes(query) || p.description.toLowerCase().includes(query)
            );
            displayProducts(filteredProducts);
        });
    }

    fetchAndDisplayProducts();
    updateCartCount();
    // handleCartBind(); 
};

export const updateCartCount = () => {
    const cart = JSON.parse(sessionStorage.getItem("cart")) || [];
    const countElement = document.getElementById("cart-count");
    const countElementMobile = document.getElementById("cart-count-mobile")
    if (countElement) {
        countElement.textContent = cart.length;
    }
    if (countElementMobile) {
        countElementMobile.textContent = cart.length;
    }
};

export default home;