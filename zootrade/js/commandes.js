import { db, auth } from "./firebase.js";
import { collection, query, where, getDocs, orderBy } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";
import { onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";

const list = document.getElementById("commandes-list");
const logoutBtn = document.getElementById("logout-btn");

logoutBtn.addEventListener("click", async () => {
  await signOut(auth);
  window.location.href = "login.html";
});

onAuthStateChanged(auth, async (user) => {
  if (!user) {
    window.location.href = "login.html";
    return;
  }
  loadCommandes(user.uid);
});

async function loadCommandes(userId) {
  const q = query(collection(db, "orders"), where("userId", "==", userId));
  const snapshot = await getDocs(q);

  if (snapshot.empty) {
    list.innerHTML = "<p>Vous n'avez pas encore passé de commande.</p>";
    return;
  }

  const commandes = snapshot.docs
    .map(d => ({ id: d.id, ...d.data() }))
    .sort((a, b) => b.createdAt?.toMillis() - a.createdAt?.toMillis());

  let html = "";
  commandes.forEach(function(cmd) {
    const date = cmd.createdAt ? new Date(cmd.createdAt.toMillis()).toLocaleDateString("fr-FR", {
      day: "2-digit", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit"
    }) : "Date inconnue";

    const statusColor = {
      "en attente": "#D4A853",
      "confirmée": "#4A7C59",
      "expédiée": "#2C4A2E",
      "annulée": "#8B2E2E"
    }[cmd.status] || "#888";

    html += "<div class='commande-card'>";
    html += "<div class='commande-header'>";
    html += "<span class='commande-date'>" + date + "</span>";
    html += "<span class='commande-status' style='background:" + statusColor + "'>" + cmd.status + "</span>";
    html += "</div>";
    html += "<div class='commande-items'>";
    cmd.items.forEach(function(item) {
      html += "<div class='commande-item'>";
      html += "<span>" + item.name + " x" + item.qty + "</span>";
      html += "<span>" + (item.price * item.qty).toLocaleString("fr-FR") + " €</span>";
      html += "</div>";
    });
    html += "</div>";
    html += "<div class='commande-total'>Total : <strong>" + cmd.total.toLocaleString("fr-FR") + " €</strong></div>";
    html += "</div>";
  });

  list.innerHTML = html;
}