# Créer une application avec IA

Une single-page Next.js qui présente un guide complet pour concevoir, prototyper et déployer une application propulsée par l’intelligence artificielle.

## 🧭 Fonctionnalités

- Synthèse des cinq piliers à maîtriser pour réussir un produit IA.
- Configurateur interactif pour générer une feuille de route adaptée (assistant, automatisation ou analytics augmenté).
- Blueprint architectural détaillant les couches essentielles (données, indexation, orchestration, interface, monitoring).
- Sélection d’outils recommandés et ressources externes pour accélérer l’exécution.

## 🚀 Démarrage rapide

```bash
npm install
npm run dev
```

Rendez-vous ensuite sur `http://localhost:3000`.

## 🧪 Vérifier la production

```bash
npm run build
```

La commande génère la version prête pour Vercel dans `.next`.

## 🛠️ Stack technique

- [Next.js 14](https://nextjs.org/) avec le dossier `app/`.
- React 18 + CSS global personnalisé.
- TypeScript strict avec alias `@/`.

## 📂 Structure

```
app/
  layout.tsx       # Layout racine + métadonnées
  page.tsx         # Page principale et sections
  globals.css      # Styles globaux
components/
  PlanConfigurator.tsx  # Configurateur interactif (client component)
```

## 📄 Licence

Projet open source sous licence MIT. Vous pouvez le modifier et le déployer librement.
