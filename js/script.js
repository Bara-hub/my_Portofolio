// ==========================================================================
// Helpers sécurisés (stockage, i18n, toast)
// ==========================================================================
const STORAGE_KEYS = {
  theme: "portfolio_theme",
  lang: "portfolio_lang",
  lastSubmit: "portfolio_last_contact_ts",
};

const CONTACT_COOLDOWN_MS = 60 * 1000;
const MESSAGE_MAX_LENGTH = 1500;
const CV_URL = "cv/CV%20DE%20BML%20-%20FR.pdf";

function safeStorageGet(key) {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function safeStorageSet(key, value) {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // Stockage indisponible (mode privé strict)
  }
}

// ==========================================================================
// Dictionnaire i18n (FR / EN)
// ==========================================================================
const I18N = {
  fr: {
    metaTitle: "Bara Mamadou Lamine NDIAYE | Portfolio IT",
    metaDesc:
      "Portfolio de Bara Mamadou Lamine NDIAYE — Administrateur Réseaux et Systèmes Informatiques Junior, jeune diplômé Master RESI (NetDevOps), certifié CCNA.",
    "a11y.skip": "Aller au contenu principal",
    "nav.home": "Accueil",
    "nav.skills": "Compétences",
    "nav.certs": "Certifications",
    "nav.timeline": "Parcours",
    "nav.projects": "Projets",
    "nav.contact": "Contact",
    "hero.desc":
      "Jeune diplômé en Administration des Réseaux et Systèmes Informatiques, avec des connaissances en virtualisation, administration Windows/Linux, Cloud et automatisation (Python, Ansible). Certifié CCNA, je suis motivé à développer mes compétences et à contribuer à la gestion, à la performance et à la sécurité des infrastructures informatiques.",
    "hero.soft1": "Adaptabilité et apprentissage rapide",
    "hero.soft2": "Gestion de projet et organisation",
    "hero.soft3": "Communication technique et pédagogie",
    "hero.soft4": "Travail d'équipe et collaboration",
    "hero.soft5": "Résolution de problèmes complexes",
    "hero.ctaProjects": "Explorer mes projets",
    "hero.ctaContact": "Me contacter",
    "hero.ctaCv": "Télécharger mon CV",
    "hero.ctaCli": "Terminal interactif",
    "cli.hint": "Commandes rapides :",
    "cli.placeholder": "Tapez 'help'...",
    "skills.titlePrefix": "Compétences",
    "skills.subtitle": "Outils, Systèmes & Concepts Maîtrisés",
    "skills.c1Title": "Réseaux & Sécurité Réseau",
    "skills.c1Desc":
      "Routage, commutation, services d'infrastructure Windows et sécurisation des réseaux d'entreprise.",
    "skills.c2Title": "Linux & Stockage",
    "skills.c2Desc":
      "Administration de systèmes Linux multi-distributions et solutions de stockage d'entreprise redondantes.",
    "skills.c3Title": "Virtualisation & Conteneurisation",
    "skills.c3Desc":
      "Déploiement et maintien en conditions opérationnelles de clusters virtualisés et d'architectures conteneurisées.",
    "skills.c4Title": "Cloud & Multicloud",
    "skills.c4Desc":
      "Conception, interconnexion et administration d'infrastructures résilientes sur les principaux clouds publics.",
    "skills.c5Title": "IA, Automatisation & Versionning",
    "skills.c5Desc":
      "Scripting, Infrastructure as Code (IaC), gestion de configurations, CI/CD et bases en Machine Learning.",
    "skills.c6Title": "Cybersécurité & Monitoring",
    "skills.c6Desc":
      "Analyse de vulnérabilités, supervision proactive et visualisation des métriques système et réseau.",
    "certs.titlePrefix": "Certifications",
    "certs.titleHighlight": "Officielles",
    "certs.subtitle": "Titres validés et badges de compétences académiques",
    "certs.c1Desc":
      "Configuration des commutateurs et routeurs, architecture réseau IP, protocoles de communication de base.",
    "certs.c2Desc":
      "Configuration des VLANs, routage inter-VLAN, protocoles DHCP, STP, EtherChannel et réseaux sans fil.",
    "certs.c3Desc":
      "Architecture WAN, protocoles OSPF, concepts de sécurité réseau (ACLs, VPNs), virtualisation et automatisation.",
    "certs.verify": "Vérifier le badge",
    "timeline.titlePrefix": "Parcours",
    "timeline.titleHighlight": "Académique & Professionnel",
    "timeline.subtitle": "Mon évolution académique et professionnelle depuis 2019",
    "timeline.e1Date": "Août 2026 – Nov. 2026",
    "timeline.e1Badge": "💼 Expérience Professionnelle",
    "timeline.e1Title": "Stagiaire Support Informatique – HelpDesk N1 / N2",
    "timeline.e1b1":
      "Prise en charge des demandes utilisateurs et traitement des incidents de niveau 1 et 2.",
    "timeline.e1b2":
      "Diagnostic et résolution des problèmes techniques (postes de travail, logiciels, imprimantes, accès, messagerie, réseau).",
    "timeline.e1b3":
      "Installation, configuration et déploiement de postes de travail Windows.",
    "timeline.e1b4": "Gestion des comptes et droits utilisateurs.",
    "timeline.e1b5":
      "Support de proximité et accompagnement des utilisateurs et des gérants.",
    "timeline.f1Badge": "🎓 Mention Très Bien",
    "timeline.f1Title": "Master en Réseaux des Systèmes Informatiques (RESI)",
    "timeline.f1b1":
      "Thème : Conception d’une architecture réseau basée sur l’automatisation et la programmabilité (NetDevOps).",
    "timeline.f2Badge": "🎓 Mention Assez Bien",
    "timeline.f2Title":
      "Licence en Informatique — Développement d'applications web, mobile et gaming",
    "timeline.f2b1": "Spécialité : Web & Mobile.",
    "timeline.f3Badge": "🎓 Mention Passable",
    "timeline.f3Title": "Baccalauréat Série L2 (Sciences Sociales et Humaines)",
    "projects.titlePrefix": "Projets",
    "projects.titleHighlight": "Scolaires & Réalisations",
    "projects.subtitle":
      "Exemples pratiques d'architectures et d'infrastructures montées.",
    "filter.all": "Tous",
    "filter.virt": "Virtualisation",
    "filter.cloud": "Cloud & DevOps",
    "filter.storage": "Stockage",
    "filter.dev": "Développement",
    "projects.p1Title": "Datacenter Virtuel",
    "projects.p1Desc":
      "Mise en place d'une infrastructure complète sur Dell R610 et switch C2900.",
    "projects.p1b1": "Création RAID-5 avec 6 disques.",
    "projects.p1b2": "Installation hyperviseur ESXi 6.5.",
    "projects.p1b3": "VM Windows Server configurée en ADDS.",
    "projects.p1b4": "Intégration au domaine.",
    "projects.p2Title": "Datacenter & Backup",
    "projects.p2Desc":
      "Solutions de haute disponibilité et plan de sauvegarde avancé.",
    "projects.p2b1": "Cluster haute disponibilité Proxmox VE.",
    "projects.p2b2": "Configuration Proxmox Backup Server (PBS).",
    "projects.p2b3": "Migration de VM depuis VMware ESXi.",
    "projects.p3Title": "Dispositif NAS",
    "projects.p3Desc": "Centralisation sécurisée du stockage d'entreprise.",
    "projects.p3b1": "Installation TrueNAS Core v13.",
    "projects.p3b2": "Dataset, partage et permissions utilisateurs.",
    "projects.p3b3": "Accès distant via OpenVPN.",
    "projects.p3b4": "Snapshots réguliers planifiés.",
    "projects.p4Title": "Application Mobile",
    "projects.p4Desc": "Développement d'une application frontend interactive.",
    "projects.p4b1": "Expérience utilisateur fluide (Onboarding).",
    "projects.p4b2": "Authentification chiffrée.",
    "projects.p4b3": "Navigation et interaction de l'interface.",
    "projects.p5Title": "Déploiement Cloud Automatisé",
    "projects.p5Desc":
      "Pipeline CI/CD complet, IaC sécurisée et déploiement continu sur AWS.",
    "projects.p5b1": "Provisionnement d'infrastructure AWS via Terraform.",
    "projects.p5b2": "Audit de sécurité statique du code IaC avec Checkov.",
    "projects.p5b3": "Configuration automatique de serveurs avec Ansible.",
    "projects.p5b4": "Serveur Apache sur EC2 & rapports GitHub Actions.",
    "projects.details": "Voir les détails",
    "contact.titlePrefix": "Établir un",
    "contact.titleHighlight": "Contact",
    "contact.subtitle":
      "N'hésitez pas à me joindre pour des opportunités, des projets ou collaborer ensemble.",
    "contact.locationLabel": "Localisation",
    "contact.phoneLabel": "Téléphone",
    "contact.githubText": "Mon GitHub",
    "contact.age": "26 ans",
    "contact.langFr": "🇫🇷 Français (Courant)",
    "contact.langEn": "🇬🇧 Anglais (Intermédiaire)",
    "contact.int1": "Entrepreneuriat",
    "contact.int2": "Veille Technologique",
    "contact.int3": "Sport en équipe",
    "contact.int4": "Culture Japonaise",
    "form.firstname": "Prénom",
    "form.firstnamePh": "Votre prénom",
    "form.lastname": "Nom",
    "form.lastnamePh": "Votre nom",
    "form.email": "Votre Email",
    "form.emailPh": "adresse@exemple.com",
    "form.message": "Message",
    "form.messagePh": "Objet de votre message...",
    "form.submit": "Envoyer le message",
    "footer.quote":
      "\"Concevoir des infrastructures fiables, automatiser pour simplifier, sécuriser pour pérenniser.\"",
    "footer.rights": "Portfolio professionnel | Tous droits réservés.",
    "footer.status": "SI Opérationnel",
  },
  en: {
    metaTitle: "Bara Mamadou Lamine NDIAYE | IT Portfolio",
    metaDesc:
      "Portfolio of Bara Mamadou Lamine NDIAYE — Junior Network & Systems Administrator, Master RESI graduate (NetDevOps), CCNA certified.",
    "a11y.skip": "Skip to main content",
    "nav.home": "Home",
    "nav.skills": "Skills",
    "nav.certs": "Certifications",
    "nav.timeline": "Background",
    "nav.projects": "Projects",
    "nav.contact": "Contact",
    "hero.desc":
      "Recent graduate in Network and Systems Administration with hands-on knowledge in virtualization, Windows/Linux administration, Cloud, and automation (Python, Ansible). CCNA certified and motivated to contribute to the management, performance, and security of enterprise IT infrastructures.",
    "hero.soft1": "Adaptability & fast learning",
    "hero.soft2": "Project management & organization",
    "hero.soft3": "Technical communication & mentoring",
    "hero.soft4": "Teamwork & collaboration",
    "hero.soft5": "Complex problem solving",
    "hero.ctaProjects": "Explore projects",
    "hero.ctaContact": "Contact me",
    "hero.ctaCv": "Download CV (FR)",
    "hero.ctaCli": "Interactive terminal",
    "cli.hint": "Quick commands:",
    "cli.placeholder": "Type 'help'...",
    "skills.titlePrefix": "IT",
    "skills.subtitle": "Tools, Systems & Core Concepts",
    "skills.c1Title": "Networking & Network Security",
    "skills.c1Desc":
      "Routing, switching, Windows infrastructure services, and enterprise network security.",
    "skills.c2Title": "Linux & Storage",
    "skills.c2Desc":
      "Multi-distribution Linux administration and redundant enterprise storage solutions.",
    "skills.c3Title": "Virtualization & Containers",
    "skills.c3Desc":
      "Deployment and operation of high-availability virtualized clusters and containerized workloads.",
    "skills.c4Title": "Cloud & Multicloud",
    "skills.c4Desc":
      "Design, networking, and administration of resilient infrastructures on major public clouds.",
    "skills.c5Title": "AI, Automation & Versioning",
    "skills.c5Desc":
      "Scripting, Infrastructure as Code (IaC), configuration management, CI/CD, and Machine Learning fundamentals.",
    "skills.c6Title": "Cybersecurity & Monitoring",
    "skills.c6Desc":
      "Vulnerability scanning, proactive supervision, and system/network observability dashboards.",
    "certs.titlePrefix": "Official",
    "certs.titleHighlight": "Certifications",
    "certs.subtitle": "Validated credentials and academic skill badges",
    "certs.c1Desc":
      "Switch and router configuration, IP network architecture, and core communication protocols.",
    "certs.c2Desc":
      "VLANs, inter-VLAN routing, DHCP, STP, EtherChannel, and wireless network essentials.",
    "certs.c3Desc":
      "WAN architecture, OSPF, network security concepts (ACLs, VPNs), virtualization, and automation.",
    "certs.verify": "Verify badge",
    "timeline.titlePrefix": "Academic &",
    "timeline.titleHighlight": "Professional Background",
    "timeline.subtitle": "My academic and professional journey since 2019",
    "timeline.e1Date": "Aug. 2026 – Nov. 2026",
    "timeline.e1Badge": "💼 Work Experience",
    "timeline.e1Title": "IT Support Intern – HelpDesk L1 / L2",
    "timeline.e1b1":
      "Handled user requests and resolved Level 1 and Level 2 incidents.",
    "timeline.e1b2":
      "Diagnosed and resolved technical issues (workstations, software, printers, access, email, network).",
    "timeline.e1b3": "Installed, configured, and deployed Windows workstations.",
    "timeline.e1b4": "Managed user accounts and permissions.",
    "timeline.e1b5": "Provided on-site support and assistance to users and managers.",
    "timeline.f1Badge": "🎓 Highest Honors (Très Bien)",
    "timeline.f1Title": "Master's Degree in Computer Systems Networking (RESI)",
    "timeline.f1b1":
      "Thesis: Design of a network architecture based on automation and programmability (NetDevOps).",
    "timeline.f2Badge": "🎓 Honors (Assez Bien)",
    "timeline.f2Title":
      "Bachelor's in Computer Science — Web, Mobile & Gaming App Development",
    "timeline.f2b1": "Specialization: Web & Mobile.",
    "timeline.f3Badge": "🎓 Pass (Passable)",
    "timeline.f3Title": "High School Diploma — Series L2 (Social Sciences & Humanities)",
    "projects.titlePrefix": "Academic",
    "projects.titleHighlight": "Projects & Builds",
    "projects.subtitle":
      "Practical examples of deployed infrastructures and architectures.",
    "filter.all": "All",
    "filter.virt": "Virtualization",
    "filter.cloud": "Cloud & DevOps",
    "filter.storage": "Storage",
    "filter.dev": "Development",
    "projects.p1Title": "Virtual Datacenter",
    "projects.p1Desc":
      "Full infrastructure built on a Dell R610 server and Cisco C2900 switch.",
    "projects.p1b1": "6-disk RAID-5 array setup.",
    "projects.p1b2": "ESXi 6.5 hypervisor deployment.",
    "projects.p1b3": "Windows Server VM configured as ADDS.",
    "projects.p1b4": "Client domain join & policies.",
    "projects.p2Title": "Datacenter & Backup",
    "projects.p2Desc":
      "High-availability clustering and advanced backup strategy.",
    "projects.p2b1": "Proxmox VE high-availability cluster.",
    "projects.p2b2": "Proxmox Backup Server (PBS) configuration.",
    "projects.p2b3": "VM migration from VMware ESXi.",
    "projects.p3Title": "NAS Appliance",
    "projects.p3Desc": "Centralized and secure enterprise storage.",
    "projects.p3b1": "TrueNAS Core v13 deployment.",
    "projects.p3b2": "Datasets, shares, and user permissions.",
    "projects.p3b3": "Remote access over OpenVPN.",
    "projects.p3b4": "Scheduled ZFS snapshots.",
    "projects.p4Title": "Mobile Application",
    "projects.p4Desc": "Cross-platform interactive frontend mobile app.",
    "projects.p4b1": "Smooth onboarding UX.",
    "projects.p4b2": "Encrypted authentication flow.",
    "projects.p4b3": "Intuitive navigation and UI interactions.",
    "projects.p5Title": "Automated Cloud Deployment",
    "projects.p5Desc":
      "End-to-end CI/CD pipeline, secure IaC, and continuous deployment on AWS.",
    "projects.p5b1": "AWS infrastructure provisioning with Terraform.",
    "projects.p5b2": "Static IaC security auditing with Checkov.",
    "projects.p5b3": "Automated server configuration with Ansible.",
    "projects.p5b4": "Apache server on EC2 & GitHub Actions reports.",
    "projects.details": "View details",
    "contact.titlePrefix": "Get in",
    "contact.titleHighlight": "Touch",
    "contact.subtitle":
      "Feel free to reach out for job opportunities, projects, or collaborations.",
    "contact.locationLabel": "Location",
    "contact.phoneLabel": "Phone",
    "contact.githubText": "My GitHub",
    "contact.age": "26 years old",
    "contact.langFr": "🇫🇷 French (Fluent)",
    "contact.langEn": "🇬🇧 English (Intermediate)",
    "contact.int1": "Entrepreneurship",
    "contact.int2": "Tech Watch",
    "contact.int3": "Team Sports",
    "contact.int4": "Japanese Culture",
    "form.firstname": "First Name",
    "form.firstnamePh": "Your first name",
    "form.lastname": "Last Name",
    "form.lastnamePh": "Your last name",
    "form.email": "Your Email",
    "form.emailPh": "address@example.com",
    "form.message": "Message",
    "form.messagePh": "What would you like to discuss...",
    "form.submit": "Send message",
    "footer.quote":
      "\"Design reliable infrastructures, automate to simplify, secure to sustain.\"",
    "footer.rights": "Professional portfolio | All rights reserved.",
    "footer.status": "Systems Operational",
  },
};

