// Données des articles (simulées)
const articlesData = [
    {
        id: 1,
        title: "Journée Portes Ouvertes 2024",
        excerpt: "Venez découvrir nos formations et rencontrer notre équipe pédagogique lors de notre journée portes ouvertes annuelle.",
        image: "PHOTOS ET RN/0e9b4c81-649b-477d-8d28-aaa8835257dd.webp",
        category: "evenements",
        label: "blue",
        date: "15 Mar, 2024",
        views: 245,
        tags: ["portes ouvertes", "orientation", "formation"]
    },
    {
        id: 2,
        title: "Nouveau Programme en Développement Digital",
        excerpt: "Lancement de notre nouveau programme spécialisé en développement web et mobile pour la rentrée 2024.",
        image: "PHOTOS ET RN/digital-program.jpg",
        category: "education",
        label: "green",
        date: "10 Mar, 2024",
        views: 189,
        tags: ["formation", "digital", "développement"]
    },
    {
        id: 3,
        title: "Compétition Robotique Inter-ISTA",
        excerpt: "Nos étudiants brillent lors de la compétition nationale de robotique organisée à Casablanca.",
        image: "PHOTOS ET RN/robotics-competition.jpg",
        category: "activites",
        label: "orange",
        date: "05 Mar, 2024",
        views: 312,
        tags: ["robotique", "compétition", "étudiants"]
    },
    {
        id: 4,
        title: "Atelier sur l'Intelligence Artificielle",
        excerpt: "Un atelier pratique sur les applications de l'IA dans l'industrie, animé par des experts du secteur.",
        image: "PHOTOS ET RN/ai-workshop.jpg",
        category: "activites",
        label: "purple",
        date: "28 Fév, 2024",
        views: 167,
        tags: ["IA", "atelier", "technologie"]
    },
    {
        id: 5,
        title: "Partenariat avec les Entreprises Locales",
        excerpt: "Signature de nouveaux partenariats stratégiques avec des entreprises leaders pour l'insertion professionnelle.",
        image: "PHOTOS ET RN/partnership.jpg",
        category: "actualites",
        label: "red",
        date: "20 Fév, 2024",
        views: 203,
        tags: ["partenariat", "emploi", "entreprise"]
    },
    {
        id: 6,
        title: "Semaine de la Culture et des Arts",
        excerpt: "Une semaine dédiée à l'expression artistique et culturelle avec des ateliers, expositions et spectacles.",
        image: "PHOTOS ET RN/culture-week.jpg",
        category: "activites",
        label: "blue",
        date: "15 Fév, 2024",
        views: 278,
        tags: ["culture", "arts", "étudiants"]
    },
    {
        id: 7,
        title: "Nouveaux Équipements Pédagogiques",
        excerpt: "Modernisation de nos laboratoires avec l'acquisition de nouveaux équipements high-tech.",
        image: "PHOTOS ET RN/equipment.jpg",
        category: "education",
        label: "green",
        date: "08 Fév, 2024",
        views: 134,
        tags: ["équipement", "laboratoire", "innovation"]
    },
    {
        id: 8,
        title: "Forum de l'Emploi et des Stages",
        excerpt: "Opportunités de stages et d'emploi avec nos entreprises partenaires lors de notre forum annuel.",
        image: "PHOTOS ET RN/job-forum.jpg",
        category: "evenements",
        label: "orange",
        date: "01 Fév, 2024",
        views: 421,
        tags: ["emploi", "stage", "forum"]
    },
    {
        id: 9,
        title: "Projet Environnemental des Étudiants",
        excerpt: "Initiatives écologiques menées par nos étudiants pour un campus plus durable et respectueux de l'environnement.",
        image: "PHOTOS ET RN/environment-project.jpg",
        category: "activites",
        label: "green",
        date: "25 Jan, 2024",
        views: 156,
        tags: ["environnement", "durabilité", "étudiants"]
    }
];

// Variables globales
let currentFilter = 'all';
let currentSearchTerm = '';
let displayedArticles = 6;
let allArticles = [];

// Initialisation
document.addEventListener('DOMContentLoaded', function() {
    console.log("News Page Loaded Successfully");
    initializeNewsPage();
    setupEventListeners();
});

// Initialisation de la page
function initializeNewsPage() {
    allArticles = [...articlesData];
    renderArticles();
    initializeSearch();
    initializeFilters();
}

// Configuration des écouteurs d'événements
function setupEventListeners() {
    // Menu responsive
    document.getElementById('menu-icon')?.addEventListener('click', function() {
        const navbar = document.querySelector('.navbar');
        const isVisible = navbar.style.display === 'flex';
        navbar.style.display = isVisible ? 'none' : 'flex';
    });

    // Recherche avec Enter
    document.getElementById('newsSearchInput').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            performNewsSearch();
        }
    });
}

