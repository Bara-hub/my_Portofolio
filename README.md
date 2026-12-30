# Portfolio IT — Bara Mamadou Lamine NDIAYE

Site portfolio professionnel de **Bara Mamadou Lamine NDIAYE**, **Administrateur Réseaux et Systèmes Informatiques Junior** (jeune diplômé Master RESI — NetDevOps, certifié CCNA).

🌐 **Site en ligne** : [https://bara-hub.github.io/my_Portofolio/](https://bara-hub.github.io/my_Portofolio/)  
📄 **CV intégré** : [`cv/CV DE BML - FR.pdf`](./cv/CV%20DE%20BML%20-%20FR.pdf)

---

## 📋 Sommaire

- [Aperçu](#aperçu)
- [Fonctionnalités](#fonctionnalités)
- [Sections du site](#sections-du-site)
- [Technologies utilisées](#technologies-utilisées)
- [Architecture du projet](#architecture-du-projet)
- [Lancer le projet en local](#lancer-le-projet-en-local)
- [Configuration du formulaire de contact (EmailJS)](#configuration-du-formulaire-de-contact-emailjs)
- [Déploiement (GitHub Pages)](#déploiement-github-pages)
- [Sécurité, Performance & Bonnes pratiques](#sécurité-performance--bonnes-pratiques)
- [Personnalisation rapide](#personnalisation-rapide)
- [Contact](#contact)

---

## Aperçu

Ce portfolio est un site statique moderne (sans framework lourd), conçu avec un thème **Glassmorphism / Terminal IT** sombre (palette ardoise, cyan `#00d2ff`, violet `#a855f7` et vert émeraude `#10b981`). Il met en valeur les compétences techniques, les certifications Cisco, le parcours académique et professionnel ainsi que les réalisations concrètes en infrastructure, virtualisation, Cloud et DevOps.

**Points forts techniques :**
- Ultra-léger : **~90 Ko** pour l'ensemble du code exécutable (`HTML + CSS + JS`).
- Responsive (ordinateur, tablette et mobile avec menu burger animé).
- Zéro image lourde (`18` icônes SVG inline).
- Arrière-plan réseau animé sur `<canvas>` mis en pause automatiquement pour préserver CPU et batterie.

---

## Fonctionnalités

- **Navigation sticky intelligente** : mise en surbrillance automatique de la section active via `IntersectionObserver`, défilement fluide et **barre de progression de lecture** en haut de page.
- **Mode Sombre / Clair** : bascule de thème avec mémorisation `localStorage` et adaptation dynamique des couleurs du fond `<canvas>`.
- **Bilingue FR / EN dynamique** : traduction complète à la volée (navigation, textes, projets, modales, terminal interactif, messages de formulaire et `<title>`) avec mémorisation `localStorage`.
- **Terminal interactif intégré (`bara-shell`)** : commandes `help`, `whoami`, `skills`, `projects`, `open <projet>`, `certs`, `education`, `cv`, `contact`, `theme`, `lang`, `ls`, `pwd`, `date`, `uname`, `clear`, avec historique (`↑`/`↓`), autocomplétion (`Tab`) et raccourcis cliquables.
- **Filtres interactifs de projets** : filtrage dynamique par domaine (*Tous*, *Virtualisation*, *Cloud & DevOps*, *Stockage*, *Développement*) avec compteurs et annonces `aria-live`.
- **Menu mobile animé** : tiroir latéral responsive avec fermeture au clic ou à la touche `Échap` (`aria-expanded`).
- **Effet machine à écrire (*typing effect*)** multilingue dans la section d'accueil.
- **Arrière-plan interactif (`TechBackground`)** : réseau de nœuds connectés sur `<canvas>` réagissant à la souris, pause automatique hors vue / onglet masqué et respect de `prefers-reduced-motion`.
- **Modale interactive accessible** : focus trap clavier, `role="dialog"`, `aria-modal="true"`, restauration du focus à la fermeture et rendu 100 % DOM API (sans `innerHTML`).
- **Copie rapide & notifications Toast** : boutons de copie en un clic pour l'email et le téléphone avec retour visuel (`role="status"`).
- **Formulaire de contact sécurisé (EmailJS v4)** : champ honeypot anti-spam, `maxlength`, compteur de caractères en temps réel (`0 / 1500`), cooldown anti-rebond (`60 s`), validation stricte et spinner de chargement.
- **Bouton de retour en haut** (`#backToTop`) et lien d'évitement *Aller au contenu principal*.

---

## Sections du site

| Ancre | Section | Contenu principal |
| :--- | :--- | :--- |
| `#accueil` | **Accueil (Hero)** | Fenêtre style terminal (`root@bara-ndiaye:~`), présentation issue du CV, 5 atouts (soft skills), boutons d'action et téléchargement du CV |
| `#competences` | **Compétences IT** | 6 domaines équilibrés : *Réseaux & Sécurité Réseau*, *Linux & Stockage*, *Virtualisation & Conteneurisation*, *Cloud & Multicloud*, *IA, Automatisation & Versionning*, *Cybersécurité & Monitoring* |
| `#certifications` | **Certifications** | 3 badges officiels **Cisco Networking Academy** vérifiables sur Credly (*ITN*, *SRWE*, *ENSA*) |
| `#parcours` | **Parcours** | Frise chronologique inversée depuis 2019 : Stage HelpDesk N1/N2 (*CielOil*), Master RESI (*GROUPE ISI — NetDevOps, Mention Très Bien*), Licence Informatique (*UNCHK — Mention Assez Bien*), Baccalauréat Série L2 (*Lycée El Hadj Malick Sy*) |
| `#projets` | **Projets & Réalisations** | 5 projets avec modale détaillée : *Datacenter Virtuel (VMware ESXi)*, *Datacenter & Backup (Proxmox VE)*, *Dispositif NAS (TrueNAS)*, *Application Mobile (Flutter)*, *Déploiement Cloud Automatisé & CI/CD (AWS, Terraform, Checkov, Ansible, GitHub Actions)* |
| `#contact` | **Contact** | Coordonnées professionnelles (*Thiès, Sénégal*, Email, Téléphone, LinkedIn, GitHub), langues, centres d'intérêt et formulaire EmailJS |

---

## Technologies utilisées

- **Structure** : HTML5 sémantique (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`)
- **Styles** : CSS3 (variables personnalisées `:root`, Flexbox, CSS Grid, Glassmorphism via `backdrop-filter`, `@keyframes`, Media Queries `992px` / `768px`)
- **Logique client** : JavaScript ES6+ natif (`IntersectionObserver`, Page Visibility API, Canvas 2D API, `requestAnimationFrame`)
- **Typographie** : Google Fonts — [Outfit](https://fonts.google.com/specimen/Outfit) (interface) & [Fira Code](https://fonts.google.com/specimen/Fira+Code) (blocs techniques / terminal)
- **Icônes** : SVG inline
- **Envoi d'emails** : [EmailJS Browser SDK v4](https://www.emailjs.com/)
- **Hébergement & CI/CD** : GitHub Pages & GitHub Actions

---

## Architecture du projet

```text
my-portofolio/
├── .github/
│   └── workflows/
│       └── static.yml              # Workflow unique GitHub Pages (actions épinglées SHA, dossier _site isolé)
├── css/
│   └── styles.css                  # Styles globaux, thème, modale et responsive
├── cv/
│   └── CV DE BML - FR.pdf          # CV téléchargeable depuis le portfolio
├── js/
│   └── script.js                   # Menu mobile, Canvas, typing effect, modales, EmailJS
├── index.html                      # Page principale du portfolio
├── portfolio_audit_report.md       # Rapport d'audit sécurité, qualité & statistiques
└── README.md                       # Documentation du projet
```

| Fichier principal | Taille approx. | Rôle |
| :--- | ---: | :--- |
| `index.html` | ~40,5 Ko | Contenu, structure et métadonnées |
| `css/styles.css` | ~30,2 Ko | Design system, animations et responsive |
| `js/script.js` | ~21,5 Ko | Interactivité client et données des modales |
| `cv/CV DE BML - FR.pdf` | ~65,2 Ko | CV officiel au format PDF |

---

## Lancer le projet en local

Aucun outil de build (`npm`, bundler, etc.) n'est requis.

1. **Cloner le dépôt** :
   ```bash
   git clone https://github.com/Bara-hub/my_Portofolio.git
   cd my_Portofolio
   ```

2. **Servir le site localement** (recommandé pour tester les liens relatifs, le CV et les appels EmailJS) :
   - Avec **Python 3** :
     ```bash
     python -m http.server 8000
     ```
     Puis ouvrir `http://localhost:8000` dans un navigateur.
   - Ou avec l'extension **Live Server** de VS Code (`clic droit sur index.html` → *Open with Live Server*).

---

## Configuration du formulaire de contact (EmailJS)

Le formulaire `#contactForm` utilise le SDK navigateur **EmailJS v4** chargé en `defer`.

Pour l'adapter à votre propre compte EmailJS :
1. Créez un service et un template d'email sur [EmailJS](https://www.emailjs.com/) avec les variables :
   - `firstname`
   - `lastname`
   - `email`
   - `message`
2. Renseignez vos identifiants dans [`js/script.js`](./js/script.js) :
   ```js
   const EMAILJS_SERVICE_ID = "votre_service_id";
   const EMAILJS_TEMPLATE_ID = "votre_template_id";
   const EMAILJS_PUBLIC_KEY = "votre_public_key";
   ```
3. **Sécurité importante** : dans le tableau de bord EmailJS, activez la restriction de domaine (*Allowed Domains*) afin d'autoriser uniquement votre domaine de production (ex. `bara-hub.github.io`), et activez si possible un CAPTCHA pour protéger votre quota.

---

## Déploiement (GitHub Pages)

Le dépôt utilise un **workflow unique** ([`.github/workflows/static.yml`](./.github/workflows/static.yml)) déclenché à chaque `push` sur `main` :
- Actions officielles **épinglées par SHA complet** (prévention des risques *supply chain*).
- Permissions minimales (`contents: read`, `pages: write`, `id-token: write`).
- Publication isolée via `_site/` contenant **uniquement** les fichiers publics (`index.html`, `css/`, `js/`, `cv/`) afin de ne jamais exposer la documentation interne (`README.md`, `portfolio_audit_report.md`).

---

## Sécurité, Performance & Bonnes pratiques

### Mesures en place
- **Content Security Policy (CSP)** stricte (`default-src 'self'`, `script-src 'self' https://cdn.jsdelivr.net`, `object-src 'none'`, `base-uri 'self'`, `form-action 'self'`).
- **Subresource Integrity (SRI)** : hash SHA-384 (`integrity` + `crossorigin="anonymous"`) sur le SDK CDN EmailJS.
- **Prévention XSS structurelle** : zéro `innerHTML` sur les modales et le terminal interactif (rendu exclusif via `document.createElement` / `textContent`), zéro `eval`/`document.write`.
- **Anti-spam formulaire** : honeypot invisible, `maxlength`, cooldown `60 s` et validation d'email stricte.
- **Reverse Tabnabbing & en-têtes** : `rel="noopener noreferrer"` sur tous les liens `target="_blank"`, `X-Content-Type-Options: nosniff` et `referrer: strict-origin-when-cross-origin`.
- **Confidentialité (OPSEC)** : seule la ville (`Thiès, Sénégal`) est affichée publiquement.
- **Accessibilité (a11y)** : skip link, `:focus-visible`, `prefers-reduced-motion`, modale avec focus trap & `aria-modal`, `aria-expanded` sur le menu mobile, `aria-live="polite"` et balise `<noscript>`.
- **SEO** : favicon SVG inline, `<link rel="canonical">`, données structurées JSON-LD `Person`, Open Graph et Twitter Cards.
- **CI/CD sécurisé** : workflow unique, actions épinglées par SHA, déploiement isolé (`_site/`).

### Action manuelle recommandée
- Activer la **Domain Allowlist** (`bara-hub.github.io`) et un CAPTCHA dans le tableau de bord EmailJS, ainsi que Dependabot sur GitHub.

---

## Personnalisation rapide

- **Textes, compétences, certifications, parcours et coordonnées** : modifier [`index.html`](./index.html).
- **Détails des modales projets et textes de l'effet machine à écrire** : modifier `projectDetails` et `words` dans [`js/script.js`](./js/script.js).
- **Couleurs, polices et styles** : ajuster les variables `:root` en haut de [`css/styles.css`](./css/styles.css).
- **Mise à jour du CV** : remplacer `cv/CV DE BML - FR.pdf` (en conservant le nom de fichier ou en mettant à jour le `href` dans [`index.html`](./index.html)).

---

## Contact

- **Email** : [bara.ndiaye0124@gmail.com](mailto:bara.ndiaye0124@gmail.com)
- **Téléphone** : +221 78 524 11 20
- **LinkedIn** : [bara-mamadou-lamine-ndiaye-507133457](https://www.linkedin.com/in/bara-mamadou-lamine-ndiaye-507133457)
- **GitHub** : [Bara-hub](https://github.com/Bara-hub)
- **Localisation** : Thiès, Sénégal

---

© Bara Mamadou Lamine NDIAYE — Portfolio professionnel. Tous droits réservés.