const TYPING_WORDS = {
  fr: [
    "Administrateur Réseaux et Systèmes Informatiques Junior",
    "Jeune Diplômé — Master RESI (NetDevOps)",
    "Certifié CCNA | Virtualisation & Cloud",
    "Support IT & HelpDesk N1 / N2",
  ],
  en: [
    "Junior Network & Systems Administrator",
    "Recent Graduate — Master RESI (NetDevOps)",
    "CCNA Certified | Virtualization & Cloud",
    "IT Support & HelpDesk L1 / L2",
  ],
};

// Données des modales de projets (FR / EN) — rendues via DOM API sans innerHTML
const PROJECT_DETAILS = {
  vmware: {
    tech: "VMware ESXi",
    techClass: "project-border-blue project-bg-blue",
    titleClass: "blue",
    fr: {
      title: "Datacenter Virtuel",
      desc: "Mise en place d'une infrastructure complète sur un serveur Dell R610 couplé à un switch Cisco C2900.",
      intro:
        "Ce projet s'inscrit dans la virtualisation d'infrastructures informatiques d'entreprise. L'objectif était de déployer un Datacenter virtuel robuste et performant.",
      bullets: [
        ["Matériel", "Serveur Dell R610, Switch Cisco C2900."],
        [
          "Stockage",
          "Configuration d'un RAID-5 avec 6 disques pour allier performance et tolérance de panne.",
        ],
        [
          "Hyperviseur",
          "Installation et configuration de VMware ESXi 6.5.",
        ],
        [
          "Services",
          "Déploiement d'une VM Windows Server avec le rôle ADDS (Active Directory Domain Services) et intégration des postes clients au domaine.",
        ],
      ],
    },
    en: {
      title: "Virtual Datacenter",
      desc: "Full infrastructure deployed on a Dell R610 server paired with a Cisco C2900 switch.",
      intro:
        "Focused on enterprise infrastructure virtualization, the goal was to build a reliable and high-performing virtual datacenter.",
      bullets: [
        ["Hardware", "Dell R610 server, Cisco C2900 switch."],
        [
          "Storage",
          "6-disk RAID-5 array balancing performance and fault tolerance.",
        ],
        ["Hypervisor", "VMware ESXi 6.5 installation and configuration."],
        [
          "Services",
          "Windows Server VM running ADDS (Active Directory Domain Services) with client domain join.",
        ],
      ],
    },
  },
  proxmox: {
    tech: "Proxmox VE",
    techClass: "project-border-pink project-bg-pink",
    titleClass: "pink",
    fr: {
      title: "Datacenter & Backup",
      desc: "Solutions de haute disponibilité et mise en place d'un plan de sauvegarde avancé.",
      intro:
        "L'utilisation de Proxmox offre une grande flexibilité avec des conteneurs LXC et des machines virtuelles KVM. L'objectif était la redondance et la reprise d'activité.",
      bullets: [
        [
          "Haute Disponibilité (HA)",
          "Mise en place d'un cluster Proxmox VE.",
        ],
        [
          "Sauvegarde",
          "Déploiement de Proxmox Backup Server (PBS) pour des sauvegardes incrémentales, chiffrées et dédupliquées.",
        ],
        [
          "Migration",
          "Transfert de machines virtuelles depuis VMware ESXi vers Proxmox sans perte de données.",
        ],
      ],
    },
    en: {
      title: "Datacenter & Backup",
      desc: "High-availability clustering and advanced backup architecture.",
      intro:
        "Proxmox delivers flexibility across LXC containers and KVM virtual machines, targeting redundancy and disaster recovery.",
      bullets: [
        ["High Availability (HA)", "Proxmox VE cluster setup."],
        [
          "Backup",
          "Proxmox Backup Server (PBS) for incremental, encrypted, deduplicated backups.",
        ],
        [
          "Migration",
          "Virtual machine migration from VMware ESXi to Proxmox with zero data loss.",
        ],
      ],
    },
  },
  truenas: {
    tech: "TrueNAS",
    techClass: "project-border-purple project-bg-purple",
    titleClass: "purple",
    fr: {
      title: "Dispositif NAS",
      desc: "Centralisation sécurisée du stockage d'entreprise.",
      intro:
        "Conception d'une solution de stockage centralisée, performante et sécurisée pour le partage de fichiers en entreprise.",
      bullets: [
        ["Système", "Installation et optimisation de TrueNAS Core v13."],
        [
          "Gestion des données",
          "Création de Pools ZFS, de Datasets et partages SMB/NFS avec gestion fine des ACLs.",
        ],
        [
          "Sécurité",
          "Configuration d'un accès distant chiffré via OpenVPN.",
        ],
        [
          "Résilience",
          "Planification de snapshots réguliers contre les ransomwares et pour la restauration rapide.",
        ],
      ],
    },
    en: {
      title: "NAS Appliance",
      desc: "Centralized, secure enterprise file storage.",
      intro:
        "Designed a reliable centralized storage platform tailored for enterprise file sharing and data resilience.",
      bullets: [
        ["OS", "TrueNAS Core v13 installation and tuning."],
        [
          "Data management",
          "ZFS Pools, Datasets, and SMB/NFS shares with granular ACL permissions.",
        ],
        ["Security", "Encrypted remote access via OpenVPN."],
        [
          "Resilience",
          "Scheduled snapshots for ransomware protection and rapid rollback.",
        ],
      ],
    },
  },
  flutter: {
    tech: "Flutter Dev",
    techClass: "project-border-green project-bg-green",
    titleClass: "green",
    fr: {
      title: "Application Mobile",
      desc: "Développement d'une application frontend interactive multiplateforme.",
      intro:
        "En complément de mon profil système et réseau, ce projet illustre ma capacité à concevoir la couche applicative.",
      bullets: [
        [
          "Onboarding",
          "Expérience utilisateur (UX) fluide dès le premier lancement.",
        ],
        [
          "Sécurité",
          "Authentification robuste avec chiffrement des données de connexion.",
        ],
        [
          "Interface",
          "Navigation intuitive, composants dynamiques et interface responsive.",
        ],
      ],
    },
    en: {
      title: "Mobile Application",
      desc: "Interactive cross-platform frontend mobile application.",
      intro:
        "Complementing my infrastructure background, this project highlights my ability to design and build the application layer.",
      bullets: [
        ["Onboarding", "Smooth first-launch user experience (UX)."],
        ["Security", "Robust authentication with encrypted credentials."],
        [
          "Interface",
          "Intuitive navigation, dynamic components, and responsive UI.",
        ],
      ],
    },
  },
  aws_devops: {
    tech: "AWS & DevOps (IaC)",
    techClass: "project-border-blue project-bg-blue",
    titleClass: "blue",
    fr: {
      title: "Déploiement Cloud Automatisé & CI/CD",
      desc: "Automatisation complète du déploiement d'une infrastructure Cloud AWS sécurisée par chaîne CI/CD.",
      intro:
        "Projet d'ingénierie DevOps reproduisant un workflow d'entreprise complet : du code source jusqu'à une infrastructure fonctionnelle et sécurisée.",
      bullets: [
        [
          "Infrastructure as Code (IaC)",
          "Provisionnement automatisé de l'infrastructure AWS (VPC, sous-réseaux, passerelles, EC2) avec Terraform.",
        ],
        [
          "Audit & Sécurité",
          "Analyse statique et détection automatisée des vulnérabilités IaC avec Checkov.",
        ],
        [
          "Configuration",
          "Configuration et durcissement automatisés des serveurs via des playbooks Ansible.",
        ],
        [
          "Déploiement Web",
          "Installation et mise en service automatique d'Apache sur EC2.",
        ],
        [
          "Pipeline CI/CD",
          "Tests automatisés post-déploiement et rapports consolidés dans GitHub Actions.",
        ],
      ],
    },
    en: {
      title: "Automated Cloud Deployment & CI/CD",
      desc: "End-to-end automated deployment of a secure AWS infrastructure via CI/CD.",
      intro:
        "DevOps engineering project mirroring a production enterprise workflow from source code to hardened cloud infrastructure.",
      bullets: [
        [
          "Infrastructure as Code (IaC)",
          "Automated AWS provisioning (VPC, subnets, gateways, EC2) using Terraform.",
        ],
        [
          "Security Auditing",
          "Static IaC misconfiguration and security checks powered by Checkov.",
        ],
        [
          "Configuration",
          "Automated server setup and hardening using Ansible playbooks.",
        ],
        [
          "Web Deployment",
          "Zero-touch Apache web server deployment on EC2.",
        ],
        [
          "CI/CD Pipeline",
          "Automated post-deployment verification and consolidated reports in GitHub Actions.",
        ],
      ],
    },
  },
};

