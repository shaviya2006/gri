

let products = [
    { name: "Burger", price: 1150 },
    { name: "Fries", price: 800 },
    { name: "Coke", price: 200 }
];
let cart = [];

function save() {
    localStorage.setItem("products", JSON.stringify(products));
}

function load() {
    const saved = localStorage.getItem("products");
    if (saved) products = JSON.parse(saved);
}
save();
load();
renderProducts();
renderItems();


function renderProducts() {
    const table = document.getElementById("productTable");
    table.innerHTML = "";
    products.forEach((p, i) => {
        table.innerHTML += `
            <tr>
                <td>${p.name}</td>
                <td>${p.price}</td>
                <td><button onclick="deleteProduct(${i})">Delete</button></td>
            </tr>`;
    });
}

function addProduct() {
    let name = document.getElementById("pName").value;
    let price = Number(document.getElementById("pPrice").value);

    if (!name || !price) return alert("Enter valid details");

    products.push({ name, price });
    save();
    renderProducts();
    renderItems();
}

function deleteProduct(i) {
    products.splice(i, 1);
    save();
    renderProducts();
    renderItems();
}


function renderItems() {
    const box = document.getElementById("itemList");
    box.innerHTML = "";
    products.forEach((p, i) => {
        box.innerHTML += `
            <div class="item">
                <h4>${p.name}</h4>
                <p>Rs ${p.price}</p>
                <button onclick="addToCart(${i})">Add</button>
            </div>
        `;
    });
}

function addToCart(i) {
    cart.push(products[i]);
    renderCart();
}


function renderCart() {
    const box = document.getElementById("cart");
    box.innerHTML = "";
    let total = 0;
    cart.forEach((c, i) => {
        total += c.price;
        box.innerHTML += `
            <div class="cart-item">
                ${c.name}<br>Rs ${c.price}<br>
                <button onclick="removeItem(${i})">Remove</button>
            </div>
        `;
    });
    document.getElementById("total").innerText = total;
}

function removeItem(i) {
    cart.splice(i, 1);
    renderCart();
}

function checkout() {
    if (cart.length === 0) return alert("Cart is empty!");

    let total = cart.reduce((sum, c) => sum + c.price, 0);

    alert("Order placed! Total: Rs " + total);

    cart = [];
    renderCart();
}