// Initialisation de la recherche
function initializeSearch() {
    const searchInput = document.getElementById('newsSearchInput');
    
    searchInput.addEventListener('input', function() {
        currentSearchTerm = this.value.toLowerCase().trim();
        performNewsSearch();
    });
}

// Initialisation des filtres
function initializeFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Retirer la classe active de tous les boutons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Ajouter la classe active au bouton cliqué
            this.classList.add('active');
            
            currentFilter = this.getAttribute('data-filter');
            performNewsSearch();
        });
    });
}

// Fonction de recherche principale
function performNewsSearch() {
    const searchTerm = currentSearchTerm;
    const filter = currentFilter;
    
    let filteredArticles = allArticles;

    // Appliquer le filtre de catégorie
    if (filter !== 'all') {
        filteredArticles = filteredArticles.filter(article => 
            article.category === filter
        );
    }

    // Appliquer la recherche textuelle
    if (searchTerm !== '') {
        filteredArticles = filteredArticles.filter(article => {
            const searchableText = `
                ${article.title} 
                ${article.excerpt} 
                ${article.tags.join(' ')}
            `.toLowerCase();
            
            return searchableText.includes(searchTerm);
        });
    }

    // Mettre à jour l'affichage
    updateSearchResults(filteredArticles, searchTerm);
    renderFilteredArticles(filteredArticles);
}

// Mise à jour des résultats de recherche
function updateSearchResults(filteredArticles, searchTerm) {
    const searchCount = document.getElementById('searchCount');
    const noResults = document.getElementById('noResults');
    
    if (searchTerm !== '' || currentFilter !== 'all') {
        searchCount.textContent = `${filteredArticles.length} article(s) trouvé(s)`;
        searchCount.style.display = 'block';
    } else {
        searchCount.style.display = 'none';
    }

    // Gestion des résultats non trouvés
    if (filteredArticles.length === 0) {
        noResults.classList.add('show');
    } else {
        noResults.classList.remove('show');
    }
}

// Rendu des articles filtrés
function renderFilteredArticles(articles) {
    const blogContainer = document.getElementById('blogContainer');
    blogContainer.innerHTML = '';
    
    const articlesToShow = articles.slice(0, displayedArticles);
    
    articlesToShow.forEach(article => {
        const articleElement = createArticleElement(article);
        blogContainer.appendChild(articleElement);
    });

    // Gérer le bouton "Charger plus"
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    if (articles.length <= displayedArticles) {
        loadMoreBtn.style.display = 'none';
    } else {
        loadMoreBtn.style.display = 'block';
    }
}

// Rendu initial des articles
function renderArticles() {
    const blogContainer = document.getElementById('blogContainer');
    blogContainer.innerHTML = '';
    
    const articlesToShow = allArticles.slice(0, displayedArticles);
    
    articlesToShow.forEach(article => {
        const articleElement = createArticleElement(article);
        blogContainer.appendChild(articleElement);
    });
}

// Création d'un élément article
function createArticleElement(article) {
    const articleDiv = document.createElement('div');
    articleDiv.className = 'blog-card';
    articleDiv.setAttribute('data-category', article.category);
    articleDiv.setAttribute('data-search', article.tags.join(' '));
    
    articleDiv.innerHTML = `
        <div class="blog-image">
            <img src="${article.image}" alt="${article.title}" onerror="this.src='PHOTOS ET RN/default-news.jpg'">
            <span class="blog-label ${article.label}">${getCategoryLabel(article.category)}</span>
        </div>
        <div class="blog-content">
            <h3 class="blog-title">${article.title}</h3>
            <p class="blog-excerpt">${article.excerpt}</p>
            <div class="blog-meta">
                <span class="blog-date">
                    <i class='bx bx-calendar'></i> ${article.date}
                </span>
                <span class="blog-views">
                    <i class='bx bx-show'></i> ${article.views}
                </span>
            </div>
        </div>
    `;
    
    // Ajouter l'événement de clic
    articleDiv.addEventListener('click', function() {
        openArticleModal(article);
    });
    
    return articleDiv;
}

// Obtenir le libellé de la catégorie
function getCategoryLabel(category) {
    const labels = {
        'actualites': 'ACTUALITÉS',
        'evenements': 'ÉVÉNEMENTS',
        'activites': 'ACTIVITÉS',
        'annonces': 'ANNONCES',
        'education': 'ÉDUCATION'
    };
    return labels[category] || 'ARTICLE';
}