let currentLang = safeStorageGet(STORAGE_KEYS.lang) === "en" ? "en" : "fr";
let currentTheme =
  safeStorageGet(STORAGE_KEYS.theme) === "light" ? "light" : "dark";
let techBgInstance = null;
let typingController = null;
let openProjectModalById = null;

// ==========================================================================
// Toast Notifications
// ==========================================================================
function showToast(message, type = "info") {
  const container = document.getElementById("toastContainer");
  if (!container) return;

  const toast = document.createElement("div");
  toast.className = `toast toast-${type}`;
  toast.setAttribute("role", "status");
  toast.textContent = message;
  container.appendChild(toast);

  window.requestAnimationFrame(() => toast.classList.add("show"));

  window.setTimeout(() => {
    toast.classList.remove("show");
    window.setTimeout(() => toast.remove(), 300);
  }, 3200);
}

// ==========================================================================
// Thème Sombre / Clair
// ==========================================================================
function applyTheme(theme, notify = false) {
  currentTheme = theme === "light" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", currentTheme);
  safeStorageSet(STORAGE_KEYS.theme, currentTheme);

  const btn = document.getElementById("themeToggle");
  if (btn) {
    btn.setAttribute("aria-pressed", currentTheme === "light" ? "true" : "false");
    const label =
      currentTheme === "light"
        ? currentLang === "fr"
          ? "Activer le mode sombre"
          : "Switch to dark mode"
        : currentLang === "fr"
          ? "Activer le mode clair"
          : "Switch to light mode";
    btn.setAttribute("aria-label", label);
  }

  if (techBgInstance) {
    techBgInstance.updateTheme(currentTheme);
  }

  if (notify) {
    const msg =
      currentTheme === "light"
        ? currentLang === "fr"
          ? "☀️ Mode clair activé"
          : "☀️ Light mode enabled"
        : currentLang === "fr"
          ? "🌙 Mode sombre activé"
          : "🌙 Dark mode enabled";
    showToast(msg, "info");
  }
}

