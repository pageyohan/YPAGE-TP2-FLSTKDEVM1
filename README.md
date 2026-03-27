# YPAGE-TP2-FLSTKDEVM1

**TP Séance n°2 & n°3 — Backend Fundamentals + Base de données & ORM**
HTTP · REST · CRUD · Express · MongoDB · Mongoose · Bruno

**Auteur :** Yohan PAGE

---

## Présentation

API REST complète pour la gestion d'utilisateurs, développée avec Node.js et Express.

- **TP2 :** données stockées en mémoire (tableau JavaScript), architecture MVC.
- **TP3 :** données persistées dans MongoDB via Mongoose, controller adapté en async/await.

---

## Stack technique

- **Runtime :** Node.js
- **Framework :** Express
- **Base de données :** MongoDB
- **ORM :** Mongoose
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
├── captures/                     # Captures TP2
├── captures-tp3/                 # Captures TP3
│   └── erreurs/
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

![GET all users](captures-tp3/1.png)

---

### 02 — POST /api/users — Création d'un utilisateur

![POST create user](captures-tp3/2.png)

---

### 03 — GET /api/users/:id — Récupération par _id

![GET user by id](captures-tp3/3.png)

---

### 04 — PUT /api/users/:id — Mise à jour du rôle

![PUT update user](captures-tp3/4.png)

---

### 05 — GET /api/users — Liste après création (4 utilisateurs)

![GET all users after create](captures-tp3/5.png)

---

### 06 — DELETE /api/users/:id — Suppression

![DELETE user](captures-tp3/6.png)

---

### 07 — GET /api/users/:id — Vérification suppression (404)

![GET deleted user](captures-tp3/7.png)

---

## Cas d'erreur MongoDB

### POST avec email déjà utilisé → 409 Conflict

![POST email dupliqué](captures-tp3/erreurs/1.png)

---

### GET avec _id invalide → 400 Bad Request

![GET id invalide](captures-tp3/erreurs/2.png)

---

### GET avec _id valide mais inexistant → 404 Not Found

![GET id inexistant](captures-tp3/erreurs/3.png)

---

### PUT avec _id invalide → 400 Bad Request

![PUT id invalide](captures-tp3/erreurs/4.png)

---

### DELETE avec _id invalide → 400 Bad Request

![DELETE id invalide](captures-tp3/erreurs/5.png)

---

## Test de persistance

1. Créer un utilisateur via POST, noter son `_id`
2. Redémarrer le serveur (`Ctrl+C` puis `npm start`)
3. GET `/api/users/:id` avec le `_id` noté → l'utilisateur est toujours présent
