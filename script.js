// ========== Gestion de la langue FR/EN ==========
let currentLang = 'fr';

const langToggle = document.querySelector('.lang-toggle');
const langText = document.querySelector('.lang-toggle__text');
const langFlag = document.querySelector('.lang-toggle__flag');

const translations = {
  fr: { flag: '🇫🇷', code: 'FR' },
  en: { flag: '🇬🇧', code: 'EN' }
};

function switchLanguage() {
  currentLang = currentLang === 'fr' ? 'en' : 'fr';
  
  langFlag.textContent = translations[currentLang].flag;
  langText.textContent = translations[currentLang].code;
  
  document.querySelectorAll('[data-fr]').forEach((el) => {
    const key = currentLang === 'fr' ? 'data-fr' : 'data-en';
    el.textContent = el.getAttribute(key);
  });
  
  document.documentElement.lang = currentLang;
}

if (langToggle) {
  langToggle.addEventListener('click', switchLanguage);
}

// ========== Gestion du menu mobile ==========
const navToggle = document.querySelector('.nav__toggle');
const navLinks = document.querySelector('.nav__links');

if (navToggle) {
  navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });
}

if (navLinks) {
  navLinks.addEventListener('click', (event) => {
    if (event.target.classList.contains('nav__link')) {
      navLinks.classList.remove('open');
    }
  });
}

// ========== Scroll reveal avec IntersectionObserver ==========
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  },
  { threshold: 0.16, rootMargin: '0px 0px -50px 0px' }
);

document.querySelectorAll('.reveal').forEach((section) => observer.observe(section));

// ========== Navigation active link ==========
const sections = document.querySelectorAll('section');
const navItems = document.querySelectorAll('.nav__link');

const setActiveLink = () => {
  let activeId = 'home';
  const scrollPos = window.scrollY + window.innerHeight * 0.35;
  
  sections.forEach((sec) => {
    const top = sec.offsetTop;
    const height = sec.offsetHeight;
    if (scrollPos >= top && scrollPos < top + height) {
      activeId = sec.id;
    }
  });
  
  navItems.forEach((link) => {
    link.classList.toggle('active', link.getAttribute('href') === `#${activeId}`);
  });
};

// ========== Compteurs animés ==========
function animateCounter(element) {
  const target = parseInt(element.getAttribute('data-target'));
  const duration = 2000;
  const increment = target / (duration / 16);
  let current = 0;
  
  const updateCounter = () => {
    current += increment;
    if (current < target) {
      element.textContent = Math.floor(current);
      requestAnimationFrame(updateCounter);
    } else {
      element.textContent = target;
    }
  };
  
  updateCounter();
}

const statsObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const counters = entry.target.querySelectorAll('.stat-number');
        counters.forEach((counter) => animateCounter(counter));
        statsObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.5 }
);

const statsSection = document.querySelector('.hero__stats');
if (statsSection) {
  statsObserver.observe(statsSection);
}

// ========== Bouton scroll to top ==========
const scrollTopBtn = document.getElementById('scrollTop');

function toggleScrollTopBtn() {
  if (window.scrollY > 500) {
    scrollTopBtn.classList.add('visible');
  } else {
    scrollTopBtn.classList.remove('visible');
  }
}

if (scrollTopBtn) {
  scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// ========== Formulaire de contact ==========
const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');

if (contactForm) {
  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const formData = new FormData(contactForm);
    const data = Object.fromEntries(formData.entries());
    
    const submitBtn = contactForm.querySelector('.btn-submit');
    const originalText = submitBtn.innerHTML;
    
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Envoi...';
    
    // Simulation d'envoi (remplacer par votre endpoint réel)
    setTimeout(() => {
      formStatus.className = 'form-status success';
      formStatus.textContent = currentLang === 'fr' 
        ? '✓ Message envoyé avec succès ! Je vous répondrai sous 24h.'
        : '✓ Message sent successfully! I will respond within 24h.';
      
      contactForm.reset();
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalText;
      
      setTimeout(() => {
        formStatus.style.display = 'none';
      }, 5000);
    }, 1500);
    
    // Pour un envoi réel, utilisez:
    /*
    try {
      const response = await fetch('YOUR_ENDPOINT', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      
      if (response.ok) {
        formStatus.className = 'form-status success';
        formStatus.textContent = '✓ Message envoyé !';
        contactForm.reset();
      } else {
        throw new Error('Erreur réseau');
      }
    } catch (error) {
      formStatus.className = 'form-status error';
      formStatus.textContent = '✗ Erreur. Réessayez ou contactez-moi par email.';
    } finally {
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalText;
    }
    */
  });
}

