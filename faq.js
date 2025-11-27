// Configuration et initialisation
document.addEventListener('DOMContentLoaded', function() {
    console.log("FAQ Page Loaded Successfully");
    initializeFaqSearch();
    addFaqAnimations();
});

// Fonction de recherche FAQ avancée
function performFaqSearch() {
    const searchInput = document.getElementById('faqSearchInput');
    const searchTerm = searchInput.value.toLowerCase().trim();
    const faqItems = document.querySelectorAll('.faq-item');
    const searchCount = document.getElementById('searchCount');
    const noResults = document.getElementById('noResults');
    
    let visibleCount = 0;
    let hasExactMatch = false;

    faqItems.forEach(item => {
        const searchData = item.getAttribute('data-search').toLowerCase();
        const question = item.querySelector('.faq-question h3').textContent.toLowerCase();
        
        // Recherche avancée avec pondération
        const questionMatch = question.includes(searchTerm);
        const dataMatch = searchData.includes(searchTerm);
        const exactMatch = questionMatch || dataMatch;
        
        if (searchTerm === '' || exactMatch) {
            item.classList.remove('hidden');
            item.style.display = 'block';
            visibleCount++;
            
            // Ouvrir automatiquement les questions correspondantes
            if (exactMatch && !hasExactMatch) {
                const answer = item.querySelector('.faq-answer');
                if (answer.style.display !== 'block') {
                    toggleAnswer(item.querySelector('.faq-question'));
                }
                hasExactMatch = true;
            }
        } else {
            item.classList.add('hidden');
            item.style.display = 'none';
        }
    });

    // Mise à jour du compteur de résultats
    if (searchTerm !== '') {
        searchCount.textContent = `${visibleCount} question(s) trouvée(s) pour "${searchTerm}"`;
        searchCount.style.display = 'block';
    } else {
        searchCount.style.display = 'none';
    }

    // Gestion des résultats non trouvés
    if (visibleCount === 0 && searchTerm !== '') {
        noResults.classList.add('show');
    } else {
        noResults.classList.remove('show');
    }

    // Animation des résultats
    animateSearchResults();
}

// Recherche en temps réel
function initializeFaqSearch() {
    const searchInput = document.getElementById('faqSearchInput');
    
    searchInput.addEventListener('input', function() {
        performFaqSearch();
    });
    
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            performFaqSearch();
        }
    });
    
    // Effet de focus amélioré
    searchInput.addEventListener('focus', function() {
        this.parentElement.style.transform = 'scale(1.02)';
    });
    
    searchInput.addEventListener('blur', function() {
        this.parentElement.style.transform = 'scale(1)';
    });
}

// Fonction pour basculer l'affichage des réponses
function toggleAnswer(questionElement) {
    const faqItem = questionElement.parentElement;
    const answer = questionElement.nextElementSibling;
    const arrow = questionElement.querySelector('.arrow');
    
    // Fermer toutes les autres réponses
    if (!faqItem.classList.contains('active')) {
        document.querySelectorAll('.faq-item.active').forEach(item => {
            item.classList.remove('active');
            item.querySelector('.faq-answer').style.display = 'none';
            item.querySelector('.arrow').style.transform = 'rotate(0deg)';
        });
    }
    
    // Basculer l'état actuel
    faqItem.classList.toggle('active');
    
    if (answer.style.display === 'block') {
        answer.style.display = 'none';
        arrow.style.transform = 'rotate(0deg)';
        arrow.style.color = 'var(--primary-color)';
    } else {
        answer.style.display = 'block';
        arrow.style.transform = 'rotate(180deg)';
        arrow.style.color = 'var(--accent-color)';
        
        // Animation d'apparition
        answer.style.animation = 'answerSlide 0.3s ease';
    }
}

// Animation des résultats de recherche
function animateSearchResults() {
    const visibleItems = document.querySelectorAll('.faq-item:not(.hidden)');
    
    visibleItems.forEach((item, index) => {
        item.style.animation = 'none';
        setTimeout(() => {
            item.style.animation = `fadeInUp 0.5s ease ${index * 0.1}s both`;
        }, 10);
    });
}

// Animations supplémentaires pour les éléments FAQ
function addFaqAnimations() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    // Animation d'entrée initiale
    faqItems.forEach((item, index) => {
        item.style.animationDelay = `${index * 0.1}s`;
    });
    
    // Effet de hover amélioré
    faqItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px) scale(1.02)';
        });
        
        item.addEventListener('mouseleave', function() {
            if (!this.classList.contains('active')) {
                this.style.transform = 'translateY(0) scale(1)';
            }
        });
    });
}

// Fonction pour réinitialiser la recherche
function resetSearch() {
    const searchInput = document.getElementById('faqSearchInput');
    searchInput.value = '';
    performFaqSearch();
}

// Gestion du menu responsive
document.getElementById('menu-icon')?.addEventListener('click', function() {
    const navbar = document.querySelector('.navbar');
    const isVisible = navbar.style.display === 'flex';
    
    navbar.style.display = isVisible ? 'none' : 'flex';
    navbar.style.animation = isVisible ? 'slideOut 0.3s ease' : 'slideIn 0.3s ease';
});

// Ajout des styles d'animation dynamiques
const faqStyles = document.createElement('style');
faqStyles.textContent = `
    @keyframes slideIn {
        from {
            opacity: 0;
            transform: translateX(-100%);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }
    
    @keyframes slideOut {
        from {
            opacity: 1;
            transform: translateX(0);
        }
        to {
            opacity: 0;
            transform: translateX(-100%);
        }
    }
    
    .navbar {
        transition: all 0.3s ease;
    }
    
    @media (max-width: 768px) {
        .navbar {
            position: fixed;
            top: 100px;
            left: 0;
            right: 0;
            background: white;
            flex-direction: column;
            padding: 20px;
            box-shadow: 0 10px 30px rgba(0,0,0,0.1);
            display: none;
        }
    }
`;
document.head.appendChild(faqStyles);

// Fonction pour exporter les FAQ (fonctionnalité avancée)
function exportFaq() {
    const faqData = [];
    document.querySelectorAll('.faq-item').forEach(item => {
        const question = item.querySelector('.faq-question h3').textContent;
        const answer = item.querySelector('.faq-answer p').textContent;
        faqData.push({ question, answer });
    });
    
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(faqData, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", "faq-ista-roches-noires.json");
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    
    console.log("FAQ exported successfully");
}

// Initialisation des tooltips
function initializeTooltips() {
    const questions = document.querySelectorAll('.faq-question h3');
    questions.forEach(question => {
        question.title = "Cliquez pour voir la réponse";
    });
}

// Appel de l'initialisation des tooltips au chargement
document.addEventListener('DOMContentLoaded', initializeTooltips);