function initThemeToggle() {
  applyTheme(currentTheme, false);
  const btn = document.getElementById("themeToggle");
  if (!btn) return;
  btn.addEventListener("click", () => {
    applyTheme(currentTheme === "dark" ? "light" : "dark", true);
  });
}

// ==========================================================================
// Internationalisation (FR / EN)
// ==========================================================================
function applyLanguage(lang, notify = false) {
  currentLang = lang === "en" ? "en" : "fr";
  const dict = I18N[currentLang];
  document.documentElement.setAttribute("lang", currentLang);
  document.title = dict.metaTitle;
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute("content", dict.metaDesc);
  safeStorageSet(STORAGE_KEYS.lang, currentLang);

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (Object.prototype.hasOwnProperty.call(dict, key)) {
      el.textContent = dict[key];
    }
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (Object.prototype.hasOwnProperty.call(dict, key)) {
      el.setAttribute("placeholder", dict[key]);
    }
  });

  const langBtn = document.getElementById("langToggle");
  if (langBtn) {
    const labelSpan = langBtn.querySelector(".lang-label");
    if (labelSpan) labelSpan.textContent = currentLang === "fr" ? "EN" : "FR";
    langBtn.setAttribute(
      "aria-label",
      currentLang === "fr"
        ? "Switch language to English"
        : "Passer le site en français",
    );
  }

  // Mettre à jour l'aria-label du bouton thème dans la nouvelle langue
  applyTheme(currentTheme, false);

  if (typingController) {
    typingController.reset(TYPING_WORDS[currentLang]);
  }

  if (notify) {
    showToast(
      currentLang === "fr"
        ? "🇫🇷 Langue : Français"
        : "🇬🇧 Language: English",
      "info",
    );
  }
}

function initLanguageToggle() {
  applyLanguage(currentLang, false);
  const btn = document.getElementById("langToggle");
  if (!btn) return;
  btn.addEventListener("click", () => {
    applyLanguage(currentLang === "fr" ? "en" : "fr", true);
  });
}

// ==========================================================================
// Base Interactions & UI (année, menu mobile, scroll, barre de progression)
// ==========================================================================
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = String(new Date().getFullYear());

const mobileBtn = document.querySelector(".mobile-menu-btn");
const navLinks = document.querySelector(".nav-links");
const navLinksItems = document.querySelectorAll(".nav-link");

function setMobileMenuOpen(isOpen) {
  if (!mobileBtn || !navLinks) return;
  navLinks.classList.toggle("active", isOpen);
  mobileBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
  const spans = mobileBtn.querySelectorAll("span");
  if (spans.length === 3) {
    if (isOpen) {
      spans[0].style.transform = "rotate(-45deg) translate(-5px, 6px)";
      spans[1].style.opacity = "0";
      spans[2].style.transform = "rotate(45deg) translate(-5px, -6px)";
    } else {
      spans[0].style.transform = "none";
      spans[1].style.opacity = "1";
      spans[2].style.transform = "none";
    }
  }
}

if (mobileBtn && navLinks) {
  mobileBtn.addEventListener("click", () => {
    setMobileMenuOpen(!navLinks.classList.contains("active"));
  });

  navLinksItems.forEach((link) => {
    link.addEventListener("click", () => setMobileMenuOpen(false));
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && navLinks.classList.contains("active")) {
      setMobileMenuOpen(false);
      mobileBtn.focus();
    }
  });
}

