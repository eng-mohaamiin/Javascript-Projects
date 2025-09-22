let cartDOM = document.querySelector(".cart__items");
let addToCartBtn = document.querySelectorAll(".btn__add__to__cart");
let cartCounter = document.querySelector(".cart__counter");
let totalCost = document.querySelector(".total__cost");
let totalCount = document.querySelector("#total__counter");
let checkOutBtn = document.querySelector(".check_out_btn");

let cartItems = JSON.parse(localStorage.getItem("cart__items")) || [];

document.addEventListener("DOMContentLoaded", () => {
    loadData();
});

cartCounter.addEventListener("click", () => {
    cartDOM.classList.toggle("active");
});

addToCartBtn.forEach((btn) => {
    btn.addEventListener("click", () => {
        let parentElement = btn.parentElement;
        const product = {
            id: parentElement.querySelector("#product__id").value,
            name: parentElement.querySelector(".product__name").innerText,
            image: parentElement.querySelector("#image").getAttribute("src"),
            price: parentElement.querySelector(".product__price").innerText.replace("$", ""),
            quantity: 1
        };

        let isInCart = cartItems.some(item => item.id === product.id);

        if (!isInCart) {
            cartItems.push(product);
            addItemToTheDOM(product);
            calculateTotal();
            saveToLocalStorage();
        } else {
            alert("Product already in the cart. Use add/minus in cart to adjust quantity.");
        }
    });
});

function addItemToTheDOM(product) {
    cartDOM.insertAdjacentHTML("afterbegin", `
        <div class="cart_item">
            <input type="hidden" id="product__id" value="${product.id}">
            <img id="product_image" src="${product.image}" alt="">
            <h4 class="product__name">${product.name}</h4>
            <a class="btn__small" action="decrease">&minus;</a>
            <h4 class="product__quantity">${product.quantity}</h4>
            <a class="btn__small" action="increase">&plus;</a>
            <span id="product__price">${product.price}</span>
            <a class="btn__small btn_remove" action="remove">&times;</a>
        </div>
    `);

    let newItem = cartDOM.querySelector(".cart_item");

    if (newItem.querySelector("#product__id").value === product.id) {
        increaseItem(newItem, product);
        decreaseItem(newItem, product);
        removeItem(newItem, product);
    }
}

function increaseItem(individualItem, product) {
    individualItem.querySelector("[action='increase']").addEventListener('click', () => {
        cartItems.forEach(cartItem => {
            if (cartItem.id === product.id) {
                cartItem.quantity++;
                individualItem.querySelector(".product__quantity").innerText = cartItem.quantity;
                calculateTotal();
                saveToLocalStorage();
            }
        });
    });
}

function decreaseItem(individualItem, product) {
    individualItem.querySelector("[action='decrease']").addEventListener('click', () => {
        cartItems.forEach(cartItem => {
            if (cartItem.id === product.id) {
                if (cartItem.quantity > 1) {
                    cartItem.quantity--;
                    individualItem.querySelector(".product__quantity").innerText = cartItem.quantity;
                } else {
                    cartItems = cartItems.filter(item => item.id !== product.id);
                    individualItem.remove();
                }
                calculateTotal();
                saveToLocalStorage();
            }
        });
    });
}

function removeItem(individualItem, product) {
    individualItem.querySelector("[action='remove']").addEventListener('click', () => {
        cartItems = cartItems.filter(item => item.id !== product.id);
        individualItem.remove();
        calculateTotal();
        saveToLocalStorage();
    });
}

function calculateTotal() {
    let total = 0;
    cartItems.forEach((item) => {
        total += item.quantity * parseFloat(item.price);
    });
    totalCost.innerText = total.toFixed(2);
    totalCount.innerText = cartItems.length;
}

function saveToLocalStorage() {
    localStorage.setItem("cart__items", JSON.stringify(cartItems));
}

function loadData() {
    if (cartItems.length > 0) {
        cartItems.forEach((product) => {
            addItemToTheDOM(product);
        });
    }
    calculateTotal();
}

function clearCartItems() {
    localStorage.clear();
    cartItems = [];

    cartDOM.innerHTML = "";
    cartDOM.classList.remove("active");
    calculateTotal();
}

checkOutBtn.addEventListener("click", () => {
    if (confirm("Are you sure you want to clear all products from the cart?")) {
        clearCartItems();
    }
});
