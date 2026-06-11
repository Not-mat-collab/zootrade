import { db, auth } from "./firebase.js";
import { collection, getDocs } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";
import { onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";

const grid = document.getElementById("catalogue-grid");
const searchInput = document.getElementById("search");
const filterEspece = document.getElementById("filter-espece");
const loginLink = document.getElementById("login-link");
const logoutBtn = document.getElementById("logout-btn");

let allAnimaux = [];
let currentUser = null;

onAuthStateChanged(auth, (user) => {
  currentUser = user;
  if (user) {
    loginLink.style.display = "none";
    logoutBtn.style.display = "inline";
  } else {
    loginLink.style.display = "inline";
    logoutBtn.style.display = "none";
  }
});

logoutBtn.addEventListener("click", async () => {
  await signOut(auth);
  window.location.reload();
});

async function loadAnimaux() {
  const snapshot = await getDocs(collection(db, "products"));
  allAnimaux = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  renderCatalogue(allAnimaux);
}

function renderCatalogue(animaux) {
  if (animaux.length === 0) {
    grid.innerHTML = "<p>Aucun animal trouve.</p>";
    return;
  }
  let html = "";
  animaux.forEach(function(animal) {
    const img = animal.imageUrl ? animal.imageUrl : "https://placehold.co/300x200?text=Animal";
    const species = animal.species ? animal.species : "";
    const desc = animal.description ? animal.description : "";
    html += "<div class='card'>";
    html += "<img src='" + img + "' alt='" + animal.name + "'>";
    html += "<div class='card-body'>";
    html += "<h3>" + animal.name + "</h3>";
    html += "<p class='espece'>" + species + "</p>";
    html += "<p class='description'>" + desc + "</p>";
    html += "<div class='card-footer'>";
    html += "<span class='prix'>" + animal.price + " €</span>";
    html += "<button onclick=\"ajouterPanier('" + animal.id + "', '" + animal.name + "', " + animal.price + ")\">Ajouter au panier</button>";
    html += "</div></div></div>";
  });
  grid.innerHTML = html;
}

searchInput.addEventListener("input", filtrer);
filterEspece.addEventListener("change", filtrer);

function filtrer() {
  const search = searchInput.value.toLowerCase();
  const espece = filterEspece.value;
  const filtered = allAnimaux.filter(function(a) {
    const matchSearch = a.name.toLowerCase().includes(search);
    const matchEspece = espece === "" || a.species === espece;
    return matchSearch && matchEspece;
  });
  renderCatalogue(filtered);
}

window.ajouterPanier = function(id, name, price) {
  if (!currentUser) {
    window.location.href = "login.html";
    return;
  }
  let panier = JSON.parse(localStorage.getItem("panier") || "[]");
  const existing = panier.find(function(i) { return i.id === id; });
  if (existing) {
    existing.qty += 1;
  } else {
    panier.push({ id: id, name: name, price: price, qty: 1 });
  }
  localStorage.setItem("panier", JSON.stringify(panier));
  document.getElementById("panier-count").textContent = panier.reduce(function(acc, i) { return acc + i.qty; }, 0);
  alert(name + " ajouté au panier !");
};

const panierInit = JSON.parse(localStorage.getItem("panier") || "[]");
document.getElementById("panier-count").textContent = panierInit.reduce(function(acc, i) { return acc + i.qty; }, 0);

loadAnimaux();