// Sticky nav + Back to top + Barre de progression de lecture
const navbar = document.getElementById("navbar");
const sections = document.querySelectorAll(".section");
const backToTop = document.getElementById("backToTop");
const scrollProgress = document.getElementById("scroll-progress");
let scrollTicking = false;

function updateScrollUI() {
  const scrollY = window.scrollY;
  if (navbar) navbar.classList.toggle("scrolled", scrollY > 50);
  if (backToTop) backToTop.classList.toggle("visible", scrollY > 300);

  if (scrollProgress) {
    const docHeight =
      document.documentElement.scrollHeight - window.innerHeight;
    const ratio = docHeight > 0 ? Math.min(1, Math.max(0, scrollY / docHeight)) : 0;
    scrollProgress.style.transform = `scaleX(${ratio})`;
  }
}

window.addEventListener(
  "scroll",
  () => {
    if (!scrollTicking) {
      window.requestAnimationFrame(() => {
        updateScrollUI();
        scrollTicking = false;
      });
      scrollTicking = true;
    }
  },
  { passive: true },
);
updateScrollUI();

// Active Section Highlighting (IntersectionObserver)
if (sections.length > 0 && navLinksItems.length > 0) {
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const currentId = entry.target.getAttribute("id");
          navLinksItems.forEach((link) => {
            link.classList.toggle(
              "active",
              link.getAttribute("href") === `#${currentId}`,
            );
          });
        }
      });
    },
    { root: null, rootMargin: "-20% 0px -60% 0px", threshold: 0 },
  );

  sections.forEach((section) => sectionObserver.observe(section));
}

// ==========================================================================
// Copie rapide (Email / Téléphone)
// ==========================================================================
function fallbackCopyText(value) {
  const textarea = document.createElement("textarea");
  textarea.value = value;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.left = "-9999px";
  document.body.appendChild(textarea);
  textarea.select();
  let ok = false;
  try {
    ok = document.execCommand("copy");
  } catch {
    ok = false;
  }
  document.body.removeChild(textarea);
  return ok;
}

function initCopyButtons() {
  document.querySelectorAll(".copy-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const value = btn.getAttribute("data-copy");
      const kind = btn.getAttribute("data-copy-label");
      if (!value) return;

      let copied = false;
      if (navigator.clipboard && window.isSecureContext) {
        try {
          await navigator.clipboard.writeText(value);
          copied = true;
        } catch {
          copied = fallbackCopyText(value);
        }
      } else {
        copied = fallbackCopyText(value);
      }

      if (copied) {
        btn.classList.add("copied");
        window.setTimeout(() => btn.classList.remove("copied"), 1800);
        const msg =
          kind === "email"
            ? currentLang === "fr"
              ? "📋 Adresse email copiée !"
              : "📋 Email address copied!"
            : currentLang === "fr"
              ? "📋 Numéro de téléphone copié !"
              : "📋 Phone number copied!";
        showToast(msg, "success");
      } else {
        showToast(
          currentLang === "fr"
            ? "❌ Copie impossible sur ce navigateur."
            : "❌ Copy unavailable in this browser.",
          "error",
        );
      }
    });
  });
}

// ==========================================================================
// Formulaire de contact sécurisé (Honeypot, compteur, cooldown, EmailJS)
// ==========================================================================
const EMAILJS_SERVICE_ID = "service_52bkj2a";
const EMAILJS_TEMPLATE_ID = "template_4b7teal";
const EMAILJS_PUBLIC_KEY = "gWqFdvwDLJF560UD-";

function initContactForm() {
  const contactForm = document.getElementById("contactForm");
  const messageInput = document.getElementById("message");
  const charCounter = document.getElementById("charCounter");
  const statusEl = document.getElementById("formStatus");
  const submitBtn = document.getElementById("submitBtn");
  const submitBtnText = document.getElementById("submitBtnText");
  const submitLoader = document.getElementById("submitLoader");

  if (!contactForm) return;

  const setStatus = (text, kind = "") => {
    if (!statusEl) return;
    statusEl.textContent = text;
    statusEl.className = kind ? `form-status ${kind}` : "form-status";
  };

  const updateCounter = () => {
    if (!messageInput || !charCounter) return;
    const len = messageInput.value.length;
    charCounter.textContent = `${len} / ${MESSAGE_MAX_LENGTH}`;
    charCounter.classList.toggle("warn", len >= 1200 && len < MESSAGE_MAX_LENGTH);
    charCounter.classList.toggle("limit", len >= MESSAGE_MAX_LENGTH);
  };

  if (messageInput) {
    messageInput.addEventListener("input", updateCounter);
    updateCounter();
  }

  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();

    // 1. Vérification honeypot anti-spam (silencieuse pour les robots)
    const honeypot = document.getElementById("website");
    if (honeypot && honeypot.value.trim() !== "") {
      contactForm.reset();
      updateCounter();
      setStatus(
        currentLang === "fr"
          ? "✅ Message envoyé avec succès !"
          : "✅ Message sent successfully!",
        "success",
      );
      return;
    }

    // 2. Cooldown anti-rebond (60 secondes)
    const lastTs = Number(safeStorageGet(STORAGE_KEYS.lastSubmit) || "0");
    const elapsed = Date.now() - lastTs;
    if (lastTs > 0 && elapsed < CONTACT_COOLDOWN_MS) {
      const waitSec = Math.ceil((CONTACT_COOLDOWN_MS - elapsed) / 1000);
      const msg =
        currentLang === "fr"
          ? `⏳ Veuillez patienter ${waitSec} s avant un nouvel envoi.`
          : `⏳ Please wait ${waitSec} s before sending another message.`;
      setStatus(msg, "warn");
      showToast(msg, "info");
      return;
    }

    // 3. Validation stricte côté client
    const firstname = document.getElementById("firstname").value.trim();
    const lastname = document.getElementById("lastname").value.trim();
    const emailInput = document.getElementById("email");
    const emailValue = emailInput.value.trim();
    const messageValue = messageInput.value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    if (!firstname || !lastname || !messageValue) {
      setStatus(
        currentLang === "fr"
          ? "❌ Veuillez remplir tous les champs obligatoires."
          : "❌ Please fill in all required fields.",
        "error",
      );
      return;
    }

    if (!emailRegex.test(emailValue)) {
      setStatus(
        currentLang === "fr"
          ? "❌ Veuillez entrer une adresse email valide."
          : "❌ Please enter a valid email address.",
        "error",
      );
      emailInput.focus();
      return;
    }

    // 4. Vérification disponibilité SDK EmailJS
    if (typeof emailjs === "undefined") {
      setStatus(
        currentLang === "fr"
          ? "❌ Service d'envoi indisponible. Contactez-moi directement par email."
          : "❌ Email service unavailable. Please contact me directly by email.",
        "error",
      );
      return;
    }

    // État de chargement
    submitBtn.disabled = true;
    submitLoader.classList.remove("hidden");
    submitBtnText.textContent =
      currentLang === "fr" ? "Envoi en cours..." : "Sending...";
    setStatus("", "");

    const templateParams = {
      firstname,
      lastname,
      email: emailValue,
      message: messageValue,
    };

    emailjs
      .send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, templateParams, {
        publicKey: EMAILJS_PUBLIC_KEY,
      })
      .then(() => {
        safeStorageSet(STORAGE_KEYS.lastSubmit, String(Date.now()));
        const okMsg =
          currentLang === "fr"
            ? "✅ Message envoyé avec succès ! (ACK)"
            : "✅ Message sent successfully! (ACK)";
        setStatus(okMsg, "success");
        showToast(okMsg, "success");
        contactForm.reset();
        updateCounter();
      })
      .catch(() => {
        const errMsg =
          currentLang === "fr"
            ? "❌ Erreur d'envoi. Veuillez réessayer ou utiliser mon email direct."
            : "❌ Sending failed. Please try again or email me directly.";
        setStatus(errMsg, "error");
        showToast(errMsg, "error");
      })
      .finally(() => {
        submitBtn.disabled = false;
        submitLoader.classList.add("hidden");
        submitBtnText.textContent = I18N[currentLang]["form.submit"];
      });
  });
}

