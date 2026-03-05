# YPAGE-TP2-FLSTKDEVM1

**TP Séance n°2 — Backend Fundamentals**
HTTP · REST · CRUD · Express · Bruno

**Auteur :** Yohan PAGE

---

## Présentation

API REST complète pour la gestion d'utilisateurs, développée avec Node.js et Express.
Les données sont stockées en mémoire (tableau JavaScript).
Architecture MVC : Models / Controllers / Routes.

---

## Stack technique

- **Runtime :** Node.js
- **Framework :** Express
- **Tests API :** Bruno

---

## Structure du projet

```
TP2-FLKSTKDEVM1/
├── backend/
│   ├── data/
│   │   └── users.js              # Données initiales (3 utilisateurs)
│   ├── models/
│   │   └── userModel.js          # Logique d'accès aux données
│   ├── controllers/
│   │   └── userController.js     # Traitement des requêtes HTTP
│   ├── routes/
│   │   └── users.js              # Câblage des routes
│   └── server.js                 # Point d'entrée Express (port 3001)
├── bruno/                        # Collection de tests Bruno
│   ├── environments/
│   │   └── local.bru
│   ├── errors/
│   └── bonus/
├── captures/                     # Captures des tests
└── README.md
```

---

## Installation et lancement

```bash
cd backend
npm install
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

**Query parameter bonus :** `GET /api/users?role=admin` — filtre par rôle.

### Codes d'erreur

| Code | Cas |
|------|-----|
| 400 | Champs `name` ou `email` manquants |
| 404 | Utilisateur introuvable |
| 409 | Email déjà utilisé |

---

## Modèle utilisateur

```json
{
  "id": 1,
  "name": "Alice Martin",
  "email": "alice@example.com",
  "role": "admin",
  "createdAt": "2024-01-15"
}
```

---

## Tests Bruno

Ouvrir Bruno → **Open Collection** → sélectionner le dossier `bruno/` → activer l'environnement **local**.

Les requêtes sont numérotées et à exécuter dans l'ordre. L'id de l'utilisateur créé en étape 02 est automatiquement réutilisé dans les étapes suivantes via la variable `{{createdId}}`.

---

## Scénario de test complet

### 01 — GET /api/users — Liste initiale (3 utilisateurs)

![GET all users](captures/01%20GET%20AllUsers.png)

---

### 02 — POST /api/users — Création d'un utilisateur

![POST create user](captures/02%20POST%20create%20user.png)

---

### 03 — GET /api/users/:id — Récupération par id

![GET user by id](captures/03%20GET%20user%20by%20id.png)

---

### 04 — PUT /api/users/:id — Mise à jour du rôle

![PUT update user](captures/04%20PUT%20update%20user%20by%20id.png)

---

### 05 — GET /api/users — Liste après création (4 utilisateurs)

![GET all users after create](captures/05%20GET%20AllUsers.png)

---

### 06 — DELETE /api/users/:id — Suppression

![DELETE user](captures/06%20DELETE%20user%20by%20id.png)

---

### 07 — GET /api/users/:id — Vérification suppression (404)

![GET deleted user](captures/07%20GET%20user%20supprime%20by%20id.png)
