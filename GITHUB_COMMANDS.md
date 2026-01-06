# Commandes complètes pour publier le projet sur GitHub

## Étape 1 : Initialiser Git (si pas déjà fait)

```bash
git init
```

## Étape 2 : Vérifier/Créer un fichier .gitignore

Assurez-vous que les fichiers sensibles ne sont pas commités.

## Étape 3 : Ajouter tous les fichiers

```bash
git add .
```

## Étape 4 : Faire le premier commit

```bash
git commit -m "Initial commit - Projet Rendezy"
```

## Étape 5 : Créer un dépôt sur GitHub

1. Aller sur https://github.com
2. Cliquer sur "New repository" ou "New"
3. Donner un nom au dépôt (ex: "rendesy" ou "projet-rendesy")
4. NE PAS cocher "Initialize this repository with a README"
5. Cliquer sur "Create repository"

## Étape 6 : Ajouter le remote GitHub

Remplacer `VOTRE_USERNAME` et `NOM_DU_DEPOT` par vos valeurs :

```bash
git remote add origin https://github.com/VOTRE_USERNAME/NOM_DU_DEPOT.git
```

Exemple :
```bash
git remote add origin https://github.com/votre-username/rendesy.git
```

## Étape 7 : Vérifier le remote

```bash
git remote -v
```

## Étape 8 : Pousser le code sur GitHub

### Première fois (créer la branche main) :

```bash
git branch -M main
git push -u origin main
```

### Pour les mises à jour suivantes :

```bash
git add .
git commit -m "Description de vos modifications"
git push
```

---

## Commandes complètes en une seule fois :

```bash
# 1. Initialiser Git
git init

# 2. Ajouter tous les fichiers
git add .

# 3. Premier commit
git commit -m "Initial commit - Projet Rendezy"

# 4. Créer le dépôt sur GitHub via le site web, puis :

# 5. Ajouter le remote (REMPLACER par votre URL)
git remote add origin https://github.com/VOTRE_USERNAME/NOM_DU_DEPOT.git

# 6. Renommer la branche en main
git branch -M main

# 7. Pousser le code
git push -u origin main
```

---

## Si vous avez besoin d'authentification :

### Option 1 : Token d'accès personnel (recommandé)

1. GitHub → Settings → Developer settings → Personal access tokens → Tokens (classic)
2. Générer un nouveau token avec les permissions `repo`
3. Utiliser le token comme mot de passe lors du push

### Option 2 : SSH (plus sécurisé)

```bash
# Générer une clé SSH (si pas déjà fait)
ssh-keygen -t ed25519 -C "votre_email@example.com"

# Ajouter la clé SSH à GitHub
# Copier le contenu de ~/.ssh/id_ed25519.pub et l'ajouter dans GitHub → Settings → SSH Keys

# Utiliser l'URL SSH au lieu de HTTPS
git remote set-url origin git@github.com:VOTRE_USERNAME/NOM_DU_DEPOT.git
```

---

## Commandes utiles pour la suite :

```bash
# Voir le statut
git status

# Voir l'historique
git log

# Créer une nouvelle branche
git checkout -b nom-de-la-branche

# Retourner sur main
git checkout main

# Merger une branche
git merge nom-de-la-branche

# Annuler les modifications non commitées
git restore .
```

