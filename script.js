// Products: naam, price aur photo yahan se badlein
const products = [
  { name: "College Bags", old: "1,099.00", price: "499.00", img: "https://placehold.co/500x500/e8e9e7/1c2a1d?text=College+Bag" },
  { name: "Office Bags", old: "1,099.00", price: "499.00", img: "https://placehold.co/500x500/e8e9e7/1c2a1d?text=Office+Bag" },
  { name: "Kids Bags", old: "1,099.00", price: "499.00", img: "https://placehold.co/500x500/e8e9e7/1c2a1d?text=Kids+Bag" },
  { name: "Tuck Model Backpack", old: "1,099.00", price: "499.00", img: "https://placehold.co/500x500/e8e9e7/1c2a1d?text=Backpack" }
];
const box = document.getElementById("products");

box.innerHTML = products.map(p => `
  <div class="card">
    <span class="badge">Sale!</span>
    <button class="heart" aria-label="Wishlist">♡</button>
    <img src="${p.img}" alt="${p.name}">
    <h3 style="font:400 15px Figtree,sans-serif">${p.name}</h3>
    <p class="price"><del>₹${p.old}</del><b>₹${p.price}</b></p>
    <button class="add">🛒 Add to Cart</button>
  </div>`).join("");

let count = 0;
box.addEventListener("click", e => {
  if (e.target.classList.contains("add")) {
    document.getElementById("count").textContent = ++count;
  }
  if (e.target.classList.contains("heart")) {
    e.target.textContent = e.target.textContent === "♡" ? "♥" : "♡";
  }
});

document.getElementById("search").addEventListener("input", e => {
  const q = e.target.value.toLowerCase();
  box.querySelectorAll(".card").forEach(card => {
    card.style.display = card.querySelector("h3").textContent.toLowerCase().includes(q) ? "" : "none";
  });
});

document.getElementById("menuBtn").onclick = () =>
  document.getElementById("nav").classList.toggle("open");

document.getElementById("news").onsubmit = e => {
  e.preventDefault();
  document.getElementById("msg").textContent = "Demo site: email abhi save nahi hota.";
};
