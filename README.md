Projet de Test Technique : wàxeho_test (Mini E-commerce API & Frontend)

Ce projet est une solution complète (API REST + Frontend) conçue pour répondre à un test technique portant sur les concepts fondamentaux de la gestion de catalogue et de commandes, avec un accent particulier sur l'intégrité des données et l'expérience utilisateur simple.

🎯 Objectif du Projet

L'objectif principal était de concevoir une application de gestion de commandes permettant :

L'Authentification des utilisateurs.

La Gestion du Catalogue de produits (CRUD complet).

La Création de Commandes avec gestion atomique des stocks.

L'affichage et l'interaction via une interface utilisateur moderne.

🧱 Architecture Technique (Stack)

Ce projet est construit sur une stack moderne et performante, garantissant une séparation claire des responsabilités (Backend/Frontend).

Domaine

Technologie

Rôle

Backend (API)

Laravel 11+

Cadre de travail PHP pour l'API REST.

Authentification

Laravel Sanctum

Gestion simple et sécurisée des jetons API (Tokens).

Base de données

MySQL/PostgreSQL

Stockage des données (tables users, products, orders, order_items).

Frontend (UI)

React

Bibliothèque JavaScript pour l'interface utilisateur.

Styling

Tailwind CSS

Framework CSS utilitaire pour un design responsive et rapide.

🛠️ Installation et Démarrage Rapide

Suivez ces étapes pour installer et lancer l'application localement.

1. Prérequis

Assurez-vous d'avoir installé :

PHP (version 8.2 ou supérieure)

Composer

Node.js et npm (ou yarn)

Un serveur de base de données (MySQL, PostgreSQL, ou SQLite pour un démarrage rapide).

2. Configuration du Backend (Laravel)

# Se placer dans le répertoire du projet
cd waxeho_test 

# 1. Installer les dépendances PHP
composer install

# 2. Copier le fichier d'environnement
cp .env.example .env

# 3. Générer la clé d'application
php artisan key:generate

# 4. Configurer les informations de la base de données dans le fichier .env
# DB_DATABASE=...
# DB_USERNAME=...
# DB_PASSWORD=...

# 5. Lancer les migrations pour créer les tables
php artisan migrate

# 6. (Optionnel) Alimenter la base de données avec des produits de test
php artisan db:seed


3. Démarrage du Backend (Serveur API)

Lancez le serveur de développement Laravel :

php artisan serve
# L'API est maintenant disponible sur [http://127.0.0.1:8000](http://127.0.0.1:8000)


4. Configuration et Démarrage du Frontend (React/Vite)

Le frontend est intégré dans le dossier resources/js et utilise Vite.

# 1. Installer les dépendances JavaScript
npm install

# 2. Lancer le serveur de développement Vite
npm run dev
# Le frontend est accessible via le serveur Laravel, mais les assets sont servis par Vite.


Ouvrez votre navigateur à l'adresse fournie par php artisan serve (par défaut http://127.0.0.1:8000).

🗺️ Modèle de Données (Database Schema)

Voici le schéma de données minimal utilisé pour l'application :

Table

Colonnes principales

Relations

users

id, name, email, password

-

products

id, name, sku, price, stock

-

orders

id, user_id, total, status

user_id (lien vers users)

order_items

id, order_id, product_id, qty, unit_price

order_id (lien vers orders), product_id (lien vers products)

⚙️ Fonctionnalités Clés et Choix Techniques

1. Sécurité et Authentification

Sanctum API Tokens: Utilisé pour gérer l'authentification des utilisateurs et la protection des routes API.

Hashage de Mot de Passe: Le hachage bcrypt est utilisé par défaut par Laravel.

Endpoints: /api/register et /api/login sont mis en place.

2. Intégrité des Transactions (Crucial)

La fonctionnalité la plus critique est la création de commande. Pour garantir l'intégrité des données, la décrémentation des stocks est effectuée dans une Transaction Atomique :

