const productId = Number(localStorage.getItem("productId")) || 1;

async function loadProduct() {
    try {
        const res = await fetch(`https://dummyjson.com/products/${productId}`);
        if (!res.ok) throw new Error("Product not found");

        const p = await res.json();

        const imgEl = document.getElementById("pImg");
        if (imgEl) imgEl.src = p.thumbnail;

        const titleEl = document.getElementById("pTitle");
        if (titleEl) titleEl.innerText = p.title;

        const priceEl = document.getElementById("pPrice");
        if (priceEl) priceEl.innerText = "$" + p.price;

        const ratingEl = document.getElementById("pRating");
        if (ratingEl) ratingEl.innerText = "⭐ " + p.rating;

        const stockEl = document.getElementById("pStock");
        if (stockEl) stockEl.innerText = p.stock;

        const categoryEl = document.getElementById("pCategory");
        if (categoryEl) categoryEl.innerText = p.category;

        const descEl = document.getElementById("pDesc");
        if (descEl) descEl.innerText = p.description;

    } catch (err) {
        console.error(err);
    }
}

window.addEventListener("DOMContentLoaded", loadProduct);
