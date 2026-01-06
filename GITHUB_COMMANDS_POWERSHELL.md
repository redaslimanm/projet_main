# Commandes complètes pour publier le projet sur GitHub (PowerShell)

## ⚠️ IMPORTANT : Ces commandes sont pour PowerShell Windows

---

## Étape 1 : Initialiser Git

```powershell
cd c:\xampp\htdocs\meriem
git init
```

## Étape 2 : Ajouter tous les fichiers

```powershell
git add .
```

## Étape 3 : Faire le premier commit

```powershell
git commit -m "Initial commit - Projet Rendezy"
```

## Étape 4 : Créer un dépôt sur GitHub

1. Aller sur **https://github.com**
2. Cliquer sur **"New repository"** ou le bouton **"+"** → **"New repository"**
3. Donner un nom au dépôt (ex: `rendesy` ou `projet-rendesy`)
4. **NE PAS** cocher "Initialize this repository with a README"
5. Cliquer sur **"Create repository"**

## Étape 5 : Ajouter le remote GitHub

**REMPLACER** `VOTRE_USERNAME` et `NOM_DU_DEPOT` par vos valeurs réelles :

```powershell
git remote add origin https://github.com/VOTRE_USERNAME/NOM_DU_DEPOT.git
```

**Exemple :**
```powershell
git remote add origin https://github.com/meriem/rendesy.git
```

## Étape 6 : Vérifier le remote

```powershell
git remote -v
```

## Étape 7 : Renommer la branche en main (si nécessaire)

```powershell
git branch -M main
```

## Étape 8 : Pousser le code sur GitHub

```powershell
git push -u origin main
```

---

## 🚀 Commandes complètes en une seule fois (à copier-coller) :

```powershell
# Aller dans le dossier du projet
cd c:\xampp\htdocs\meriem

# Initialiser Git
git init

# Ajouter tous les fichiers
git add .

# Premier commit
git commit -m "Initial commit - Projet Rendezy"

# Ajouter le remote (REMPLACER par votre URL GitHub)
git remote add origin https://github.com/VOTRE_USERNAME/NOM_DU_DEPOT.git

# Vérifier le remote
git remote -v

# Renommer la branche en main
git branch -M main

# Pousser le code (vous devrez vous authentifier)
git push -u origin main
```

---

## 🔐 Authentification GitHub

Quand vous faites `git push`, GitHub vous demandera de vous connecter :

### Option 1 : Token d'accès personnel (recommandé)

1. GitHub → **Settings** (icône profil en haut à droite)
2. **Developer settings** (bas de la page)
3. **Personal access tokens** → **Tokens (classic)**
4. **Generate new token** → **Generate new token (classic)**
5. Donner un nom au token
6. Sélectionner les permissions : **repo** (toutes les permissions repo)
7. Cliquer sur **Generate token**
8. **COPIER LE TOKEN** (vous ne pourrez plus le voir après)
9. Lors du `git push`, utilisez votre nom d'utilisateur GitHub et le token comme mot de passe

### Option 2 : GitHub CLI

```powershell
# Installer GitHub CLI
winget install --id GitHub.cli

# Se connecter
gh auth login

# Pousser le code
git push -u origin main
```

---

## 📝 Commandes pour les mises à jour futures

```powershell
# Voir les fichiers modifiés
git status

# Ajouter tous les fichiers modifiés
git add .

# Faire un commit avec un message
git commit -m "Description de vos modifications"

# Pousser vers GitHub
git push
```

---

## 🔍 Commandes utiles

```powershell
# Voir l'historique des commits
git log

# Voir les branches
git branch

# Créer une nouvelle branche
git checkout -b nom-de-la-branche

# Retourner sur main
git checkout main

# Voir les remotes configurés
git remote -v

# Changer l'URL du remote
git remote set-url origin https://github.com/VOTRE_USERNAME/NOM_DU_DEPOT.git
```

---

## ❓ Résolution de problèmes

### Si vous avez déjà un dépôt Git :

```powershell
# Vérifier s'il y a déjà un remote
git remote -v

# Si oui, mettre à jour l'URL
git remote set-url origin https://github.com/VOTRE_USERNAME/NOM_DU_DEPOT.git
```

### Si vous avez des erreurs d'authentification :

```powershell
# Vérifier la configuration Git
git config --global user.name "Votre Nom"
git config --global user.email "votre.email@example.com"

# Utiliser GitHub CLI pour l'authentification
gh auth login
```

---

## ✅ Checklist avant de pousser

- [ ] Git est initialisé (`git init`)
- [ ] Tous les fichiers sont ajoutés (`git add .`)
- [ ] Premier commit est fait (`git commit -m "..."`)
- [ ] Dépôt GitHub est créé sur le site web
- [ ] Remote est ajouté (`git remote add origin ...`)
- [ ] Branche est renommée en `main` (`git branch -M main`)
- [ ] Authentification GitHub est configurée