// Charger plus d'articles
function loadMoreArticles() {
    displayedArticles += 3;
    
    if (currentSearchTerm !== '' || currentFilter !== 'all') {
        performNewsSearch();
    } else {
        renderArticles();
    }
    
    // Désactiver le bouton si tous les articles sont affichés
    const totalArticles = currentSearchTerm !== '' || currentFilter !== 'all' 
        ? allArticles.filter(article => {
            if (currentFilter !== 'all' && article.category !== currentFilter) return false;
            if (currentSearchTerm !== '') {
                const searchableText = `
                    ${article.title} 
                    ${article.excerpt} 
                    ${article.tags.join(' ')}
                `.toLowerCase();
                return searchableText.includes(currentSearchTerm);
            }
            return true;
        }).length
        : allArticles.length;
    
    if (displayedArticles >= totalArticles) {
        document.getElementById('loadMoreBtn').disabled = true;
        document.getElementById('loadMoreBtn').innerHTML = '<i class=\"bx bx-check\"></i> Tous les articles chargés';
    }
}

// Modal d'article (fonctionnalité avancée)
function openArticleModal(article) {
    // Créer le modal
    const modal = document.createElement('div');
    modal.className = 'article-modal';
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0,0,0,0.8);
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 10000;
        padding: 20px;
    `;
    
    modal.innerHTML = `
        <div class="modal-content" style="
            background: white;
            border-radius: 15px;
            max-width: 800px;
            width: 100%;
            max-height: 90vh;
            overflow-y: auto;
            position: relative;
        ">
            <button class="modal-close" onclick="this.parentElement.parentElement.remove()" style="
                position: absolute;
                top: 15px;
                right: 15px;
                background: #ff4757;
                color: white;
                border: none;
                width: 40px;
                height: 40px;
                border-radius: 50%;
                font-size: 20px;
                cursor: pointer;
                z-index: 10001;
            ">×</button>
            
            <img src="${article.image}" alt="${article.title}" style="
                width: 100%;
                height: 300px;
                object-fit: cover;
                border-radius: 15px 15px 0 0;
            " onerror="this.src='PHOTOS ET RN/default-news.jpg'">
            
            <div style="padding: 30px;">
                <span class="blog-label ${article.label}" style="margin-bottom: 15px; display: inline-block;">
                    ${getCategoryLabel(article.category)}
                </span>
                
                <h2 style="color: #333; margin-bottom: 20px; font-size: 1.8rem;">${article.title}</h2>
                
                <div style="display: flex; gap: 20px; margin-bottom: 25px; color: #666; font-size: 0.9rem;">
                    <span><i class='bx bx-calendar'></i> ${article.date}</span>
                    <span><i class='bx bx-show'></i> ${article.views} vues</span>
                </div>
                
                <p style="line-height: 1.8; color: #555; margin-bottom: 25px;">${article.excerpt}</p>
                
                <div style="background: #f8f9fa; padding: 20px; border-radius: 10px; margin-bottom: 25px;">
                    <h4 style="color: #333; margin-bottom: 10px;">Contenu détaillé de l'article:</h4>
                    <p style="line-height: 1.7; color: #666;">
                        Cet article présente en détail les informations concernant "${article.title}". 
                        Pour plus d'informations, n'hésitez pas à nous contacter ou à consulter 
                        régulièrement nos actualités.
                    </p>
                </div>
                
                <div style="display: flex; gap: 10px; flex-wrap: wrap;">
                    ${article.tags.map(tag => `
                        <span style="
                            background: #e9ecef;
                            padding: 5px 12px;
                            border-radius: 20px;
                            font-size: 0.8rem;
                            color: #666;
                        ">#${tag}</span>
                    `).join('')}
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Fermer le modal en cliquant à l'extérieur
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            modal.remove();
        }
    });
}

// Fonction de réinitialisation
function resetSearch() {
    document.getElementById('newsSearchInput').value = '';
    currentSearchTerm = '';
    currentFilter = 'all';
    
    // Réactiver tous les filtres
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.getAttribute('data-filter') === 'all') {
            btn.classList.add('active');
        }
    });
    
    performNewsSearch();
}

// Export des articles (fonctionnalité avancée)
function exportArticles() {
    const articlesToExport = currentSearchTerm !== '' || currentFilter !== 'all' 
        ? allArticles.filter(article => {
            if (currentFilter !== 'all' && article.category !== currentFilter) return false;
            if (currentSearchTerm !== '') {
                const searchableText = `
                    ${article.title} 
                    ${article.excerpt} 
                    ${article.tags.join(' ')}
                `.toLowerCase();
                return searchableText.includes(currentSearchTerm);
            }
            return true;
        })
        : allArticles;
    
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(articlesToExport, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `articles-ista-${new Date().toISOString().split('T')[0]}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    
    console.log("Articles exported successfully");
}

// Animation au défilement
function initializeScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animationPlayState = 'running';
            }
        });
    });

    document.querySelectorAll('.blog-card').forEach(card => {
        observer.observe(card);
    });
}

// Initialiser les animations au chargement
document.addEventListener('DOMContentLoaded', initializeScrollAnimations);