// ==========================================================================
// Filtres interactifs des projets
// ==========================================================================
function initProjectFilters() {
  const filterBtns = document.querySelectorAll(".filter-btn");
  const cards = document.querySelectorAll(".project-card");
  const statusEl = document.getElementById("filterStatus");

  if (filterBtns.length === 0 || cards.length === 0) return;

  // Calculer les compteurs réels dynamiquement
  filterBtns.forEach((btn) => {
    const filter = btn.getAttribute("data-filter");
    const countSpan = btn.querySelector(".filter-count");
    if (!countSpan) return;
    if (filter === "all") {
      countSpan.textContent = String(cards.length);
    } else {
      let n = 0;
      cards.forEach((card) => {
        if (card.getAttribute("data-category") === filter) n++;
      });
      countSpan.textContent = String(n);
    }
  });

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const selected = btn.getAttribute("data-filter");
      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-pressed", active ? "true" : "false");
      });

      let visibleCount = 0;
      cards.forEach((card) => {
        const match =
          selected === "all" || card.getAttribute("data-category") === selected;
        card.classList.toggle("is-hidden", !match);
        if (match) {
          card.classList.add("active");
          visibleCount++;
        }
      });

      if (statusEl) {
        statusEl.textContent =
          currentLang === "fr"
            ? `${visibleCount} projet(s) affiché(s)`
            : `${visibleCount} project(s) displayed`;
      }
    });
  });
}

// ==========================================================================
// Terminal interactif (sans innerHTML — 100% DOM API / textContent)
// ==========================================================================
function initInteractiveCli() {
  const toggleBtn = document.getElementById("cliToggleBtn");
  const panel = document.getElementById("interactiveCli");
  const output = document.getElementById("cliOutput");
  const form = document.getElementById("cliForm");
  const input = document.getElementById("cliInput");
  const chips = document.querySelectorAll(".cli-chip");

  if (!toggleBtn || !panel || !output || !form || !input) return;

  const commandHistory = [];
  let historyIndex = -1;
  const availableCmds = [
    "help",
    "whoami",
    "skills",
    "projects",
    "open",
    "certs",
    "education",
    "cv",
    "contact",
    "theme",
    "lang",
    "ls",
    "pwd",
    "date",
    "uname",
    "clear",
  ];

  const appendEntry = (cmdText, resText, isError = false) => {
    const entry = document.createElement("div");
    entry.className = "cli-entry";

    if (cmdText !== null) {
      const cmdLine = document.createElement("div");
      cmdLine.className = "cli-entry-cmd";
      cmdLine.textContent = `$ ${cmdText}`;
      entry.appendChild(cmdLine);
    }

    if (resText) {
      const resLine = document.createElement("div");
      resLine.className = isError ? "cli-entry-err" : "cli-entry-res";
      resLine.textContent = resText;
      entry.appendChild(resLine);
    }

    output.appendChild(entry);
    output.scrollTop = output.scrollHeight;
  };

  const showWelcome = () => {
    const msg =
      currentLang === "fr"
        ? "Bienvenue sur bara-shell v1.0. Tapez 'help' pour voir les commandes."
        : "Welcome to bara-shell v1.0. Type 'help' to list commands.";
    appendEntry(null, msg, false);
  };

  const scrollToSection = (selector) => {
    const target = document.querySelector(selector);
    if (target) target.scrollIntoView({ behavior: "smooth" });
  };

  const runCommand = (rawInput) => {
    const trimmed = rawInput.trim();
    if (!trimmed) return;

    commandHistory.push(trimmed);
    historyIndex = commandHistory.length;

    const parts = trimmed.split(/\s+/);
    const cmd = parts[0].toLowerCase();
    const arg = (parts[1] || "").toLowerCase();
    const isFr = currentLang === "fr";

    switch (cmd) {
      case "help":
        appendEntry(
          trimmed,
          isFr
            ? "Commandes disponibles :\n  help       - Afficher cette aide\n  whoami     - Profil & résumé\n  skills     - Compétences techniques\n  projects   - Liste des projets (ex: open aws)\n  certs      - Certifications Cisco CCNA\n  education  - Diplômes & stage CielOil\n  cv         - Ouvrir le CV PDF\n  contact    - Coordonnées & lien direct\n  theme      - Basculer mode sombre / clair\n  lang       - Basculer FR / EN\n  ls, pwd, date, uname, clear"
            : "Available commands:\n  help       - Show this help\n  whoami     - Profile & summary\n  skills     - Technical skills\n  projects   - List projects (e.g., open aws)\n  certs      - Cisco CCNA certifications\n  education  - Degrees & CielOil internship\n  cv         - Open PDF CV\n  contact    - Contact info & jump\n  theme      - Toggle dark / light theme\n  lang       - Toggle FR / EN\n  ls, pwd, date, uname, clear",
        );
        break;
      case "whoami":
        appendEntry(
          trimmed,
          isFr
            ? "Bara Mamadou Lamine NDIAYE — Administrateur Réseaux & Systèmes Junior | Master RESI (NetDevOps, Mention Très Bien) | Certifié CCNA | Thiès, Sénégal."
            : "Bara Mamadou Lamine NDIAYE — Junior Network & Systems Administrator | Master RESI (NetDevOps, Highest Honors) | CCNA Certified | Thiès, Senegal.",
        );
        break;
      case "skills":
        appendEntry(
          trimmed,
          isFr
            ? "• Réseaux : OSPF, BGP, VLAN, STP, OpenVPN, pfSense, iptables, IDS/IPS, ADDS/DNS/DHCP\n• Systèmes & Stockage : Debian, Ubuntu, CentOS, Kali, TrueNAS, NAS, RAID, SAN\n• Virtualisation : VMware ESXi, Proxmox VE (HA), Docker, Kubernetes\n• Cloud : AWS, Microsoft Azure, GCP\n• Automatisation & IA : Python, Bash, Ansible, Terraform, IaC, ML, Git/GitLab, CI/CD\n• Cyber & Monitoring : Nessus, DirBuster, Nagios, Zabbix, Prometheus, Grafana"
            : "• Networking: OSPF, BGP, VLAN, STP, OpenVPN, pfSense, iptables, IDS/IPS, ADDS/DNS/DHCP\n• Systems & Storage: Debian, Ubuntu, CentOS, Kali, TrueNAS, NAS, RAID, SAN\n• Virtualization: VMware ESXi, Proxmox VE (HA), Docker, Kubernetes\n• Cloud: AWS, Microsoft Azure, GCP\n• Automation & AI: Python, Bash, Ansible, Terraform, IaC, ML, Git/GitLab, CI/CD\n• Cyber & Monitoring: Nessus, DirBuster, Nagios, Zabbix, Prometheus, Grafana",
        );
        break;
      case "projects":
        appendEntry(
          trimmed,
          isFr
            ? "1. vmware     - Datacenter Virtuel (ESXi 6.5, RAID-5, ADDS)\n2. proxmox    - Cluster HA & Proxmox Backup Server\n3. truenas    - NAS TrueNAS Core, ZFS, OpenVPN\n4. flutter    - Application Mobile Flutter\n5. aws_devops - AWS + Terraform + Checkov + Ansible + GitHub Actions\nAstuce : tapez 'open aws' ou 'open proxmox'."
            : "1. vmware     - Virtual Datacenter (ESXi 6.5, RAID-5, ADDS)\n2. proxmox    - HA Cluster & Proxmox Backup Server\n3. truenas    - TrueNAS Core NAS, ZFS, OpenVPN\n4. flutter    - Flutter Mobile App\n5. aws_devops - AWS + Terraform + Checkov + Ansible + GitHub Actions\nTip: type 'open aws' or 'open proxmox'.",
        );
        break;
      case "open": {
        const aliases = {
          vmware: "vmware",
          esxi: "vmware",
          proxmox: "proxmox",
          truenas: "truenas",
          nas: "truenas",
          flutter: "flutter",
          aws: "aws_devops",
          aws_devops: "aws_devops",
          devops: "aws_devops",
        };
        const projectId = aliases[arg];
        if (projectId && typeof openProjectModalById === "function") {
          openProjectModalById(projectId, toggleBtn);
          appendEntry(
            trimmed,
            isFr
              ? `Ouverture du projet '${projectId}'...`
              : `Opening project '${projectId}'...`,
          );
        } else {
          appendEntry(
            trimmed,
            isFr
              ? "Usage : open <vmware|proxmox|truenas|flutter|aws>"
              : "Usage: open <vmware|proxmox|truenas|flutter|aws>",
            true,
          );
        }
        break;
      }
      case "certs":
        appendEntry(
          trimmed,
          "Cisco Networking Academy (Credly):\n• Introduction to Networks (ITN)\n• Switching, Routing, and Wireless Essentials (SRWE)\n• Enterprise Networking, Security, and Automation (ENSA)",
        );
        scrollToSection("#certifications");
        break;
      case "education":
        appendEntry(
          trimmed,
          isFr
            ? "• Août–Nov. 2026 : Stagiaire Support IT – HelpDesk N1/N2 (CielOil, Dakar)\n• 2024–2026 : Master RESI — NetDevOps (GROUPE ISI) — Mention Très Bien\n• 2020–2023 : Licence Informatique Web, Mobile & Gaming (UNCHK) — Mention Assez Bien\n• 2019 : Baccalauréat Série L2 (Lycée El Hadj Malick Sy) — Mention Passable"
            : "• Aug–Nov 2026: IT Support Intern – HelpDesk L1/L2 (CielOil, Dakar)\n• 2024–2026: Master RESI — NetDevOps (GROUPE ISI) — Highest Honors\n• 2020–2023: B.Sc. Computer Science Web, Mobile & Gaming (UNCHK) — Honors\n• 2019: High School Diploma Series L2 (Lycée El Hadj Malick Sy)",
        );
        break;
      case "cv":
        window.open(CV_URL, "_blank", "noopener,noreferrer");
        appendEntry(
          trimmed,
          isFr
            ? "Ouverture de cv/CV DE BML - FR.pdf dans un nouvel onglet."
            : "Opening cv/CV DE BML - FR.pdf in a new tab.",
        );
        break;
      case "contact":
        appendEntry(
          trimmed,
          "Email    : bara.ndiaye0124@gmail.com\nTel      : +221 78 524 11 20\nLinkedIn : linkedin.com/in/bara-mamadou-lamine-ndiaye-507133457\nGitHub   : github.com/Bara-hub\nLoc      : Thiès, Sénégal",
        );
        scrollToSection("#contact");
        break;
      case "theme":
        applyTheme(currentTheme === "dark" ? "light" : "dark", true);
        appendEntry(trimmed, `theme=${currentTheme}`);
        break;
      case "lang":
        applyLanguage(currentLang === "fr" ? "en" : "fr", true);
        appendEntry(trimmed, `lang=${currentLang}`);
        break;
      case "ls":
        appendEntry(
          trimmed,
          "index.html  css/  js/  cv/  README.md",
        );
        break;
      case "pwd":
        appendEntry(trimmed, "/home/guest/bara-portfolio");
        break;
      case "date":
        appendEntry(trimmed, new Date().toLocaleString(isFr ? "fr-FR" : "en-US"));
        break;
      case "uname":
        appendEntry(trimmed, "BaraOS 2.6 NetDevOps x86_64 GNU/Portfolio");
        break;
      case "clear":
        output.textContent = "";
        break;
      default:
        appendEntry(
          trimmed,
          isFr
            ? `bash: ${cmd}: commande introuvable. Tapez 'help'.`
            : `bash: ${cmd}: command not found. Type 'help'.`,
          true,
        );
    }
  };

  toggleBtn.addEventListener("click", () => {
    const isHidden = panel.classList.contains("hidden");
    panel.classList.toggle("hidden", !isHidden);
    toggleBtn.setAttribute("aria-expanded", isHidden ? "true" : "false");
    if (isHidden) {
      if (output.childElementCount === 0) showWelcome();
      input.focus();
    }
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    runCommand(input.value);
    input.value = "";
  });

  input.addEventListener("keydown", (e) => {
    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (historyIndex > 0) {
        historyIndex--;
        input.value = commandHistory[historyIndex];
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIndex < commandHistory.length - 1) {
        historyIndex++;
        input.value = commandHistory[historyIndex];
      } else {
        historyIndex = commandHistory.length;
        input.value = "";
      }
    } else if (e.key === "Tab") {
      e.preventDefault();
      const val = input.value.trim().toLowerCase();
      if (!val) return;
      const match = availableCmds.find((c) => c.startsWith(val));
      if (match) input.value = match;
    }
  });

  chips.forEach((chip) => {
    chip.addEventListener("click", () => {
      const cmd = chip.getAttribute("data-cmd");
      if (cmd) {
        runCommand(cmd);
        input.focus();
      }
    });
  });
}

