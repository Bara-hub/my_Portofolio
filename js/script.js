// ==========================================================================
// Base Interactions & UI
// ==========================================================================

// Set current year in footer
document.getElementById("year").textContent = new Date().getFullYear();

// Mobile Menu Toggle
const mobileBtn = document.querySelector(".mobile-menu-btn");
const navLinks = document.querySelector(".nav-links");
const navLinksItems = document.querySelectorAll(".nav-link");

mobileBtn.addEventListener("click", () => {
  navLinks.classList.toggle("active");

  // Animate burger menu
  const spans = mobileBtn.querySelectorAll("span");
  if (navLinks.classList.contains("active")) {
    spans[0].style.transform = "rotate(-45deg) translate(-5px, 6px)";
    spans[1].style.opacity = "0";
    spans[2].style.transform = "rotate(45deg) translate(-5px, -6px)";
  } else {
    spans[0].style.transform = "none";
    spans[1].style.opacity = "1";
    spans[2].style.transform = "none";
  }
});

// Close mobile menu when clicking a link
navLinksItems.forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
    const spans = mobileBtn.querySelectorAll("span");
    spans[0].style.transform = "none";
    spans[1].style.opacity = "1";
    spans[2].style.transform = "none";
  });
});

// Sticky Navigation
const navbar = document.getElementById("navbar");
const sections = document.querySelectorAll(".section");
const backToTop = document.getElementById("backToTop");
let scrollTicking = false;

window.addEventListener("scroll", () => {
  if (!scrollTicking) {
    window.requestAnimationFrame(() => {
      // Navbar sticky
      if (window.scrollY > 50) {
        navbar.classList.add("scrolled");
      } else {
        navbar.classList.remove("scrolled");
      }

      // Back to top button visibility
      if (backToTop) {
        if (window.scrollY > 300) {
          backToTop.classList.add("visible");
        } else {
          backToTop.classList.remove("visible");
        }
      }

      scrollTicking = false;
    });
    scrollTicking = true;
  }
});

// Active Section Highlighting using IntersectionObserver (Performance Boost)
const sectionObserverOptions = {
  root: null,
  rootMargin: "-20% 0px -60% 0px", // Détecte quand la section est bien visible à l'écran
  threshold: 0,
};

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const currentId = entry.target.getAttribute("id");
      navLinksItems.forEach((link) => {
        link.classList.remove("active");
        if (link.getAttribute("href") === `#${currentId}`) {
          link.classList.add("active");
        }
      });
    }
  });
}, sectionObserverOptions);

sections.forEach((section) => sectionObserver.observe(section));

// Form Submission via EmailJS
const EMAILJS_SERVICE_ID = "service_52bkj2a";
const EMAILJS_TEMPLATE_ID = "template_4b7teal";
const EMAILJS_PUBLIC_KEY = "gWqFdvwDLJF560UD-";

const contactForm = document.getElementById("contactForm");
if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const btn = document.getElementById("submitBtn");
    const statusEl = document.getElementById("formStatus");
    const originalText = btn.innerHTML;

    // Validation d'email locale côté client
    const emailInput = document.getElementById("email");
    const emailValue = emailInput.value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(emailValue)) {
      statusEl.textContent = "❌ Veuillez entrer une adresse email valide.";
      statusEl.style.color = "#ff00ea";
      emailInput.focus();
      return;
    }

    // Vérification de disponibilité du SDK EmailJS
    if (typeof emailjs === "undefined") {
      statusEl.textContent = "❌ Service d'envoi indisponible. Contactez-moi directement par email.";
      statusEl.style.color = "#ff00ea";
      return;
    }

    // Disable button during send
    btn.innerHTML = "Envoi des paquets... 📡";
    btn.style.opacity = "0.7";
    btn.disabled = true;
    statusEl.textContent = "";

    // Collect form data
    const templateParams = {
      firstname: document.getElementById("firstname").value,
      lastname: document.getElementById("lastname").value,
      email: emailValue,
      message: document.getElementById("message").value,
    };

    emailjs
      .send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        templateParams,
        EMAILJS_PUBLIC_KEY,
      )
      .then(() => {
        btn.innerHTML = "✓ Transport réussi (ACK)";
        btn.style.backgroundColor = "rgba(0, 255, 136, 0.2)";
        btn.style.color = "#00ff88";
        btn.style.borderColor = "#00ff88";
        statusEl.textContent = "✅ Message envoyé avec succès !";
        statusEl.style.color = "#00ff88";
        contactForm.reset();

        setTimeout(() => {
          btn.innerHTML = originalText;
          btn.removeAttribute("style");
          btn.disabled = false;
          statusEl.textContent = "";
        }, 4000);
      })
      .catch((error) => {
        console.error("EmailJS Error:", error);
        btn.innerHTML = "✗ Échec de transmission";
        btn.style.backgroundColor = "rgba(255, 0, 234, 0.2)";
        btn.style.color = "#ff00ea";
        btn.style.borderColor = "#ff00ea";
        statusEl.textContent = "❌ Erreur d'envoi. Veuillez réessayer.";
        statusEl.style.color = "#ff00ea";

        setTimeout(() => {
          btn.innerHTML = originalText;
          btn.removeAttribute("style");
          btn.disabled = false;
          statusEl.textContent = "";
        }, 4000);
      });
  });
}

