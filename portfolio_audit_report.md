# 🛡️ Rapport d'Audit Complet & Statistiques du Portfolio — Bara Mamadou Lamine NDIAYE

**Date de l'audit** : 23 décembre 2026  
**Dépôt** : `https://github.com/Bara-hub/my_Portofolio` (branche `main`)  
**CV de référence détecté** : `cv/CV DE BML - FR.pdf` (modifié le 23/12/2026)  
**Note globale pondérée** : **65 / 100** *(révision objective vs l'ancien score de 98/100 qui ignorait plusieurs failles et régressions)*

---

## 🎯 1. Synthèse des Scores par Domaine

| Domaine | Score | État | Priorité |
| :--- | :---: | :---: | :---: |
| **Cohérence & Intégrité (Liens / CV)** | **52 / 100** | 🔴 Critique | Immédiate |
| **CI/CD & Déploiement GitHub Pages** | **55 / 100** | 🔴 Critique | Élevée |
| **Sécurité Web & Confidentialité (OPSEC)** | **58 / 100** | 🟠 À renforcer | Élevée |
| **SEO & Partage Social** | **60 / 100** | 🟠 Moyen | Moyenne |
| **Accessibilité (a11y)** | **68 / 100** | 🟡 Correct | Moyenne |
| **Qualité de Code (HTML / CSS / JS)** | **71 / 100** | 🟡 Correct | Moyenne |
| **Performance & Légèreté** | **88 / 100** | 🟢 Très bon | Faible |
| **Moyenne globale** | **65 / 100** | 🟠 **Action requise** | — |

---

## 📊 2. Statistiques Complètes du Portfolio

### 2.1. Poids et Volume des Fichiers

| Fichier | Poids (octets) | Lignes | Mots | Rôle |
| :--- | ---: | ---: | ---: | :--- |
| `index.html` | 42 899 B (41,9 Ko) | 668 | 2 699 | Structure HTML5 |
| `css/styles.css` | 29 863 B (29,2 Ko) | 1 192 | 2 775 | Feuille de styles |
| `js/script.js` | 21 190 B (20,7 Ko) | 573 | 1 987 | Interactions & Canvas |
| `cv/CV DE BML - FR.pdf` | 65 220 B (63,7 Ko) | — | — | CV (binaire PDF, 1 page) |
| `portfolio_audit_report.md` | 4 702 B *(avant MAJ)* | 68 | 691 | Rapport d'audit |
| `.github/workflows/jekyll-gh-pages.yml` | 1 460 B | 51 | 166 | Workflow CI/CD (doublon) |
| `note.txt` | 1 347 B | 23 | 178 | Note interne non suivie |
| `.github/workflows/static.yml` | 1 293 B | 43 | 152 | Workflow CI/CD |
| **Total Runtime Web (HTML+CSS+JS)** | **93 952 B (91,75 Ko)** | **2 433** | **7 461** | Ultra-léger |
| **Total avec CV PDF** | **159 172 B (155,44 Ko)** | — | — | — |
| **Total Dépôt (hors `.git`)** | **167 974 B (164,04 Ko)** | **2 618** | **8 648** | — |

### 2.2. Métriques de Contenu & Structure HTML

* **Hiérarchie** : `1` `<header>`, `1` `<main>`, `5` `<section>` (équilibrées 5/5), `1` `<footer>`, `94` `<div>` (équilibrées 94/94).
* **Titres** : `1` `<h1>`, `5` `<h2>`, `19` `<h3>`, `0` `<h4>`.
* **Éléments de portfolio** :
  * `6` cartes de compétences (`29` tags techniques dans `#competences`, `47` `tech-tags` au total avec `#contact`).
  * `5` soft skills (atouts) dans le Hero.
  * `3` certifications officielles Cisco / Credly.
  * `5` entrées de parcours (2 expériences + 3 diplômes).
  * `5` cartes de projets avec modale détaillée interactive.
* **Médias & UI** : `18` SVG inline, `0` `<img>` (zéro surcharge image), `18` liens `<a>` (dont `6` `target="_blank"` tous protégés par `rel="noopener noreferrer"`), `8` `<button>`, `4` champs de formulaire (`4` `<label>` associés).
* **Accessibilité & Attributs** : `lang="fr"`, `17` `aria-label`, `14` `role="img"`, `0` `aria-hidden`, `0` `aria-live`, `0` `aria-modal`/`role="dialog"`, `0` lien *skip-to-content*, `0` `<noscript>`, `11` attributs `style="..."` inline.
* **Sécurité HTML** : `0` `Content-Security-Policy`, `0` `integrity` (SRI), `1` `crossorigin`, `0` `autocomplete`, `0` `maxlength`, `0` honeypot/CAPTCHA.
* **SEO** : `0` `rel="canonical"`, `0` favicon, `0` données structurées JSON-LD.

### 2.3. Métriques CSS (`css/styles.css`)

* `1 192` lignes, `21` variables CSS (`--*`) dont `2` inutilisées (`--bg-light`, `--text-dark`).
* `2` media queries (`992px`, `768px`), `0` `@media print`, `0` `prefers-reduced-motion`, `0` `:focus-visible`.
* `3` `@keyframes`, `8` `backdrop-filter`, `9` `transition: all`, `10` `!important`.
* `11` classes utilisées dans `index.html` absentes du CSS : `.contact-details`, `.contact-form`, `.hero-content`, `.hidden`, `.loader`, `.open-project-modal`, `.project-border-blue`, `.project-border-green`, `.project-border-pink`, `.project-border-purple`, `.text`.
* `3` classes utilitaires définies mais inutilisées : `.mt-xl`, `.justify-center`, `.mb-sm`.
* Couleurs résiduelles de l'ancien thème néon : `23` occurrences dans `css/styles.css` (`rgba(0,243,255)` ×9, `rgba(0,255,136)` ×8, `rgba(255,0,234)` ×3, `rgba(157,0,255)` ×3) et `7` dans `js/script.js` (`#ff00ea`, `#00ff88`).

### 2.4. Métriques JavaScript (`js/script.js`)

* `573` lignes, syntaxe valide (`node -c` : OK).
* `1` classe ES6 (`TechBackground`), `4` fonctions nommées/IIFE, `29` fonctions fléchées.
* `12` `addEventListener`, `3` `IntersectionObserver` actifs, `0` `TODO`/`FIXME`, `0` `eval`/`new Function`/`document.write`.
* `7` accès `.innerHTML` (`6` sur `btn.innerHTML`, `1` sur `modalBody.innerHTML`), `9` `.textContent`, `1` `console.error`.
* `3` constantes EmailJS codées en dur (`EMAILJS_SERVICE_ID`, `EMAILJS_TEMPLATE_ID`, `EMAILJS_PUBLIC_KEY`).
* `0` appel à `emailjs.init()`, `0` vérification `typeof emailjs !== "undefined"`.

### 2.5. Statistiques Git & Dépôt

* **Branche** : `main` (`origin` : `https://github.com/Bara-hub/my_Portofolio.git`).
* **Historique** : `12` commits du `19/07/2026` au `19/11/2026`.
* **Contributeurs** : `Bara-hub` (`8` commits), `shiikamaru_` (`4` commits).
* **Fichiers suivis** : `7` fichiers.
* **Modifications locales non commitées** :
  * Supprimé (`D`) : `cv/CV - Bara Mamadou Lamine_NDIAYE.pdf`
  * Non suivi (`??`) : `cv/CV DE BML - FR.pdf`
  * Non suivi (`??`) : `note.txt`

---

## 🔴 3. Constats Critiques (À corriger en priorité)

### 3.1. Lien de téléchargement du CV cassé (Erreur 404)
* `index.html` ligne 133 pointe vers `cv/CV%20-%20Bara%20Mamadou%20Lamine_NDIAYE.pdf`, alors que ce fichier a été supprimé et remplacé par **`cv/CV DE BML - FR.pdf`**.

### 3.2. Image d'aperçu social cassée (`og:image` & `twitter:image`)
* `index.html` lignes 20 et 27 pointent vers `https://raw.githubusercontent.com/Bara-hub/my-portofolio/main/preview.png`.
* **Double erreur** : le nom du dépôt est `my_Portofolio` (avec `_` et `P` majuscule) et aucun fichier `preview.png` n'existe dans le dépôt.

### 3.3. Conflit de déploiement CI/CD (2 workflows concurrents)
* `.github/workflows/static.yml` et `.github/workflows/jekyll-gh-pages.yml` se déclenchent tous les deux à chaque `push` sur `main` avec le même `concurrency.group: "pages"`.
* **Risque** : course critique / déploiement imprévisible, temps de build gaspillé, et `static.yml` déploie `path: '.'` (ce qui **expose publiquement** `portfolio_audit_report.md` et `note.txt` sur le site en ligne si commités).

---

## 🟠 4. Audit de Sécurité & Prévention des Attaques

| Risque | Sévérité | Détail | Remédiation |
| :--- | :---: | :--- | :--- |
| **Absence de CSP** | 🟠 Moyen | Aucune balise `<meta http-equiv="Content-Security-Policy">` pour restreindre les scripts/fonts/connexions autorisés. | Ajouter une CSP stricte (self, jsdelivr, fonts.googleapis, fonts.gstatic, api.emailjs.com). |
| **Absence de SRI sur le CDN EmailJS** | 🟠 Moyen | `<script defer src="https://cdn.jsdelivr.net/npm/@emailjs/browser@4/dist/email.min.js">` n'a pas d'attribut `integrity` ni `crossorigin="anonymous"`. | Générer et ajouter le hash SHA-384 `integrity`. |
| **Abus / Spam du quota EmailJS** | 🟠 Moyen | Aucun champ honeypot, aucun délai anti-rebond (cooldown), aucun `maxlength` sur les champs. | Ajouter un honeypot invisible, `maxlength`, cooldown `localStorage` et activer la *Domain Allowlist* (`bara-hub.github.io`) + reCAPTCHA/Turnstile côté dashboard EmailJS. |
| **Exposition de données personnelles (OPSEC/RGPD)** | 🟠 Moyen | L'adresse physique exacte (`Derklé, Cité Marguerite villa N°54, Dakar`) est exposée publiquement. | Remplacer par la ville uniquement (`Dakar / Thiès, Sénégal`) pour limiter les risques d'ingénierie sociale/doxing. |
| **Exposition de fichiers internes en production** | 🟡 Faible/Moyen | `static.yml` publie l'intégralité du dépôt (`path: '.'`), incluant `portfolio_audit_report.md` et potentiellement `note.txt`. | Ne déployer que les assets web (`index.html`, `css/`, `js/`, `cv/`, `preview.png`). |
| **Actions GitHub non épinglées par SHA** | 🟡 Faible | Les workflows utilisent des tags mutables (`@v4`, `@v5`, `@v3`, `@v1`) exposant à un risque *supply chain*. | Épingler les actions sur leur SHA complet de commit et activer Dependabot. |
| **Absence de garde `emailjs` chargé** | 🟡 Faible | Si jsdelivr est bloqué (ad-blocker/hors-ligne), la soumission déclenche une `ReferenceError`. | Vérifier `typeof emailjs === "undefined"` et afficher un message d'erreur gracieux. |
| **Points positifs vérifiés** | 🟢 OK | `6/6` liens `target="_blank"` avec `rel="noopener noreferrer"`, `nosniff`, `strict-origin-when-cross-origin`, `0` `eval`/`document.write`, `.textContent` pour `#formStatus`, validation regex email. | Maintenir lors des prochaines évolutions. |

---

## 📋 5. Écarts détectés entre `index.html` et le nouveau CV (`cv/CV DE BML - FR.pdf`)

| Élément | Portfolio actuel (`index.html`) | Nouveau CV (`CV DE BML - FR.pdf`) |
| :--- | :--- | :--- |
| **Lien CV** | `CV - Bara Mamadou Lamine_NDIAYE.pdf` *(404)* | `CV DE BML - FR.pdf` |
| **LinkedIn** | `bara-mamadou-lamine-ndiaye-a34606220` | `bara-mamadou-lamine-ndiaye-507133457` |
| **Localisation** | `Derklé, Cité Marguerite villa N°54, Dakar` | `THIES` |
| **Master 2 RESI** | Sans thème ni mention | Thème : *Conception d’une architecture réseau basée sur l’automatisation et la programmabilité (NetDevOps)* — **Mention : Très Bien** |
| **Licence** | `2019 - 2023`, *Développement d'applications mobile et web* | `De 2020 à 2023`, *Développement d'applications web, mobile et gaming, Spécialité : Web & Mobil* |
| **Baccalauréat** | `Série L` | `Série L2` |
| **Sous-titre Parcours** | `depuis 2018` | Premier diplôme en `2019` |
| **Compétences manquantes** | Absent | `GitLab`, `IaC`, `Machine Learning & Traitement de données`, catégorie dédiée `Cybersécurité & Analyse de vulnérabilités` |
| **Méta description** | Ancienne description générique | Aligner sur le profil NetDevOps / Admin Réseaux & Systèmes / Cloud |

---

## ✅ 6. Plan d'Action Recommandé

1. **Corriger immédiatement (Priorité 1)** :
   * Mettre à jour le lien CV vers `cv/CV%20DE%20BML%20-%20FR.pdf`.
   * Créer `preview.png` et corriger l'URL `og:image`/`twitter:image` (`my_Portofolio`).
   * Supprimer `jekyll-gh-pages.yml` et restreindre `static.yml` aux fichiers publics uniquement (exclure `note.txt` et `portfolio_audit_report.md`).
   * Synchroniser le portfolio avec `cv/CV DE BML - FR.pdf` (LinkedIn, Master 2 NetDevOps Mention Très Bien, Licence 2020–2023, Bac L2, compétences GitLab / ML / Cybersécurité, ville uniquement pour la vie privée).
2. **Durcir la sécurité (Priorité 2)** :
   * Ajouter `Content-Security-Policy` et SRI (`integrity` + `crossorigin="anonymous"`) sur EmailJS.
   * Ajouter honeypot, `maxlength`, cooldown anti-spam et vérification `typeof emailjs`.
   * Épingler les GitHub Actions par SHA et activer Dependabot / CodeQL.
3. **Finaliser Qualité, a11y & SEO (Priorité 3)** :
   * Ajouter les classes CSS manquantes (`.hidden`, `.loader`, `.project-border-*`), nettoyer les couleurs néon obsolètes et les variables inutilisées.
   * Aligner les couleurs de survol des cartes compétences 5 et 6.
   * Ajouter `role="dialog"` / `aria-modal="true"` / focus trap sur la modale, `aria-expanded` sur le menu mobile, `aria-live="polite"` sur `#formStatus`, `:focus-visible`, `prefers-reduced-motion`, et un lien *skip-to-content*.
   * Ajouter favicon, `<link rel="canonical">`, JSON-LD `Person`, `robots.txt` et `sitemap.xml`.
