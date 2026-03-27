# YPAGE-TP2-FLSTKDEVM1

**TP Séances n°2, 3 & 4 — Backend · ORM · Frontend React**
HTTP · REST · CRUD · Express · MongoDB · Mongoose · React · Vite · axios · Bruno

**Auteur :** Yohan PAGE

---

## Présentation

API REST complète pour la gestion d'utilisateurs, développée avec Node.js et Express.

- **TP2 :** données stockées en mémoire (tableau JavaScript), architecture MVC.
- **TP3 :** données persistées dans MongoDB via Mongoose, controller adapté en async/await.
- **TP4 :** frontend React (Vite) connecté à l'API, composants, state, axios.

---

## Stack technique

- **Runtime :** Node.js
- **Framework backend :** Express
- **Base de données :** MongoDB
- **ORM :** Mongoose
- **Framework frontend :** React + Vite
- **HTTP client :** axios
- **Tests API :** Bruno

---

## Structure du projet

```
TP2-FLKSTKDEVM1/
├── backend/
│   ├── config/
│   │   └── db.js                 # Connexion MongoDB
│   ├── data/
│   │   ├── users.js              # Données initiales en mémoire (TP2)
│   │   └── seed.js               # Script d'initialisation MongoDB
│   ├── models/
│   │   └── userModel.js          # Schéma Mongoose
│   ├── controllers/
│   │   └── userController.js     # Traitement des requêtes (async/await)
│   ├── routes/
│   │   └── users.js              # Câblage des routes
│   ├── .env                      # Variables d'environnement (non commité)
│   └── server.js                 # Point d'entrée Express (port 3001)
├── bruno/                        # Collection de tests Bruno
│   ├── environments/
│   │   └── local.bru
│   ├── errors/
│   └── bonus/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── UserCard.jsx
│   │   │   ├── UserList.jsx
│   │   │   └── UserForm.jsx
│   │   ├── services/
│   │   │   └── userService.js    # Appels API centralisés
│   │   └── App.jsx               # Composant racine
│   └── vite.config.js
├── captures/                     # Captures TP2
├── captures-tp3/                 # Captures TP3
│   └── erreurs/
├── captures-tp4/                 # Captures TP4
└── README.md
```

---

## Installation et lancement

### Prérequis

MongoDB doit tourner en local :

```bash
brew services start mongodb-community
```

### Lancement

```bash
cd backend
npm install
node data/seed.js   # initialise la base avec 3 utilisateurs (à faire une seule fois)
npm start
```

Le serveur démarre sur `http://localhost:3001`.

### Frontend (TP4)

```bash
cd frontend
npm install
npm run dev
```

Le frontend démarre sur `http://localhost:5173`.

---

## Endpoints

| Méthode | Route | Statut | Description |
|--------|-------|--------|-------------|
| GET | `/api/users` | 200 | Lister tous les utilisateurs |
| GET | `/api/users/:id` | 200 | Obtenir un utilisateur par id |
| POST | `/api/users` | 201 | Créer un nouvel utilisateur |
| PUT | `/api/users/:id` | 200 | Mettre à jour un utilisateur |
| DELETE | `/api/users/:id` | 204 | Supprimer un utilisateur |

**Query parameters :**
- `GET /api/users?role=admin` — filtre par rôle
- `GET /api/users?search=alice` — recherche par nom (insensible à la casse)
- `GET /api/users?page=1&limit=2` — pagination

### Codes d'erreur

| Code | Cas |
|------|-----|
| 400 | Champs `name` ou `email` manquants, ou `_id` au format invalide |
| 404 | Utilisateur introuvable |
| 409 | Email déjà utilisé |
| 500 | Erreur serveur inattendue |

---

## Modèle utilisateur

```json
{
  "_id": "69c6a05dc18632f4ad292478",
  "name": "Alice Martin",
  "email": "alice@example.com",
  "role": "admin",
  "createdAt": "2024-01-15T00:00:00.000Z"
}
```

---

## Tests Bruno

Ouvrir Bruno → **Open Collection** → sélectionner le dossier `bruno/` → activer l'environnement **local**.

Les requêtes sont numérotées et à exécuter dans l'ordre. Le `_id` de l'utilisateur créé en étape 02 est automatiquement réutilisé dans les étapes suivantes via la variable `{{createdId}}`.

---

## Scénario de test complet (TP3)

### 01 — GET /api/users — Liste initiale (3 utilisateurs)

![GET all users](captures-tp3/01%20GET%20AllUsers.png)

---

### 02 — POST /api/users — Création d'un utilisateur

![POST create user](captures-tp3/02%20POST%20create%20user.png)

---

### 03 — GET /api/users/:id — Récupération par _id

![GET user by id](captures-tp3/03%20GET%20user%20by%20id.png)

---

### 04 — PUT /api/users/:id — Mise à jour du rôle

![PUT update user](captures-tp3/04%20PUT%20update%20user%20by%20id.png)

---

### 05 — GET /api/users — Liste après création (4 utilisateurs)

![GET all users after create](captures-tp3/05%20GET%20AllUsers.png)

---

### 06 — DELETE /api/users/:id — Suppression

![DELETE user](captures-tp3/06%20DELETE%20user%20by%20id.png)

---

### 07 — GET /api/users/:id — Vérification suppression (404)

![GET deleted user](captures-tp3/07%20GET%20user%20supprime%20by%20id.png)

---

## Cas d'erreur MongoDB

### POST avec email déjà utilisé → 409 Conflict

![POST email dupliqué](captures-tp3/erreurs/01%20POST%20email%20duplique.png)

---

### GET avec _id invalide → 400 Bad Request

![GET id invalide](captures-tp3/erreurs/02%20GET%20id%20invalide.png)

---

### GET avec _id valide mais inexistant → 404 Not Found

![GET id inexistant](captures-tp3/erreurs/03%20GET%20id%20inexistant.png)

---

### PUT avec _id invalide → 400 Bad Request

![PUT id invalide](captures-tp3/erreurs/04%20PUT%20id%20invalide.png)

---

### DELETE avec _id invalide → 400 Bad Request

![DELETE id invalide](captures-tp3/erreurs/05%20DELETE%20id%20invalide.png)

---

## Test de persistance

1. Créer un utilisateur via POST, noter son `_id`
2. Redémarrer le serveur (`Ctrl+C` puis `npm start`)
3. GET `/api/users/:id` avec le `_id` noté → l'utilisateur est toujours présent

---

## Scénario de test complet (TP4)

### 01 — Liste des utilisateurs au chargement

![liste chargement](captures-tp4/01%20liste%20chargement.png)

---

### 02 — Création d'un utilisateur via le formulaire

![creation utilisateur](captures-tp4/02%20creation%20utilisateur.png)

---

### 03 — Suppression d'un utilisateur

![suppression utilisateur](captures-tp4/03%20suppression%20utilisateur.png)

---

### 04 — Erreur validation champ vide

![erreur champ vide](captures-tp4/04%20erreur%20champ%20vide.png)

---

### 05 — Erreur 409 email déjà utilisé

![erreur email dupliqué](captures-tp4/05%20erreur%20email%20duplique.png)

---

### 06 — Erreur de connexion (backend coupé)

![erreur backend coupé](captures-tp4/06%20erreur%20backend%20coup%C3%A9.png)

---

### 07 — Persistance des données après redémarrage

![persistance après redémarrage](captures-tp4/07%20persistance%20apr%C3%A8s%20redemarrage.png)