// ==========================================================================
// Animations au scroll (IntersectionObserver)
// ==========================================================================
function initScrollAnimations() {
  const prefersReduced =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const animatedElements = document.querySelectorAll(
    ".skill-card, .project-item, .hero-content, .contact-wrapper > div, .section-title, #certifications .glass-panel, .project-card-padded",
  );

  if (prefersReduced || typeof IntersectionObserver === "undefined") {
    animatedElements.forEach((el) => el.classList.add("active"));
    return;
  }

  const revealVisibleNow = () => {
    const viewBottom = window.innerHeight + 120;
    animatedElements.forEach((el) => {
      if (el.classList.contains("active")) return;
      const rect = el.getBoundingClientRect();
      if (rect.top < viewBottom) {
        el.classList.add("active");
      }
    });
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.01, rootMargin: "0px 0px 80px 0px" },
  );

  animatedElements.forEach((el, index) => {
    el.classList.add("reveal");
    el.style.transitionDelay = `${(index % 4) * 0.06}s`;
    observer.observe(el);
  });

  // Filet de sécurité : révèle immédiatement tout élément déjà visible ou atteint via ancre
  revealVisibleNow();
  window.addEventListener("hashchange", () => {
    window.setTimeout(revealVisibleNow, 120);
  });
  window.addEventListener("scroll", revealVisibleNow, { passive: true });
  window.setTimeout(revealVisibleNow, 350);
}

