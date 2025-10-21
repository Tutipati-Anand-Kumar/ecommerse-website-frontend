import login, { handleLoginBind } from "./login.js";
import register, { handleRegisterBind } from "./register.js";
import addProduct, { handleProductBind } from "./addProduct.js";
import home, { handleHomeBind, updateCartCount } from "./home.js";
import cart, { handleCartBind } from "./cart.js";
import orders, { handleOrdersBind } from "./orders.js";
import nav from "./nav.js";

export const getApiBaseUrl = () => {
    const hostname = window.location.hostname;
    console.log('hostname: ', hostname);
    const port = window.location.port;
    console.log('port: ', port);
    console.log(window.location.origin);

    if (port === '3000' || hostname === 'localhost' || hostname === '127.0.0.1') {
        console.log("if condition inner side: ", port, hostname)
        return "http://localhost:5000"; 
    }
    
    return 'https://ecommerse-website-backend.onrender.com';
};

const root = document.getElementById('root');
const navRoot = document.getElementById('nav-root');

let mainHeader;
let topDiv;
let allNavLinks;

let menuToggleBtn;
let mobileNavDropdown;

const router = {
    "/": { render: home, bind: handleHomeBind },
    "/home": { render: home, bind: handleHomeBind },
    "/login": { render: login, bind: handleLoginBind },
    "/register": { render: register, bind: handleRegisterBind },
    "/addProduct": { render: addProduct, bind: handleProductBind },
    "/cart": { render: cart, bind: handleCartBind },
    "/orders": { render: orders, bind: handleOrdersBind },
};

function initializeNav() {

    if (navRoot) {
        navRoot.innerHTML = nav(); 
    }

    mainHeader = document.querySelector('.main-header');
    topDiv = document.getElementById("top");
    allNavLinks = document.querySelectorAll('#nav-root a[href^="/"]');

    menuToggleBtn = document.getElementById('menu-toggle-btn');
    mobileNavDropdown = document.getElementById('mobile-nav-dropdown');
    
    allNavLinks.forEach((anchor) => {
        anchor.addEventListener("click", handleClick);
    });

    if (menuToggleBtn) {
        menuToggleBtn.addEventListener('click', () => {
            mobileNavDropdown.classList.toggle('is-open');
        });
    }
}

function renderContent(path) {
    const route = router[path] || router["/"];

    root.innerHTML = route.render();    
    if (route.bind) {
        route.bind();
    }
    
    if (mainHeader && topDiv) {
        const hideHeader = ["/login", "/register", "/addProduct"].includes(path);
        mainHeader.style.display = hideHeader ? 'none'  : 'flex';
        topDiv.style.display = hideHeader ? 'none' : 'block'; 
    }

    updateCartCount();
}

function handleClick(e) {
    const target = e.target.closest('a[href^="/"]');
    if (!target) return;
    
    e.preventDefault();
    const path = target.getAttribute('href');
    history.pushState(null, "", path);
    renderContent(path); 
}

window.addEventListener('popstate', () => {
    const path = location.pathname;
    renderContent(path);
});

document.addEventListener('DOMContentLoaded', () => {
    initializeNav(); 
    const path = location.pathname;
    renderContent(path);
});

export default renderContent;
