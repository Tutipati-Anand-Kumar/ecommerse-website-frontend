// nav.js

const nav = () => {
    return `
    <header class="main-header">
        <div class="logo"><img src="./asset/brand.png" ></div>
        <div class="search-container">
            <input type="text" id="search-input" placeholder="Search Products">
            <span id="search"><i class="fa-solid fa-magnifying-glass"></i></span>
        </div>
        <div class="header-actions">
            <nav class="nav-links">
                <a href="/home" id="home-link">
                    <i class="fa-solid fa-house" id="first"></i>
                    <p>Home</p>
                </a>
                <a href="/login" id="login-link">
                    <i class="fa-solid fa-right-to-bracket" id="second"></i>
                    <p>Login</p>
                </a>
                <a href="/register" id="register-link">
                    <i class="fa-solid fa-address-card" id="third"></i>
                    <p>Register</p>
                </a>
            </nav>
            <div id="add"></div>
            <a href="/cart" id="cart-link">
                <i class="fa-solid fa-cart-shopping"></i>
                <div id="cart-count">0</div>
                <p>Cart</p>
            </a>

            <a href="/orders" id="orders-link">
                <i class="fa-solid fa-bag-shopping"></i>
                <p>Orders</p>
            </a>
            <a href="/addProduct" id="add-product-link"><h4>➕</h4><p>Add</p></a>
            
            <div class="menu-toggle" id="menu-toggle-btn">
                <i class="fa-solid fa-bars"></i>
            </div>
            </div>
        
        <div class="mobile-nav-dropdown" id="mobile-nav-dropdown">
            <a href="/home" id="home-link-mobile">
                <i class="fa-solid fa-house" style="color: rgb(207, 69, 69);"></i> Home
            </a>
            <a href="/login" id="login-link-mobile">
                <i class="fa-solid fa-right-to-bracket" style="color: rgb(33, 24, 219);"></i> Login
            </a>
            <a href="/register" id="register-link-mobile">
                <i class="fa-solid fa-address-card" style="color: rgb(109, 109, 7);"></i> Register
            </a>
            <a href="/cart" id="cart-link-mobile">
                <i class="fa-solid fa-cart-shopping" style="color: rgb(230, 88, 173);"></i> Cart (<span id="cart-count-mobile">0</span>)
            </a>
            <a href="/orders" id="orders-link-mobile">
                <i class="fa-solid fa-bag-shopping" style="color: #007bff;"></i> Orders
            </a>
            <a href="/addProduct" id="add-product-link-mobile">
                <h4>➕</h4> Add Product
            </a>
        </div>
        </header>
    <div id="top"></div>
    `;
};

export default nav;