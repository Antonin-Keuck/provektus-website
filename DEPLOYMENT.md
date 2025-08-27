# 🚀 Guide de Déploiement - Site Vitrine Provektus

## 📋 **Repository GitHub**

✅ **Repository créé avec succès :**

- **URL** : https://github.com/Antonin-Keuck/provektus-website
- **Status** : Public
- **Branch** : main
- **Protocole** : SSH

## 🎯 **Options de Déploiement**

### 1. **Vercel (Recommandé)**

Le plus simple et optimisé pour Next.js :

1. **Connecter le repository :**
   - Aller sur [vercel.com](https://vercel.com)
   - Se connecter avec GitHub
   - Cliquer "New Project"
   - Sélectionner `provektus-website`

2. **Configuration automatique :**
   - Framework : Next.js (détecté automatiquement)
   - Build Command : `npm run build`
   - Output Directory : `.next`
   - Install Command : `npm install`

3. **Variables d'environnement (optionnel) :**

   ```env
   NODE_ENV=production
   ```

4. **Déployer :**
   - Cliquer "Deploy"
   - Le site sera accessible en quelques minutes

### 2. **Netlify**

Alternative populaire :

1. **Connecter le repository :**
   - Aller sur [netlify.com](https://netlify.com)
   - "New site from Git"
   - Sélectionner GitHub et `provektus-website`

2. **Configuration :**
   - Build command : `npm run build`
   - Publish directory : `.next`
   - Node version : 18 (ou plus récent)

### 3. **Railway**

Pour un déploiement simple :

1. **Connecter le repository :**
   - Aller sur [railway.app](https://railway.app)
   - "New Project" → "Deploy from GitHub repo"
   - Sélectionner `provektus-website`

2. **Configuration automatique :**
   - Railway détecte automatiquement Next.js
   - Déploiement automatique à chaque push

## 🔧 **Configuration Post-Déploiement**

### **Domaine personnalisé (optionnel) :**

1. Acheter un domaine (OVH, Namecheap, etc.)
2. Configurer les DNS vers le provider de déploiement
3. Ajouter le domaine dans les paramètres du projet

### **Analytics (recommandé) :**

1. **Google Analytics 4 :**

   ```env
   NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
   ```

2. **Plausible Analytics :**
   ```env
   NEXT_PUBLIC_PLAUSIBLE_DOMAIN=provektus.fr
   ```

### **Email (pour le formulaire de contact) :**

1. **Resend :**

   ```env
   RESEND_API_KEY=re_xxxxxxxxxx
   ```

2. **SendGrid :**
   ```env
   SENDGRID_API_KEY=SG.xxxxxxxxxx
   ```

## 📊 **Monitoring et Performance**

### **Lighthouse Score :**

- Performance : ≥ 90
- Best Practices : ≥ 90
- SEO : ≥ 90
- Accessibility : ≥ 90

### **Outils de monitoring :**

- **Vercel Analytics** (si déployé sur Vercel)
- **Google PageSpeed Insights**
- **GTmetrix**

## 🔄 **Workflow de Développement**

### **Branches :**

- `main` : Production
- `develop` : Développement (à créer)
- `feature/*` : Nouvelles fonctionnalités

### **Déploiement automatique :**

- Chaque push sur `main` → Déploiement automatique
- Pull Request → Preview automatique

## 🛠️ **Commandes Utiles**

```bash
# Développement local
npm run dev

# Build de production
npm run build

# Test du build
npm run start

# Linting
npm run lint

# Formatage
npm run format

# Vérification du site
./check-site.sh
```

## 📝 **Checklist de Déploiement**

- [ ] Repository GitHub créé ✅
- [ ] Code commité et poussé ✅
- [ ] Provider de déploiement choisi
- [ ] Repository connecté
- [ ] Variables d'environnement configurées
- [ ] Domaine configuré (optionnel)
- [ ] Analytics configuré (optionnel)
- [ ] Email configuré (optionnel)
- [ ] Tests de performance effectués
- [ ] SEO vérifié

## 🎉 **Félicitations !**

Votre site vitrine Provektus est maintenant prêt à être déployé et accessible au monde entier !

**Prochaines étapes :**

1. Choisir un provider de déploiement
2. Configurer le domaine
3. Ajouter les intégrations (analytics, email)
4. Lancer le marketing !

---

**Support :** Pour toute question, consultez la documentation du provider choisi ou ouvrez une issue sur GitHub.
