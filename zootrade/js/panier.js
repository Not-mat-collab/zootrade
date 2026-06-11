import { db, auth } from "./firebase.js";
import { collection, addDoc } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";
import { onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";

const panierItems = document.getElementById("panier-items");
const panierTotal = document.getElementById("panier-total");
const panierVide = document.getElementById("panier-vide");
const totalPrix = document.getElementById("total-prix");
const commanderBtn = document.getElementById("commander-btn");
const loginLink = document.getElementById("login-link");
const logoutBtn = document.getElementById("logout-btn");

let currentUser = null;

onAuthStateChanged(auth, (user) => {
  currentUser = user;
  if (user) {
    loginLink.style.display = "none";
    logoutBtn.style.display = "inline";
  } else {
    window.location.href = "login.html";
  }
});

logoutBtn.addEventListener("click", async () => {
  await signOut(auth);
  window.location.href = "login.html";
});

function renderPanier() {
  let panier = JSON.parse(localStorage.getItem("panier") || "[]");
  document.getElementById("panier-count").textContent = panier.reduce((acc, i) => acc + i.qty, 0);

  if (panier.length === 0) {
    panierItems.innerHTML = "";
    panierVide.style.display = "block";
    panierTotal.style.display = "none";
    return;
  }

  panierVide.style.display = "none";
  panierTotal.style.display = "block";

  let html = "";
  panier.forEach(function(item, index) {
    html += "<div class='panier-item'>";
    html += "<span class='panier-name'>" + item.name + "</span>";
    html += "<div class='panier-controls'>";
    html += "<button onclick='changeQty(" + index + ", -1)'>−</button>";
    html += "<span>" + item.qty + "</span>";
    html += "<button onclick='changeQty(" + index + ", 1)'>+</button>";
    html += "</div>";
    html += "<span class='panier-prix'>" + (item.price * item.qty).toFixed(2) + " €</span>";
    html += "<button class='supprimer' onclick='supprimerItem(" + index + ")'>Supprimer</button>";
    html += "</div>";
  });
  panierItems.innerHTML = html;

  const total = panier.reduce((acc, i) => acc + i.price * i.qty, 0);
  totalPrix.textContent = total.toFixed(2) + " €";
}

window.changeQty = function(index, delta) {
  let panier = JSON.parse(localStorage.getItem("panier") || "[]");
  panier[index].qty += delta;
  if (panier[index].qty <= 0) panier.splice(index, 1);
  localStorage.setItem("panier", JSON.stringify(panier));
  renderPanier();
};

window.supprimerItem = function(index) {
  let panier = JSON.parse(localStorage.getItem("panier") || "[]");
  panier.splice(index, 1);
  localStorage.setItem("panier", JSON.stringify(panier));
  renderPanier();
};

commanderBtn.addEventListener("click", async () => {
  if (!currentUser) {
    window.location.href = "login.html";
    return;
  }
  let panier = JSON.parse(localStorage.getItem("panier") || "[]");
  if (panier.length === 0) return;
  
  const total = panier.reduce((acc, i) => acc + i.price * i.qty, 0);

  try {
    await addDoc(collection(db, "orders"), {
      userId: currentUser.uid,
      items: panier,
      total: total,
      status: "en attente",
      createdAt: new Date()
    });
    localStorage.removeItem("panier");
    alert("Commande passée avec succès !");
    window.location.href = "index.html";
  } catch (err) {
    alert("Erreur : " + err.message);
  }
});

renderPanier();