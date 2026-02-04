let products = [];
let cart = 0;

/* LOAD PRODUCTS */
async function loadProducts() {
    const response = await fetch("https://dummyjson.com/products");
    const data = await response.json();

    products = data.products;
    render(products);
    createCategory();
}

/* RENDER TABLE */
function render(list) {
    const tbody = document.querySelector("tbody");
    tbody.innerHTML = "";

    list.forEach(p => {
        const tr = document.createElement("tr");
        tr.className = "border-b hover:bg-gray-50 transition cursor-pointer";

        // When row clicked, open detail
        tr.onclick = () => openDetail(p.id);

        tr.innerHTML = `
            <td>
                <img src="${p.thumbnail}" class="w-10 h-10 rounded-full object-cover">
            </td>
            <td>${p.title}</td>
            <td class="font-bold">$${p.price}</td>
            <td>1 week</td>
            <td>⭐ ${p.rating}</td>
            <td>${p.category}</td>
            <td>${p.stock}</td>
            <td class="cursor-pointer">❤️</td>
        `;

        // Add click listener for heart (cart) WITHOUT triggering row click
        tr.querySelector("td:last-child").addEventListener("click", (e) => {
            e.stopPropagation(); // Prevent row click
            addCart(p.id);       // Pass product id
        });

        tbody.appendChild(tr);
    });
}

/* SEARCH */
document.getElementById("searchInput").addEventListener("keyup", function () {
    let val = this.value.toLowerCase();
    render(products.filter(p => p.title.toLowerCase().includes(val)));
});

/* CATEGORY */
function createCategory() {
    let select = document.createElement("select");
    select.className = "px-4 py-2 rounded-lg bg-white";
    select.innerHTML = `<option value="all">All</option>`;

    [...new Set(products.map(p => p.category))].forEach(c => {
        select.innerHTML += `<option value="${c}">${c}</option>`;
    });

    // Append dropdown to container (change '.category-container' to your actual container)
    const container = document.querySelector(".category-container");
    container.innerHTML = ""; // Clear previous if any
    container.appendChild(select);

    select.onchange = () => {
        if (select.value === "all") {
            render(products);
        } else {
            render(products.filter(p => p.category === select.value));
        }
    };
}

/* CART */
function addCart(productId) {
    cart++;
    console.log("Added product ID:", productId);
    const cartCounter = document.querySelector(".fa-shopping-cart + span");
    if (cartCounter) cartCounter.innerText = cart;
}

/* OPEN DETAIL PAGE */
function openDetail(id) {
    localStorage.setItem("productId", id);
    window.location.href = "card.html";
}

loadProducts();