// Exemple de pseudo-code dans OrderController@store
DB::transaction(function () use ($request) {
    // 1. Vérification du stock pour chaque article
    // 2. Création de la commande (orders)
    // 3. Création des lignes de commande (order_items)
    // 4. Décrémentation du stock du produit (products.stock)
    // Si une étape échoue (ex: stock insuffisant), toutes les modifications sont annulées.
});


3. Frontend (React)

Design Unifié: Le frontend utilise un composant unique (App.jsx) pour gérer l'état global (authentification, panier) et le routage simple via l'état React, par souci de rapidité de développement.

Expérience Utilisateur: L'interface permet de se connecter, de parcourir le catalogue paginé et filtré, d'ajouter des produits au panier, et de valider la commande.

Style: Utilisation exclusive de Tailwind CSS pour une interface propre, moderne et entièrement responsive.

🧪 Tests

Les tests unitaires et fonctionnels sont cruciaux pour valider la logique métier.

PHPUnit (Backend) : Des tests sont implémentés pour s'assurer que :

L'authentification fonctionne correctement.

Le CRUD des produits est fonctionnel.

La transaction de commande est atomique et échoue correctement en cas de stock insuffisant.

Pour exécuter les tests du backend :

php artisan test

"""""""""""""""""""""""""""""""""""""""""""""""""""""Fichier .env """""""""""""""""""""""""""""""""""""""""""""""""""""""""
APP_NAME=Laravel
APP_ENV=local
APP_KEY=base64:ue0ZvxjbqfTWXqDLOiiW7KUFlJdnFCl1C+6hcKvTLq0=
APP_DEBUG=true
APP_URL=http://localhost

LOG_CHANNEL=stack
LOG_DEPRECATIONS_CHANNEL=null
LOG_LEVEL=debug

DB_CONNECTION=sqlite
#DB_HOST=127.0.0.1
#DB_PORT=5432
DB_DATABASE=database/database.sqlite
#DB_DATABASE=waxeho_test
#DB_USERNAME=postgres
#DB_PASSWORD=mon_mot_de_passe_123

BROADCAST_DRIVER=log
CACHE_DRIVER=file
FILESYSTEM_DISK=local
QUEUE_CONNECTION=sync
SESSION_DRIVER=file
SESSION_LIFETIME=120

MEMCACHED_HOST=127.0.0.1

REDIS_HOST=127.0.0.1
REDIS_PASSWORD=null
REDIS_PORT=6379

MAIL_MAILER=smtp
MAIL_HOST=mailpit
MAIL_PORT=1025
MAIL_USERNAME=null
MAIL_PASSWORD=null
MAIL_ENCRYPTION=null
MAIL_FROM_ADDRESS="hello@example.com"
MAIL_FROM_NAME="${APP_NAME}"

AWS_ACCESS_KEY_ID=
AWS_SECRET_ACCESS_KEY=
AWS_DEFAULT_REGION=us-east-1
AWS_BUCKET=
AWS_USE_PATH_STYLE_ENDPOINT=false

PUSHER_APP_ID=
PUSHER_APP_KEY=
PUSHER_APP_SECRET=
PUSHER_HOST=
PUSHER_PORT=443
PUSHER_SCHEME=https
PUSHER_APP_CLUSTER=mt1

VITE_APP_NAME="${APP_NAME}"
VITE_PUSHER_APP_KEY="${PUSHER_APP_KEY}"
VITE_PUSHER_HOST="${PUSHER_HOST}"
VITE_PUSHER_PORT="${PUSHER_PORT}"
VITE_PUSHER_SCHEME="${PUSHER_SCHEME}"
VITE_PUSHER_APP_CLUSTER="${PUSHER_APP_CLUSTER}"
""""""""""""""""""""""""""""""""""""""""""end""""""""""""""""""""""""""""""""""""