// ========== Event listeners optimisés ==========
let scrollTimeout;
window.addEventListener('scroll', () => {
  if (scrollTimeout) clearTimeout(scrollTimeout);
  scrollTimeout = setTimeout(() => {
    setActiveLink();
    toggleScrollTopBtn();
  }, 10);
}, { passive: true });

window.addEventListener('load', () => {
  setActiveLink();
  toggleScrollTopBtn();
});

// ========== Smooth scroll pour ancres ==========
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const href = this.getAttribute('href');
    if (href !== '#' && href.length > 1) {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        const offsetTop = target.offsetTop - 80;
        window.scrollTo({ top: offsetTop, behavior: 'smooth' });
      }
    }
  });
});

// ========== Chatbot Intelligence ==========
const chatbotKnowledge = {
  intro: {
    fr: "Bonjour ! Je suis Ahmed Mangach, étudiant en Master 2 Data Analytics & Intelligence Artificielle à l'Université Ibn Zohr, Agadir. Je suis basé au Maroc et recherche activement un stage de fin d'études en Data Science et IA. N'hésitez pas à me poser des questions sur mes compétences, projets ou expériences !",
    en: "Hello! I'm Ahmed Mangach, Master's student in Data Analytics & Artificial Intelligence at Ibn Zohr University, Agadir. I'm based in Morocco and actively seeking a final-year internship in Data Science and AI. Feel free to ask me about my skills, projects or experiences!"
  },
  skills: {
    fr: "Mes compétences techniques :\n\n💻 **Langages** : Python (avancé), R, MATLAB, C, JavaScript\n\n🤖 **ML/DL** : TensorFlow, Keras, PyTorch, Scikit-learn, OpenCV, NLTK\n\n📊 **Data Science** : Pandas, NumPy, Matplotlib, Seaborn, Plotly, Jupyter\n\n🌐 **Web** : HTML, CSS, JavaScript, Flask, Django, Bootstrap\n\n💾 **Bases de données** : MySQL, Oracle, SQL, MongoDB\n\n⚙️ **Systèmes** : Windows Server, Linux, LDAP, Apache, Docker\n\n🔧 **Outils** : Git, GitHub, VS Code, Power BI, Tableau",
    en: "My technical skills:\n\n💻 **Languages**: Python (advanced), R, MATLAB, C, JavaScript\n\n🤖 **ML/DL**: TensorFlow, Keras, PyTorch, Scikit-learn, OpenCV, NLTK\n\n📊 **Data Science**: Pandas, NumPy, Matplotlib, Seaborn, Plotly, Jupyter\n\n🌐 **Web**: HTML, CSS, JavaScript, Flask, Django, Bootstrap\n\n💾 **Databases**: MySQL, Oracle, SQL, MongoDB\n\n⚙️ **Systems**: Windows Server, Linux, LDAP, Apache, Docker\n\n🔧 **Tools**: Git, GitHub, VS Code, Power BI, Tableau"
  },
  projects: {
    fr: "Mes principaux projets :\n\n🐍 **Snake avec Deep RL** : Agent PyTorch + OpenAI Gym, 95% de réussite après 10k épisodes, amélioration décision +50%\n\n⚽ **Détection Football YOLOv8** : Vision temps réel, 92% précision sur 10k+ images, -30% faux positifs\n\n🌾 **IoT Agriculture** : Monitoring réservoirs avec Raspberry Pi, réduction gaspillage eau -25%\n\n🔒 **Port Scan Detection ML** : Détection scans réseau, 98% accuracy sur 50k logs\n\n💬 **Sentiment Analysis Reddit** : Pipeline Spark Big Data, 1M+ posts/jour, 85% précision\n\n🌐 **Traduction EN-FR** : NMT TensorFlow, BLEU 0.75, +20% vs baseline",
    en: "My main projects:\n\n🐍 **Snake with Deep RL**: PyTorch agent + OpenAI Gym, 95% win rate after 10k episodes, +50% decision improvement\n\n⚽ **Football Detection YOLOv8**: Real-time vision, 92% accuracy on 10k+ images, -30% false positives\n\n🌾 **IoT Agriculture**: Reservoir monitoring with Raspberry Pi, -25% water waste reduction\n\n🔒 **Port Scan Detection ML**: Network scan detection, 98% accuracy on 50k logs\n\n💬 **Reddit Sentiment Analysis**: Spark Big Data pipeline, 1M+ posts/day, 85% accuracy\n\n🌐 **EN-FR Translation**: NMT TensorFlow, BLEU 0.75, +20% vs baseline"
  },
  qualities: {
    fr: "Mes forces et qualités :\n\n🎯 **Excellence académique** : GPA 3.8/4.0 (Master), 3.7/4.0 (Licence), Top 10% de promotion\n\n🏆 **Esprit compétitif** : 2ème place AI Innovation Challenge 2024, bourse au mérite\n\n💡 **Passion innovation** : 6+ projets ML/CV/Big Data, veille techno constante\n\n📚 **Apprentissage continu** : Certif Power BI (en cours), MATLAB, Google Analytics (planifiée)\n\n🤝 **Collaboration** : Expérience équipe IT lors de stages réseau\n\n🔧 **Pragmatisme** : Résultats concrets (40% vulnérabilités, +25% uptime)\n\n🌍 **Multilinguisme** : Arabe (natif), Français (pro), Anglais (TOEIC 750)",
    en: "My strengths and qualities:\n\n🎯 **Academic Excellence**: GPA 3.8/4.0 (Master's), 3.7/4.0 (License), Top 10% of class\n\n🏆 **Competitive Spirit**: 2nd place AI Innovation Challenge 2024, merit scholarship\n\n💡 **Innovation Passion**: 6+ ML/CV/Big Data projects, constant tech watch\n\n📚 **Continuous Learning**: Power BI cert (ongoing), MATLAB, Google Analytics (planned)\n\n🤝 **Collaboration**: IT team experience during network internships\n\n🔧 **Pragmatism**: Concrete results (40% vulnerabilities, +25% uptime)\n\n🌍 **Multilingual**: Arabic (native), French (pro), English (TOEIC 750)"
  },
  experience: {
    fr: "Mon parcours :\n\n🎓 **Formation** :\n• Master Data Analytics & IA, Ibn Zohr Agadir (2024-26) - GPA 3.8\n• Licence Pro Informatique, El Jadida (2021-23) - GPA 3.7\n• BTS Systèmes & Réseaux, Essaouira (2019-21)\n\n💼 **Stages** :\n• Sécurité Fortigate @ MPE Technologie, Casablanca (Avr-Mai 2024) : Architecture sécurité complète, -40% vulnérabilités\n• Firewall IPCOP @ Trust Tech, Marrakech (Mai-Juin 2023) : Infrastructure congrès 500+, fibre optique, +25% uptime\n\n📍 **Localisation** : Maroc • Disponible remote/hybride\n📧 **Contact** : mangachahmed@gmail.com • +212 661 20 47 97",
    en: "My background:\n\n🎓 **Education**:\n• Master's Data Analytics & AI, Ibn Zohr Agadir (2024-26) - GPA 3.8\n• Pro License CS, El Jadida (2021-23) - GPA 3.7\n• BTS Computer Systems & Networks, Essaouira (2019-21)\n\n💼 **Internships**:\n• Fortigate Security @ MPE Technologie, Casablanca (Apr-May 2024): Complete security architecture, -40% vulnerabilities\n• IPCOP Firewall @ Trust Tech, Marrakech (May-Jun 2023): Congress infrastructure 500+, fiber optic, +25% uptime\n\n📍 **Location**: Morocco • Available remote/hybrid\n📧 **Contact**: mangachahmed@gmail.com • +212 661 20 47 97"
  },
  contact: {
    fr: "Vous pouvez me contacter directement :\n\n📧 **Email** : mangachahmed@gmail.com\n📱 **Téléphone** : +212 661 20 47 97\n💼 **LinkedIn** : linkedin.com/in/ahmed-mangach\n💻 **GitHub** : github.com/ahmedmangach\n📍 **Localisation** : Maroc\n\nJe suis disponible pour un stage de fin d'études en Data Science / IA et réponds généralement sous 24h !",
    en: "You can contact me directly:\n\n📧 **Email**: mangachahmed@gmail.com\n📱 **Phone**: +212 661 20 47 97\n💼 **LinkedIn**: linkedin.com/in/ahmed-mangach\n💻 **GitHub**: github.com/ahmedmangach\n📍 **Location**: Morocco\n\nI'm available for a final-year internship in Data Science / AI and usually respond within 24h!"
  },
  default: {
    fr: "Désolé, je ne peux répondre qu'aux questions sur **moi** (Ahmed Mangach), mes **compétences**, **projets**, **expériences** et **qualités professionnelles**.\n\nQuelques suggestions :\n• Qui es-tu ?\n• Quelles sont tes compétences ?\n• Quels projets as-tu réalisés ?\n• Quelle est ton expérience ?\n• Comment te contacter ?",
    en: "Sorry, I can only answer questions about **me** (Ahmed Mangach), my **skills**, **projects**, **experience** and **professional qualities**.\n\nSome suggestions:\n• Who are you?\n• What are your skills?\n• What projects have you done?\n• What is your experience?\n• How to contact you?"
  }
};

