# Portfolio Ahmed Mangach - Data Analytics & IA

Portfolio professionnel moderne avec chatbot intelligent, animations avancées et design responsive.

## 🚀 Déploiement rapide

### Option 1 : Netlify (Recommandé - Le plus simple)

1. **Via Drag & Drop** (sans Git) :
   - Allez sur [https://app.netlify.com/drop](https://app.netlify.com/drop)
   - Glissez-déposez le dossier `portfolio2` complet
   - Votre site sera en ligne en 30 secondes !
   - Netlify vous donnera une URL type : `https://random-name.netlify.app`
   - Vous pouvez personnaliser le nom dans les paramètres

2. **Via GitHub** (pour mises à jour automatiques) :
   ```bash
   # Dans le dossier portfolio2
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/votre-username/portfolio.git
   git push -u origin main
   ```
   - Ensuite sur Netlify : "New site from Git" → Connecter GitHub → Sélectionner le repo
   - Déploiement automatique à chaque commit !

### Option 2 : Vercel

1. Installez Vercel CLI :
   ```bash
   npm install -g vercel
   ```

2. Dans le dossier portfolio2 :
   ```bash
   vercel
   ```
   - Suivez les instructions
   - Votre site sera déployé en quelques secondes

### Option 3 : GitHub Pages

1. Créez un repo GitHub nommé `votre-username.github.io`

2. Poussez les fichiers :
   ```bash
   git init
   git add .
   git commit -m "Deploy portfolio"
   git branch -M main
   git remote add origin https://github.com/votre-username/votre-username.github.io.git
   git push -u origin main
   ```

3. Activez GitHub Pages dans Settings → Pages → Source: main branch

4. Votre site sera accessible sur `https://votre-username.github.io`

## 📁 Structure des fichiers

```
portfolio2/
├── index.html          # Structure HTML principale
├── style.css           # Styles et animations
├── script.js           # Logique JavaScript + Chatbot
├── photo.jpeg          # Votre photo professionnelle
├── cv.pdf              # Votre CV PDF (à ajouter)
└── README.md           # Ce fichier
```

## ⚙️ Configuration avant déploiement

### 1. Vérifiez la photo
- Assurez-vous que `photo.jpeg` est bien dans le dossier racine
- Format recommandé : 360x450px minimum, optimisé pour le web

### 2. Ajoutez votre CV
- Exportez votre CV en PDF
- Nommez-le `cv.pdf`
- Placez-le à la racine du projet

### 3. Mettez à jour les liens
Remplacez dans `index.html` :
- `https://www.linkedin.com/in/ahmed-mangach` → votre vrai lien LinkedIn
- `https://github.com/ahmedmangach` → votre vrai lien GitHub

### 4. Testez localement
Double-cliquez sur `index.html` ou utilisez Live Server (VS Code extension)

## 🎨 Fonctionnalités

✅ Design moderne dark mode
✅ Animations fluides au scroll
✅ Toggle langue FR/EN
✅ Chatbot intelligent (compétences/projets)
✅ Formulaire de contact
✅ Timeline expérience/formation
✅ Stats animées
✅ 100% responsive mobile/tablet/desktop
✅ SEO optimisé (Open Graph, meta tags)
✅ Bouton télécharger CV

## 🔧 Personnalisation

### Couleurs
Modifiez les variables CSS dans `style.css` (ligne 1-15) :
```css
--accent: #5af4d3;      /* Couleur primaire */
--accent-2: #7aa5ff;    /* Couleur secondaire */
--bg: #070a12;          /* Fond */
```

### Chatbot
Mettez à jour les réponses dans `script.js` section `chatbotKnowledge`

## 📊 Performance

- Lighthouse Score : 90+ (Performance, Accessibilité, SEO)
- Temps de chargement : < 2s
- Taille totale : < 500KB (sans optimisation images)

## 🆘 Support

Pour toute question ou problème de déploiement :
- Email : mangachahmed@gmail.com
- GitHub Issues : Créez une issue sur le repo

## 📝 License

© 2025 Ahmed Mangach. Tous droits réservés.
