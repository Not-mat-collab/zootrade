import { db, auth } from "./firebase.js";
import { collection, getDocs, addDoc, updateDoc, deleteDoc, doc } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";
import { onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";

const saveBtn = document.getElementById("save-btn");
const cancelBtn = document.getElementById("cancel-btn");
const adminList = document.getElementById("admin-list");
const logoutBtn = document.getElementById("logout-btn");

let animauxData = [];

onAuthStateChanged(auth, async (user) => {
  if (!user) {
    window.location.href = "login.html";
    return;
  }
  document.getElementById("admin-name").textContent = user.email;
  loadAnimaux();
});

logoutBtn.addEventListener("click", async () => {
  await signOut(auth);
  window.location.href = "login.html";
});

async function loadAnimaux() {
  const snapshot = await getDocs(collection(db, "products"));
  animauxData = snapshot.docs.map(d => ({ id: d.id, ...d.data() }));

  let html = "";
  animauxData.forEach(function(a, index) {
    html += "<div class='panier-item'>";
    html += "<span><strong>" + a.name + "</strong> — " + (a.species || "") + " — " + a.price + " € — stock: " + (a.stock || 0) + "</span>";
    html += "<div>";
    html += "<button onclick='editAnimal(" + index + ")'>Modifier</button> ";
    html += "<button class='supprimer' onclick='deleteAnimal(\"" + a.id + "\")'>Supprimer</button>";
    html += "</div></div>";
  });
  adminList.innerHTML = html;
}

saveBtn.addEventListener("click", async () => {
  const id = document.getElementById("edit-id").value;
  const data = {
    name: document.getElementById("name").value,
    species: document.getElementById("species").value,
    description: document.getElementById("description").value,
    price: parseFloat(document.getElementById("price").value),
    stock: parseInt(document.getElementById("stock").value) || 0,
    imageUrl: document.getElementById("imageUrl").value,
  };

  if (!data.name || !data.price) {
    alert("Nom et prix obligatoires !");
    return;
  }

  try {
    if (id) {
      await updateDoc(doc(db, "products", id), data);
      alert("Animal modifié !");
    } else {
      await addDoc(collection(db, "products"), data);
      alert("Animal ajouté !");
    }
    resetForm();
    loadAnimaux();
  } catch (err) {
    alert("Erreur : " + err.message);
  }
});

cancelBtn.addEventListener("click", resetForm);

window.editAnimal = function(index) {
  const a = animauxData[index];
  document.getElementById("edit-id").value = a.id;
  document.getElementById("name").value = a.name || "";
  document.getElementById("species").value = a.species || "";
  document.getElementById("description").value = a.description || "";
  document.getElementById("price").value = a.price || "";
  document.getElementById("stock").value = a.stock || "";
  document.getElementById("imageUrl").value = a.imageUrl || "";
  saveBtn.textContent = "Modifier l'animal";
  cancelBtn.style.display = "inline";
  window.scrollTo(0, 0);
};

window.deleteAnimal = async function(id) {
  if (!confirm("Supprimer cet animal ?")) return;
  await deleteDoc(doc(db, "products", id));
  loadAnimaux();
};

function resetForm() {
  document.getElementById("edit-id").value = "";
  document.getElementById("name").value = "";
  document.getElementById("species").value = "";
  document.getElementById("description").value = "";
  document.getElementById("price").value = "";
  document.getElementById("stock").value = "";
  document.getElementById("imageUrl").value = "";
  saveBtn.textContent = "Ajouter l'animal";
  cancelBtn.style.display = "none";
}