function analyzeQuestion(question) {
  const q = question.toLowerCase();
  
  if (q.match(/qui|toi|tu es|présent|about you|who/i)) {
    return 'intro';
  }
  if (q.match(/contact|email|téléphone|phone|linkedin|github|joindre|appel/i)) {
    return 'contact';
  }
  if (q.match(/compétence|skill|technologie|outil|langage|framework|stack|maîtrise|sais faire/i)) {
    return 'skills';
  }
  if (q.match(/projet|réalisé|fait|développé|créé|travail|portfolio|travaux/i)) {
    return 'projects';
  }
  if (q.match(/qualité|force|atout|point fort|caractéristique|valeur|strength/i)) {
    return 'qualities';
  }
  if (q.match(/expérience|parcours|formation|étude|stage|diplôme|cursus|academic|background/i)) {
    return 'experience';
  }
  
  return 'default';
}

const chatbotToggle = document.getElementById('chatbotToggle');
const chatbotContainer = document.getElementById('chatbotContainer');
const chatbotClose = document.getElementById('chatbotClose');
const chatbotMessages = document.getElementById('chatbotMessages');
const chatbotInput = document.getElementById('chatbotInput');
const chatbotSend = document.getElementById('chatbotSend');
const quickReplies = document.querySelectorAll('.quick-reply');

