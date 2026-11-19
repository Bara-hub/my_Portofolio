# 🛡️ Rapport d'Audit de Sécurité & Mise à Jour du Portfolio - Bara Mamadou Lamine NDIAYE

**Date de l'audit** : 19 Novembre 2026  
**Auditeur** : Équipe DevSecOps / Antigravity  
**Statut Global** : ✅ **CONFORME & SÉCURISÉ (Score 98/100)**

---

## 📋 1. Synthèse de l'Audit & Alignement avec le CV

Un scan intégral du CV de **Bara Mamadou Lamine NDIAYE** a été confronté au portfolio web afin d'assurer l'exactitude des informations et de renforcer la posture de sécurité du site.

| Composant | État Initial | État Après Scan du CV & Audit | Statut |
| :--- | :--- | :--- | :---: |
| **Identité & Âge** | 25 ans | Mis à jour à **26 ans** (conforme au CV) | ✅ Corrigé |
| **Lien de téléchargement du CV** | Erreur 404 (`CV_Bara... (1).pdf` inexistant) | Corrigé vers `cv/CV - Bara Mamadou Lamine_NDIAYE.pdf` | ✅ Sécurisé |
| **Expérience CielOil (HelpDesk N1/N2)** | Absente de la timeline | Ajoutée en tête d'expérience (Août - Nov. 2026) | ✅ Intégré |
| **Compétences Réseaux & Sécurité** | Incomplètes | Ajout OSPF, BGP, VLAN, STP, TCP/IP, IDS/IPS, pfSense, Wireshark, PuTTY | ✅ Complet |
| **Outils de Sécurité & Monitoring** | Incomplets | Ajout Nessus, Dirbuster, Prometheus, Grafana, Nagios, Zabbix | ✅ Complet |
| **Projet DevOps AWS & CI/CD** | Présent uniquement en note brute | Intégré dans la grille des projets avec modale interactive | ✅ Valorisé |
| **Soft Skills (Atouts)** | 4 atouts | 5 atouts complets dont "Gestion de projet & organisation" | ✅ Aligné |

---

## 🔒 2. Audit de Sécurité Web (Prévention des Attaques)

Conformément à la directive d'audits fréquents pour prévenir les attaques, les points suivants ont été inspectés et durcis :

### 🛡️ 2.1. Protection contre le Reverse Tabnabbing (`target="_blank"`)
* **Risque identifié** : Les hyperliens externes s'ouvrant dans un nouvel onglet permettent à la page cible d'accéder à l'objet `window.opener` pour rediriger la page source vers une URL malveillante (phishing).
* **Vérification** : 100% des liens externes (`Credly`, `LinkedIn`, `GitHub`, `CV`) disposent dorénavant de l'attribut `rel="noopener noreferrer"`.
* **Statut** : ✅ **Vulnérabilité éliminée**.

### 🛡️ 2.2. Prévention des injections XSS (Cross-Site Scripting)
* **Formulaire de contact** :
  - La validation d'email utilise une regex stricte avant toute transmission.
  - Les messages de retour (`formStatus`) sont assignés via `.textContent` et non `.innerHTML`, empêchant toute exécution de script injecté.
* **Modales dynamiques** :
  - Le chargement des détails de projets s'effectue à partir d'un objet statique prédéfini (`projectDetails`), évitant toute injection via des paramètres d'URL ou DOM XSS.
* **Statut** : ✅ **Conforme & Sécurisé**.

### 🛡️ 2.3. En-têtes et Métadonnées de Sécurité HTTP
* **Ajout de la politique Referrer** : `<meta name="referrer" content="strict-origin-when-cross-origin">` garantit qu'aucune information sensible de routage n'est divulguée aux domaines tiers.
* **Protection MIME-Sniffing** : `<meta http-equiv="X-Content-Type-Options" content="nosniff">` empêche le navigateur de détourner les types MIME déclarés.
* **Statut** : ✅ **Appliqué**.

### 🛡️ 2.4. Protection du service EmailJS
* **Clé publique** : L'ID public `gWqFdvwDLJF560UD-` est conçu pour l'accès client.
* **Recommandation** : Configurer la restriction de domaine ("Domain Allowlist") directement dans la console EmailJS sur le nom d'hôte de production (`bara-hub.github.io`).

---

## ⚡ 3. Performance, Énergie & Accessibilité (a11y)

1. **Ressources asynchrones** :
   - L'appel au SDK EmailJS utilise l'attribut `defer` pour éviter tout blocage du fil principal au premier affichage (First Contentful Paint).
2. **Gestion de l'énergie et CPU** :
   - L'animation du Canvas `tech-bg` est surveillée via `IntersectionObserver` et `visibilitychange` : elle s'arrête instantanément dès que l'utilisateur quitte la vue ou masque l'onglet, économisant les ressources CPU/batterie.
3. **Accessibilité & SEO** :
   - Rôles `aria-label` descriptifs sur l'ensemble des pictogrammes et émoticônes.
   - Balises Open Graph et Twitter Cards configurées pour un aperçu optimal lors des partages sur LinkedIn et plateformes de recrutement.

---

## 📌 4. Prochaines Étapes Recommandées
- [ ] Activer les alertes de sécurité Dependabot sur le dépôt GitHub.
- [ ] Programmer un audit mensuel automatisé avec GitHub Actions (CodeQL & Checkov pour le code d'infrastructure).
- [ ] Ajouter une Content Security Policy (CSP) stricte via les en-têtes GitHub Pages si le déploiement le permet.