// ==========================================================================
// Background Tech Animation (Canvas adaptatif thème + pause hors vue)
// ==========================================================================
class TechBackground {
  constructor(initialTheme) {
    this.canvas = document.getElementById("tech-bg");
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext("2d");

    this.nodes = [];
    this.maxNodes = 65;
    this.connectionDist = 130;
    this.mouse = { x: null, y: null, radius: 150 };
    this.animationFrameId = null;
    this.isActive = false;
    this.isHeroVisible = true;
    this.theme = initialTheme || "dark";
    this.prefersReduced =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    this.updateTheme(this.theme);
    this.resize();

    if (this.prefersReduced) {
      this.animate(); // Image statique unique sans boucle continue
      return;
    }

    window.addEventListener("resize", () => this.resize());
    window.addEventListener("mousemove", (e) => {
      this.mouse.x = e.clientX;
      this.mouse.y = e.clientY;
    });
    window.addEventListener("mouseout", () => {
      this.mouse.x = null;
      this.mouse.y = null;
    });

    document.addEventListener("visibilitychange", () => {
      this.updateAnimationState(!document.hidden, this.isHeroVisible);
    });

    const heroSection = document.getElementById("accueil");
    if (heroSection) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            this.isHeroVisible = entry.isIntersecting;
            this.updateAnimationState(!document.hidden, this.isHeroVisible);
          });
        },
        { threshold: 0.01 },
      );
      observer.observe(heroSection);
    } else {
      this.updateAnimationState(true, true);
    }
  }

  updateTheme(theme) {
    this.theme = theme === "light" ? "light" : "dark";
    this.lineRgb = this.theme === "light" ? "2, 132, 199" : "0, 210, 255";
    this.nodeColors =
      this.theme === "light"
        ? ["#0284c7", "#7c3aed", "#059669"]
        : ["#00d2ff", "#a855f7", "#10b981"];
    this.nodes.forEach((n, idx) => {
      n.color = this.nodeColors[idx % this.nodeColors.length];
    });
    if (this.prefersReduced && this.canvas) this.animate();
  }

  updateAnimationState(isDocumentVisible, isHeroVisible) {
    const shouldPlay = isDocumentVisible && isHeroVisible;
    if (shouldPlay && !this.animationFrameId) {
      this.start();
    } else if (!shouldPlay && this.animationFrameId) {
      this.stop();
    }
  }

  start() {
    this.isActive = true;
    const loop = () => {
      if (!this.isActive) return;
      this.animate();
      this.animationFrameId = requestAnimationFrame(loop);
    };
    this.animationFrameId = requestAnimationFrame(loop);
  }

  stop() {
    this.isActive = false;
    if (this.animationFrameId) {
      cancelAnimationFrame(this.animationFrameId);
      this.animationFrameId = null;
    }
  }

  resize() {
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
    if (window.innerWidth < 768) {
      this.maxNodes = 25;
      this.connectionDist = 80;
    } else {
      this.maxNodes = 65;
      this.connectionDist = 130;
    }
    this.createNodes();
  }

  createNodes() {
    this.nodes = [];
    for (let i = 0; i < this.maxNodes; i++) {
      this.nodes.push({
        x: Math.random() * this.canvas.width,
        y: Math.random() * this.canvas.height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        radius: Math.random() * 2 + 1,
        color: this.nodeColors[i % this.nodeColors.length],
        alpha: Math.random() * 0.3 + 0.15,
      });
    }
  }

  animate() {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

    for (let i = 0; i < this.nodes.length; i++) {
      const n1 = this.nodes[i];
      for (let j = i + 1; j < this.nodes.length; j++) {
        const n2 = this.nodes[j];
        const dx = n1.x - n2.x;
        const dy = n1.y - n2.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < this.connectionDist) {
          const alpha = (1 - dist / this.connectionDist) * 0.14;
          this.ctx.strokeStyle = `rgba(${this.lineRgb}, ${alpha})`;
          this.ctx.lineWidth = 0.8;
          this.ctx.beginPath();
          this.ctx.moveTo(n1.x, n1.y);
          this.ctx.lineTo(n2.x, n2.y);
          this.ctx.stroke();
        }
      }

      if (this.mouse.x !== null) {
        const dxMouse = n1.x - this.mouse.x;
        const dyMouse = n1.y - this.mouse.y;
        const distMouse = Math.sqrt(dxMouse * dxMouse + dyMouse * dyMouse);
        if (distMouse < this.mouse.radius) {
          const alpha = (1 - distMouse / this.mouse.radius) * 0.22;
          this.ctx.strokeStyle = `rgba(${this.lineRgb}, ${alpha})`;
          this.ctx.lineWidth = 1;
          this.ctx.beginPath();
          this.ctx.moveTo(n1.x, n1.y);
          this.ctx.lineTo(this.mouse.x, this.mouse.y);
          this.ctx.stroke();
          n1.x -= dxMouse * 0.01;
          n1.y -= dyMouse * 0.01;
        }
      }

      if (!this.prefersReduced) {
        n1.x += n1.vx;
        n1.y += n1.vy;
        if (n1.x < 0 || n1.x > this.canvas.width) n1.vx *= -1;
        if (n1.y < 0 || n1.y > this.canvas.height) n1.vy *= -1;
      }

      this.ctx.fillStyle = n1.color;
      this.ctx.globalAlpha = n1.alpha;
      this.ctx.beginPath();
      this.ctx.arc(n1.x, n1.y, n1.radius, 0, Math.PI * 2);
      this.ctx.fill();
    }
    this.ctx.globalAlpha = 1.0;
  }
}

// ==========================================================================
// Typing Effect (multi-langues & respect prefers-reduced-motion)
// ==========================================================================
function initTypingEffect(initialWords) {
  const textEl = document.getElementById("typing-text");
  if (!textEl) return null;

  let words = initialWords.slice();
  let wordIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let timerId = null;

  const prefersReduced =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function step() {
    const currentWord = words[wordIndex] || "";
    if (isDeleting) {
      charIndex--;
      textEl.textContent = currentWord.substring(0, charIndex);
    } else {
      charIndex++;
      textEl.textContent = currentWord.substring(0, charIndex);
    }

    let speed = isDeleting ? 28 : 68;
    if (!isDeleting && charIndex === currentWord.length) {
      speed = 2400;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      wordIndex = (wordIndex + 1) % words.length;
      speed = 380;
    }

    timerId = window.setTimeout(step, speed);
  }

  function start(newWords) {
    if (timerId) window.clearTimeout(timerId);
    words = newWords.slice();
    wordIndex = 0;
    charIndex = 0;
    isDeleting = false;
    if (prefersReduced) {
      textEl.textContent = words[0] || "";
      return;
    }
    step();
  }

  start(words);
  return { reset: start };
}

// ==========================================================================
// Modale de projets accessible (Focus Trap, ARIA, sans innerHTML)
// ==========================================================================
function initProjectModal() {
  const modal = document.getElementById("projectModal");
  const modalBody = document.getElementById("modalBody");
  const closeBtn = document.getElementById("closeModalBtn");
  const openBtns = document.querySelectorAll(".open-project-modal");

  if (!modal || !modalBody || !closeBtn) return;

  let lastTrigger = null;

  const buildModalContent = (projectId) => {
    const meta = PROJECT_DETAILS[projectId];
    if (!meta) return false;
    const localized = meta[currentLang] || meta.fr;

    modalBody.textContent = "";

    const badge = document.createElement("span");
    badge.className = `project-date project-date-block ${meta.techClass}`;
    badge.textContent = meta.tech;

    const title = document.createElement("h3");
    title.id = "modalTitle";
    title.className = `project-title ${meta.titleClass}`;
    title.textContent = localized.title;

    const desc = document.createElement("p");
    desc.className = "modal-desc";
    desc.textContent = localized.desc;

    const intro = document.createElement("p");
    intro.textContent = localized.intro;

    const list = document.createElement("ul");
    localized.bullets.forEach(([label, detail]) => {
      const li = document.createElement("li");
      const strong = document.createElement("strong");
      strong.textContent = `${label} : `;
      li.appendChild(strong);
      li.appendChild(document.createTextNode(detail));
      list.appendChild(li);
    });

    modalBody.appendChild(badge);
    modalBody.appendChild(title);
    modalBody.appendChild(desc);
    modalBody.appendChild(intro);
    modalBody.appendChild(list);
    return true;
  };

  const openModal = (projectId, triggerEl = null) => {
    if (!buildModalContent(projectId)) return;
    lastTrigger = triggerEl || document.activeElement;
    modal.classList.add("active");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    closeBtn.focus();
  };

  const closeModal = () => {
    if (!modal.classList.contains("active")) return;
    modal.classList.remove("active");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastTrigger && typeof lastTrigger.focus === "function") {
      lastTrigger.focus();
    }
  };

  openProjectModalById = openModal;

  openBtns.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      openModal(btn.getAttribute("data-project"), btn);
    });
  });

  closeBtn.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener("keydown", (e) => {
    if (!modal.classList.contains("active")) return;
    if (e.key === "Escape") {
      closeModal();
      return;
    }
    if (e.key === "Tab") {
      const focusable = modal.querySelectorAll(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });
}

// ==========================================================================
// Initialisation
// ==========================================================================
techBgInstance = new TechBackground(currentTheme);
initScrollAnimations();
typingController = initTypingEffect(TYPING_WORDS[currentLang]);
initThemeToggle();
initLanguageToggle();
initCopyButtons();
initProjectFilters();
initProjectModal();
initInteractiveCli();
initContactForm();