function toggleChatbot() {
  chatbotContainer.classList.toggle('active');
  chatbotToggle.classList.toggle('hidden');
  if (chatbotContainer.classList.contains('active')) {
    chatbotInput.focus();
  }
}

function addMessage(text, isUser = false) {
  const messageDiv = document.createElement('div');
  messageDiv.className = `message ${isUser ? 'user-message' : 'bot-message'}`;
  
  const contentDiv = document.createElement('div');
  contentDiv.className = 'message-content';
  contentDiv.innerHTML = `<p>${text.replace(/\n/g, '<br>')}</p>`;
  
  messageDiv.appendChild(contentDiv);
  chatbotMessages.appendChild(messageDiv);
  chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
}

function showTypingIndicator() {
  const typing = document.createElement('div');
  typing.className = 'message bot-message typing-indicator';
  typing.innerHTML = '<span></span><span></span><span></span>';
  chatbotMessages.appendChild(typing);
  chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
  return typing;
}

function handleQuestion(question) {
  if (!question.trim()) return;
  
  addMessage(question, true);
  chatbotInput.value = '';
  
  const typing = showTypingIndicator();
  
  setTimeout(() => {
    typing.remove();
    const topic = analyzeQuestion(question);
    const response = chatbotKnowledge[topic][currentLang];
    addMessage(response);
  }, 800);
}

if (chatbotToggle) {
  chatbotToggle.addEventListener('click', toggleChatbot);
}

if (chatbotClose) {
  chatbotClose.addEventListener('click', toggleChatbot);
}

if (chatbotSend) {
  chatbotSend.addEventListener('click', () => {
    handleQuestion(chatbotInput.value);
  });
}

if (chatbotInput) {
  chatbotInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      handleQuestion(chatbotInput.value);
    }
  });
}

quickReplies.forEach(button => {
  button.addEventListener('click', () => {
    const topic = button.getAttribute('data-question');
    const question = button.textContent;
    addMessage(question, true);
    
    const typing = showTypingIndicator();
    setTimeout(() => {
      typing.remove();
      const response = chatbotKnowledge[topic][currentLang];
      addMessage(response);
    }, 600);
  });
});
