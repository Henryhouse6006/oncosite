# OncoInfo — Site d'information en oncologie

Site d'information médicale pédagogique en oncologie, destiné aux patients et au grand public.  
Créé et maintenu par un médecin oncologue-radiothérapeute.

---

## 🌐 Aperçu du site

**OncoInfo** est un site statique (HTML/CSS/JS pur), conçu pour être hébergé gratuitement sur **GitHub Pages**.

### Pages incluses

| Page | Description |
|------|-------------|
| `index.html` | Accueil avec hélix ADN animée, recherche, FAQ |
| `pages/comprendre-cancer.html` | Mécanismes moléculaires, facteurs de risque, stades |
| `pages/traitements.html` | Chirurgie, chimio, immunothérapie, thérapies ciblées… |
| `pages/radiotherapie.html` | Section développée : accélérateur, RCMI, stéréotaxie, protonthérapie |
| `pages/effets-secondaires.html` | Fiches pédagogiques par effet secondaire |
| `pages/faq.html` | FAQ interactive par catégorie |
| `pages/a-propos.html` | Présentation du médecin, sources |
| `pages/cancer-sein.html` | Cancer du sein : sous-types moléculaires, traitements |
| `pages/cancer-poumon.html` | Cancer du poumon : mutations, immunothérapie, SBRT |
| `pages/cancer-colorectal.html` | Cancer colorectal : dépistage FIT, protocoles chimio |
| `pages/cancer-prostate.html` | Cancer prostate : PSA, Gleason ISUP, surveillance active |

---

## 🚀 Publication sur GitHub Pages — Guide pas à pas

### Prérequis
- Un compte GitHub gratuit → [github.com/signup](https://github.com/signup)
- Git installé sur votre ordinateur → [git-scm.com/downloads](https://git-scm.com/downloads)
- *(Optionnel mais recommandé)* GitHub Desktop → [desktop.github.com](https://desktop.github.com)

---

### Méthode 1 — Glisser-déposer via l'interface web (la plus simple)

**Étape 1 : Créer un dépôt GitHub**
1. Connectez-vous sur [github.com](https://github.com)
2. Cliquez sur le bouton **+** (en haut à droite) → **New repository**
3. Nom du dépôt : `oncoinfo` (ou le nom de votre choix)
4. Sélectionnez **Public** (obligatoire pour GitHub Pages gratuit)
5. Cochez **Add a README file**
6. Cliquez **Create repository**

**Étape 2 : Uploader les fichiers**
1. Dans votre nouveau dépôt, cliquez **Add file** → **Upload files**
2. Glissez-déposez le dossier `oncologie-site` entier, OU tous les fichiers individuellement
3. Cliquez **Commit changes**

**Étape 3 : Activer GitHub Pages**
1. Allez dans l'onglet **Settings** de votre dépôt
2. Dans le menu gauche, cliquez **Pages**
3. Sous *Source*, sélectionnez **Deploy from a branch**
4. Choisissez la branche **main** et le dossier **/ (root)**
5. Cliquez **Save**

**Étape 4 : Accéder à votre site**
Après 1 à 3 minutes, votre site sera accessible à l'adresse :
```
https://VOTRE-USERNAME.github.io/oncoinfo/
```

---

### Méthode 2 — Via Git en ligne de commande

```bash
# 1. Initialisez Git dans le dossier du site
cd oncologie-site
git init
git add .
git commit -m "Initial commit — OncoInfo"

# 2. Connectez à votre dépôt GitHub
git remote add origin https://github.com/VOTRE-USERNAME/oncoinfo.git

# 3. Publiez
git branch -M main
git push -u origin main
```

Puis activez GitHub Pages comme décrit à l'Étape 3 ci-dessus.

---

### Méthode 3 — Via GitHub Desktop (interface graphique)

1. Téléchargez et installez [GitHub Desktop](https://desktop.github.com)
2. Connectez-vous avec votre compte GitHub
3. **File → Add Local Repository** → sélectionnez le dossier `oncologie-site`
4. Si demandé, cliquez **create a repository here**
5. Cliquez **Publish repository** (décochez *Keep this code private*)
6. Activez GitHub Pages dans les Settings comme décrit ci-dessus

---

## 🛠 Personnalisation

### Modifier le contenu
Les fichiers HTML sont commentés. Recherchez les balises `<!-- MODIFIER ICI -->` pour repérer les zones à personnaliser.

### Changer les couleurs
Éditez les variables CSS dans `css/style.css`, section `:root` :
```css
:root {
  --accent-navy: #0B1F3A;    /* Bleu profond */
  --accent-blue: #1A4A7A;    /* Bleu médical */
  --accent-sky:  #2D7DD2;    /* Bleu ciel */
  --accent-teal: #0E9E8B;    /* Turquoise */
}
```

### Ajouter votre photo (page À propos)
Remplacez le placeholder SVG dans `pages/a-propos.html` par une balise `<img>` :
```html
<img src="../images/photo-medecin.jpg" alt="Dr Nom" class="doctor-photo">
```

Placez votre photo dans un dossier `images/` à la racine.

### Ajouter de nouvelles pages cancer
Copiez l'un des fichiers `pages/cancer-*.html` comme template. Les styles sont réutilisables.

---

## 📱 Compatibilité

| Navigateur | Support |
|------------|---------|
| Chrome 90+ | ✅ Complet |
| Firefox 88+ | ✅ Complet |
| Safari 14+ | ✅ Complet |
| Edge 90+ | ✅ Complet |
| Mobile (iOS/Android) | ✅ Responsive |

---

## ⚖️ Disclaimer légal

Ce site est **purement informatif**. Il ne constitue pas un avis médical et ne remplace en aucun cas une consultation avec un professionnel de santé. Pour tout problème de santé, consultez votre médecin.

---

## 📋 Structure des fichiers

```
oncologie-site/
├── index.html                       # Page d'accueil
├── README.md                        # Ce fichier
├── css/
│   └── style.css                    # Design system complet
├── js/
│   └── main.js                      # Interactions, animations, dark mode
└── pages/
    ├── comprendre-cancer.html
    ├── traitements.html
    ├── radiotherapie.html
    ├── effets-secondaires.html
    ├── faq.html
    ├── a-propos.html
    ├── cancer-sein.html
    ├── cancer-poumon.html
    ├── cancer-colorectal.html
    └── cancer-prostate.html
```

---

## 🔄 Mettre à jour le site après publication

```bash
# Modifiez vos fichiers, puis :
git add .
git commit -m "Mise à jour contenu — [description]"
git push
```

GitHub Pages redéploie automatiquement en 1–3 minutes.

---

## 📬 Contact

Pour toute question sur le contenu médical, utilisez le formulaire de la page *À propos*.

---

*OncoInfo — © 2025 — Tous droits réservés*
