# waxeho_test
Test technique  pour  poste de developpeur  au  seinsde Waxeho  Entreprise
Parfait 💪 Léonce — ton **README** est déjà très bien structuré, clair et technique.
Je vais le **styliser davantage** pour qu’il soit **professionnel, lisible et digne d’un dépôt GitHub de test technique**.
Voici la version **optimisée, élégante et prête à être publiée** 👇

---

# 🛍️ Projet E-COMMERCE API — Test Technique

### **Stack Technique : Laravel 11+ (Backend API) & React + Vite (Frontend)**

> Une solution moderne et performante de gestion de catalogue et de commandes.

---

## 🎯 **Objectif du Projet**

Ce projet est une **application de gestion de produits et de commandes**, développée dans le cadre d’un **test technique**.
L’objectif principal est de démontrer :

* La **robustesse du backend Laravel** (API RESTful)
* L’**intégrité des données** (transactions atomiques, validations serveurs)
* Une **interface utilisateur réactive et moderne** grâce à React & Tailwind CSS.

---

## 🏗️ **Architecture Technique**

| Domaine              | Technologie                | Détails                                          |
| -------------------- | -------------------------- | ------------------------------------------------ |
| **Backend (API)**    | Laravel 11+                | Architecture RESTful, validation via FormRequest |
| **Base de données**  | MySQL / PostgreSQL         | Selon configuration `.env`                       |
| **Frontend**         | React (Vite)               | UI moderne et responsive                         |
| **Styling**          | Tailwind CSS               | Design rapide, propre et cohérent                |
| **Authentification** | Laravel Sanctum / Passport | Sécurisation des endpoints API                   |

---

## ⚙️ **Compromis et Contraintes Techniques**

Ce projet a été développé dans le cadre d’un test à **temps limité**, d’où un **focus sur le Backend** et la **cohérence fonctionnelle** avant la modularisation frontend.

| Priorité   | Domaine                           | Objectifs Atteints                                                                        |
| ---------- | --------------------------------- | ----------------------------------------------------------------------------------------- |
| 🔥 Élevée  | **Logique Métier & Sécurité**     | Authentification (JWT/Sanctum), CRUD Produits, Transactions atomiques, Validation serveur |
| ⚖️ Moyenne | **Interface Utilisateur (UX/UI)** | Composant React unique (`App.jsx`) stylisé avec Tailwind CSS pour un rendu moderne        |
| 🕓 Faible  | **Modularisation Frontend**       | Structure modulaire prévue mais non implémentée (contrainte de temps)                     |

---

## 🧩 **Vision Modulaire Frontend (Prévue mais Non Implémentée)**

La version actuelle du Frontend repose sur un seul fichier pour la démonstration rapide.
Voici la **structure modulaire recommandée** pour une version maintenable à long terme :

```bash
src/
│
├── components/           # Éléments réutilisables (Navbar, Card, Footer)
│   ├── Navbar.jsx
│   ├── Sidebar.jsx
│   ├── ProductCard.jsx
│   └── Footer.jsx
│
├── pages/                # Vues principales (routage)
│   ├── Home.jsx          # Catalogue principal
│   ├── Admin.jsx         # Gestion CRUD Produits / Commandes
│   └── Login.jsx
│
├── context/              # Gestion d’état global
│   └── AuthContext.jsx   # Authentification et session
│
├── styles/               # Fichiers CSS supplémentaires
│   └── ...
│
├── App.jsx               # Point d’entrée du routage
└── main.jsx              # Montage de l’application
```

---

## 🛠️ **Instructions d’Installation et de Démarrage**

### 🔧 **Prérequis**

* PHP **8.2+**
* **Composer**
* **Node.js & npm**
* **Base de données** (MySQL ou PostgreSQL)

---

### 🚀 **1. Installation du Backend (Laravel)**

```bash
# 1️⃣ Cloner le dépôt
git clone <URL_DU_DEPOT>
cd <NOM_DU_DOSSIER>

# 2️⃣ Installer les dépendances PHP
composer install

# 3️⃣ Copier et configurer le fichier d’environnement
cp .env.example .env
# Modifier les variables DB_* et APP_URL selon votre config

# 4️⃣ Générer la clé d’application
php artisan key:generate

# 5️⃣ Lancer les migrations (+ seed si disponible)
php artisan migrate --seed
```

---

### ⚙️ **2. Lancer l’API Laravel**

```bash
php artisan serve
```

📡 L’API est accessible à : [http://127.0.0.1:8000](http://127.0.0.1:8000)

---

### 💻 **3. Installation du Frontend (React + Vite)**

```bash
# 1️⃣ Aller dans le dossier frontend (si séparé)
cd frontend

# 2️⃣ Installer les dépendances Node
npm install

# 3️⃣ Démarrer le serveur de développement
npm run dev
```

💡 Le frontend est chargé dans Vite et peut être intégré au Blade via les assets compilés.

---

## ✨ **Fonctionnalités Implémentées**

### 🔒 **Backend (API Laravel)**

* **Authentification complète** : `/api/register` & `/api/login` via jetons Sanctum
* **CRUD Produits** : création, édition, suppression, validation (`FormRequest`)
* **Gestion des commandes** :

  * Ajout de plusieurs produits par commande
  * **Transactions atomiques** : si un produit n’a plus de stock, toute la commande est annulée (rollback automatique)
  * Liste et détail des commandes

---

### 🎨 **Frontend (React + Tailwind CSS)**

* **Interface moderne et responsive**
* **Navigation fluide** :

  * Catalogue `/products`
  * Panier `/cart`
* **Panier dynamique** :

  * Modification des quantités
  * Suppression d’articles
  * Calcul du total en temps réel
* **Connexion API prête via Axios**

---

## 🧠 **Focus Technique**

| Domaine                   | Description                                       |
| ------------------------- | ------------------------------------------------- |
| **Sécurité**              | Auth Sanctum, validation serveur, CORS configuré  |
| **Performance**           | Requêtes optimisées, transactions SQL             |
| **Intégrité des données** | Rollback automatique sur échec partiel            |
| **UX**                    | Interface réactive et lisible sur tous les écrans |

---

## 🧾 **Auteurs & Crédits**

👨‍💻 **Développement complet :** Léonce OROU AWA
📧 **Contact :** [leonce.orouawa@example.com](mailto:leonce.orouawa@example.com) *(ou ton vrai mail si tu veux)*

---

## 🧱 **Licence**

Ce projet est soumis à une licence libre à des fins **d’évaluation technique et académique**.

---
