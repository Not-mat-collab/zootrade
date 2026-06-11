# 🦁 ZooTrade

> Plateforme e-commerce B2B de vente d'animaux à destination des zoos professionnels.  
> Projet étudiant EPSI 2026 — Binôme : Mathis & Mathéo

🌐 **Site en ligne** : [https://epsi-efcd3.web.app](https://epsi-efcd3.web.app)

---

## 📋 Présentation

ZooTrade est un site e-commerce fictif permettant aux zoos professionnels d'acquérir des animaux en ligne. Le projet couvre l'ensemble du parcours utilisateur : catalogue, authentification, panier, commandes et interface d'administration, le tout connecté à Firebase.

---

## ✨ Fonctionnalités

### Visiteur
- Parcourir le catalogue d'animaux avec photos
- Filtrer par espèce et rechercher par nom
- Voir le stock disponible par animal

### Client connecté
- Créer un compte / se connecter (Firebase Auth)
- Message de bienvenue personnalisé dans la nav
- Ajouter des animaux au panier
- Modifier les quantités ou supprimer des articles
- Passer une commande (avec vérification du stock)
- Consulter l'historique de ses commandes et leur statut en temps réel

### Administrateur (accès restreint)
- Accès réservé à `mathisbarbat@gmail.com` et `matheo.corre.89@gmail.com`
- Ajouter, modifier, supprimer des animaux
- Gérer les stocks et les prix
- Changer le statut des commandes (en attente → confirmée → expédiée → annulée)

---

## 🛠️ Stack technique

| Couche | Technologie |
|--------|-------------|
| Frontend | HTML / CSS / JavaScript vanilla |
| Base de données | Firebase Firestore (NoSQL) |
| Authentification | Firebase Auth (Email/Password) |
| Hébergement | Firebase Hosting (forfait Spark — gratuit) |
| Versionning | GitHub |
| Maquettes | Stitch (Google) |
| Gestion de projet | Trello |

---

## 🗄️ Structure Firestore

```
products/
  └── { name, species, description, price, stock, imageUrl }

users/
  └── { displayName, email, role, createdAt }

orders/
  └── { userId, items[], total, status, createdAt }
```

---

## 📁 Structure du projet

```
zootrade/
├── index.html          ← Catalogue
├── login.html          ← Connexion
├── register.html       ← Inscription
├── panier.html         ← Panier
├── commandes.html      ← Historique commandes
├── admin.html          ← Interface admin
├── 404.html            ← Page d'erreur personnalisée
├── css/
│   └── style.css       ← Thème safari (vert, beige, or)
└── js/
    ├── firebase.js     ← Configuration Firebase
    ├── auth.js         ← Authentification
    ├── catalogue.js    ← Affichage produits + rupture stock
    ├── panier.js       ← Logique panier + décrémentation stock
    ├── commandes.js    ← Historique commandes client
    ├── admin.js        ← CRUD produits
    └── orders-admin.js ← Gestion statuts commandes
```

---

## 🚀 Installation locale

1. Cloner le repo
```bash
git clone https://github.com/Not-mat-collab/zootrade.git
cd zootrade
git checkout feature/mathis
```

2. Ouvrir dans VSCode et lancer avec l'extension **Live Server**
   - Clic droit sur `index.html` → *Open with Live Server*
   - Le site tourne sur `http://127.0.0.1:5500`

> ⚠️ Ne pas ouvrir en `file://` — les modules ES6 nécessitent un serveur local.

---

## 🌍 Déploiement Firebase

```bash
npm install -g firebase-tools
firebase login
firebase init hosting
firebase deploy
```

Site disponible sur : **https://epsi-efcd3.web.app**

---

## 👥 Répartition des tâches

| Feature | Mathis (Front) | Mathéo (Back) |
|---------|---------------|---------------|
| Catalogue | Pages liste, filtres, rupture stock | Collection products + requêtes Firestore |
| Auth | Pages login / register / profil | Firebase Auth + collection users |
| Panier / Commande | Pages panier & confirmation | Collections orders, vérif stock |
| Admin | Interface CRUD produits & commandes | Règles accès, gestion statuts |
| Maquettes | — | Stitch (Google) |
| Trello | — | Organisation des tâches |

---

## 🌿 Branches Git

| Branche | Rôle |
|---------|------|
| `main` | Code stable — pas de commit direct |
| `feature/mathis` | Développement front (Mathis) |
| `feature/matheo` | Développement back (Mathéo) |

---

## 🎨 Design

Thème **nature / safari** avec :
- Fond : `#F5F0E8` (beige)
- Vert forêt : `#2C4A2E`
- Or : `#D4A853`
- Polices : Georgia (titres) + Segoe UI (corps)
- Responsive mobile via media queries

---

## 📄 Licence

Projet étudiant fictif — EPSI 2026