// Intersection Observer for scroll animations (Fluid UI)
function initScrollAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -20px 0px",
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Apply reveal class to major elements
  const animatedElements = document.querySelectorAll(
    ".skill-card, .project-item, .hero-content, .contact-wrapper > div, .section-title, #certifications .glass-panel, .project-card-padded",
  );

  animatedElements.forEach((el, index) => {
    el.classList.add("reveal");
    el.style.transitionDelay = `${(index % 4) * 0.15}s`;
    observer.observe(el);
  });
}

// Scroll to Top handled via HTML native smooth behavior in index.html

// ==========================================================================
// Background Tech Animation (Data Stream / Digital Rain)
// ==========================================================================
class TechBackground {
  constructor() {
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

    this.init();

    window.addEventListener("resize", () => this.resize());
    window.addEventListener("mousemove", (e) => this.mouseMove(e));
    window.addEventListener("mouseout", () => this.mouseOut());

    // Écouteur de visibilité de l'onglet (Page Visibility API)
    document.addEventListener("visibilitychange", () => {
      this.updateAnimationState(!document.hidden, this.isHeroVisible);
    });

    // Écouteur de visibilité du Hero (#accueil) (Intersection Observer API)
    const heroSection = document.getElementById("accueil");
    if (heroSection) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          this.isHeroVisible = entry.isIntersecting;
          this.updateAnimationState(!document.hidden, this.isHeroVisible);
        });
      }, { threshold: 0.01 });
      observer.observe(heroSection);
    } else {
      // Par défaut, si l'élément n'existe pas, on lance l'animation
      this.updateAnimationState(true, true);
    }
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

  init() {
    this.resize();
  }

  resize() {
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
    
    // Adapter la densité selon la taille de l'écran
    if (window.innerWidth < 768) {
      this.maxNodes = 25;
      this.connectionDist = 80;
    } else {
      this.maxNodes = 65;
      this.connectionDist = 130;
    }
    this.createNodes();
  }

  mouseMove(e) {
    this.mouse.x = e.clientX;
    this.mouse.y = e.clientY;
  }

  mouseOut() {
    this.mouse.x = null;
    this.mouse.y = null;
  }

  createNodes() {
    this.nodes = [];
    const colors = ["#00d2ff", "#a855f7", "#10b981"]; // Cyan, Violet, Vert émeraude
    for (let i = 0; i < this.maxNodes; i++) {
      this.nodes.push({
        x: Math.random() * this.canvas.width,
        y: Math.random() * this.canvas.height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        radius: Math.random() * 2 + 1,
        color: colors[Math.floor(Math.random() * colors.length)],
        alpha: Math.random() * 0.3 + 0.15
      });
    }
  }

  animate() {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

    // Dessiner les connexions d'abord
    for (let i = 0; i < this.nodes.length; i++) {
      const n1 = this.nodes[i];

      // Liaisons inter-nœuds
      for (let j = i + 1; j < this.nodes.length; j++) {
        const n2 = this.nodes[j];
        const dx = n1.x - n2.x;
        const dy = n1.y - n2.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < this.connectionDist) {
          const alpha = (1 - dist / this.connectionDist) * 0.12;
          this.ctx.strokeStyle = `rgba(0, 210, 255, ${alpha})`;
          this.ctx.lineWidth = 0.8;
          this.ctx.beginPath();
          this.ctx.moveTo(n1.x, n1.y);
          this.ctx.lineTo(n2.x, n2.y);
          this.ctx.stroke();
        }
      }

      // Liaisons avec la souris
      if (this.mouse.x !== null) {
        const dxMouse = n1.x - this.mouse.x;
        const dyMouse = n1.y - this.mouse.y;
        const distMouse = Math.sqrt(dxMouse * dxMouse + dyMouse * dyMouse);

        if (distMouse < this.mouse.radius) {
          const alpha = (1 - distMouse / this.mouse.radius) * 0.2;
          this.ctx.strokeStyle = `rgba(0, 210, 255, ${alpha})`;
          this.ctx.lineWidth = 1;
          this.ctx.beginPath();
          this.ctx.moveTo(n1.x, n1.y);
          this.ctx.lineTo(this.mouse.x, this.mouse.y);
          this.ctx.stroke();

          // Force d'attraction subtile
          n1.x -= dxMouse * 0.01;
          n1.y -= dyMouse * 0.01;
        }
      }

      // Déplacer et rebondir
      n1.x += n1.vx;
      n1.y += n1.vy;

      if (n1.x < 0 || n1.x > this.canvas.width) n1.vx *= -1;
      if (n1.y < 0 || n1.y > this.canvas.height) n1.vy *= -1;

      // Dessiner le nœud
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
// Typing Effect for Hero
// ==========================================================================
function initTypingEffect() {
  const textEl = document.getElementById("typing-text");
  if (!textEl) return;

  const words = [
    "Administrateur Réseaux et Systèmes Informatiques Junior",
    "Jeune Diplômé — Master RESI (NetDevOps)",
    "Certifié CCNA | Virtualisation & Cloud",
    "Support IT & HelpDesk N1 / N2"
  ];

  let wordIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function type() {
    const currentWord = words[wordIndex];
    if (isDeleting) {
      textEl.textContent = currentWord.substring(0, charIndex - 1);
      charIndex--;
    } else {
      textEl.textContent = currentWord.substring(0, charIndex + 1);
      charIndex++;
    }

    let typeSpeed = 70;

    if (isDeleting) {
      typeSpeed /= 2.5; // Efface plus vite
    }

    if (!isDeleting && charIndex === currentWord.length) {
      typeSpeed = 2500; // Pause à la fin du mot
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      wordIndex = (wordIndex + 1) % words.length;
      typeSpeed = 400; // Pause avant le mot suivant
    }

    setTimeout(type, typeSpeed);
  }

  type();
}

// ==========================================================================
// Projects Modal Data
// ==========================================================================
const projectDetails = {
  vmware: {
    title: "Datacenter Virtuel",
    tech: "VMWare ESXi",
    techClass: "project-border-blue project-bg-blue",
    titleClass: "blue",
    desc: "Mise en place d'une infrastructure complète sur un serveur Dell R610 couplé à un switch C2900.",
    content: `
            <p>Ce projet s'inscrit dans la virtualisation d'infrastructures informatiques d'entreprise. L'objectif était de déployer un Datacenter virtuel robuste et performant.</p>
            <ul>
                <li><strong>Matériel :</strong> Serveur Dell R610, Switch Cisco C2900.</li>
                <li><strong>Stockage :</strong> Configuration d'un RAID-5 avec 6 disques pour allier performance et sécurité des données.</li>
                <li><strong>Hyperviseur :</strong> Installation et configuration de VMware ESXi 6.5.</li>
                <li><strong>Services :</strong> Déploiement d'une VM Windows Server avec configuration du rôle ADDS (Active Directory Domain Services) et intégration des machines clientes au domaine.</li>
            </ul>
        `,
  },
  proxmox: {
    title: "Datacenter & Backup",
    tech: "Proxmox VE",
    techClass: "project-border-pink project-bg-pink",
    titleClass: "pink",
    desc: "Solutions de haute disponibilité et mise en place d'un plan de sauvegarde avancé.",
    content: `
            <p>L'utilisation de Proxmox permet une flexibilité accrue avec des conteneurs LXC et des machines virtuelles KVM. L'objectif ici était la redondance et la sauvegarde.</p>
            <ul>
                <li><strong>Haute Disponibilité (HA) :</strong> Mise en place d'un cluster Proxmox VE.</li>
                <li><strong>Sauvegarde :</strong> Déploiement et configuration de Proxmox Backup Server (PBS) pour des sauvegardes incrémentales, chiffrées et dédupliquées.</li>
                <li><strong>Migration :</strong> Transfert réussi de machines virtuelles depuis un environnement VMware ESXi vers Proxmox sans perte de données.</li>
            </ul>
        `,
  },
  truenas: {
    title: "Dispositif NAS",
    tech: "TrueNAS",
    techClass: "project-border-purple project-bg-purple",
    titleClass: "purple",
    desc: "Centralisation sécurisée du stockage d'entreprise.",
    content: `
            <p>Conception d'une solution de stockage centralisée, performante et sécurisée pour répondre aux besoins d'une entreprise en matière de partage de fichiers.</p>
            <ul>
                <li><strong>Système :</strong> Installation et optimisation de TrueNAS Core v13.</li>
                <li><strong>Gestion des données :</strong> Création de Pools ZFS, de Datasets, et configuration des partages SMB/NFS avec gestion fine des permissions (ACLs).</li>
                <li><strong>Sécurité :</strong> Configuration d'un accès distant sécurisé via OpenVPN.</li>
                <li><strong>Résilience :</strong> Planification de snapshots réguliers pour la protection contre les ransomwares et la restauration rapide.</li>
            </ul>
        `,
  },
  flutter: {
    title: "Application Mobile",
    tech: "Flutter Dev",
    techClass: "project-border-green project-bg-green",
    titleClass: "green",
    desc: "Développement d'une application frontend interactive multiplateforme.",
    content: `
            <p>En complément de mon profil système et réseau, ce projet démontre ma capacité à comprendre et développer la couche applicative (Frontend).</p>
            <ul>
                <li><strong>Onboarding :</strong> Création d'une expérience utilisateur (UX) fluide lors du premier lancement de l'application.</li>
                <li><strong>Sécurité :</strong> Mise en place d'un système d'authentification robuste avec chiffrement des données de connexion.</li>
                <li><strong>Interface :</strong> Navigation intuitive, interaction dynamique des composants, et adaptation responsive de l'UI (User Interface).</li>
            </ul>
        `,
  },
  aws_devops: {
    title: "Déploiement Cloud Automatisé & CI/CD",
    tech: "AWS & DevOps (IaC)",
    techClass: "project-border-blue project-bg-blue",
    titleClass: "blue",
    desc: "Automatisation complète du déploiement d'une infrastructure Cloud AWS sécurisée par chaîne CI/CD.",
    content: `
            <p>Projet d'ingénierie DevOps visant à reproduire un workflow d'entreprise complet : du code source à une infrastructure fonctionnelle et sécurisée en production.</p>
            <ul>
                <li><strong>Infrastructure as Code (IaC) :</strong> Provisionnement automatisé de l'infrastructure Cloud AWS (VPC, sous-réseaux, passerelles, EC2) avec <strong>Terraform</strong>.</li>
                <li><strong>Audit & Sécurité Préventive :</strong> Analyse statique de conformité et détection automatisée des failles de sécurité dans le code IaC grâce à <strong>Checkov</strong>.</li>
                <li><strong>Gestion de Configuration :</strong> Configuration et durcissement automatisés des serveurs distants via des playbooks <strong>Ansible</strong>.</li>
                <li><strong>Déploiement Web :</strong> Installation et mise en service sans intervention manuelle d'un serveur Web Apache sur EC2.</li>
                <li><strong>Assurance Qualité & Pipeline CI/CD :</strong> Tests automatiques post-déploiement et génération de rapports consolidés dans <strong>GitHub Actions</strong>.</li>
            </ul>
        `,
  },
};

// ==========================================================================
// Initialization
// ==========================================================================
initScrollAnimations();
initTypingEffect();
new TechBackground();

// Projects Modal Logic
(function initProjectModal() {
  const modal = document.getElementById("projectModal");
  const modalBody = document.getElementById("modalBody");
  const closeBtn = document.querySelector(".close-modal");
  const openBtns = document.querySelectorAll(".open-project-modal");

  if (!modal || openBtns.length === 0) return;

  openBtns.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      const projectId = btn.getAttribute("data-project");
      const data = projectDetails[projectId];

      if (data) {
        modalBody.innerHTML = `
                    <span class="project-date project-date-block ${data.techClass}">${data.tech}</span>
                    <h3 class="project-title ${data.titleClass}">${data.title}</h3>
                    <p style="font-weight: 600; font-size: 1.1rem; color: var(--neon-blue); margin-bottom: 1.5rem;">${data.desc}</p>
                    ${data.content}
                `;
        modal.classList.add("active");
        document.body.style.overflow = "hidden";
      }
    });
  });

  const closeModal = () => {
    modal.classList.remove("active");
    document.body.style.overflow = "";
  };

  if (closeBtn) closeBtn.addEventListener("click", closeModal);

  // Close on outside click
  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      closeModal();
    }
  });

  // Close on escape key
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("active")) {
      closeModal();
    }
  });
})();
