// Fonction de recherche avancée
function performSearch() {
    const searchInput = document.getElementById('searchInput');
    const searchTerm = searchInput.value.toLowerCase().trim();
    const classes = document.querySelectorAll('.list');
    
    let hasResults = false;

    classes.forEach(classElement => {
        const searchData = classElement.getAttribute('data-search').toLowerCase();
        const className = classElement.querySelector('h2').textContent.toLowerCase();
        
        if (searchTerm === '' || searchData.includes(searchTerm) || className.includes(searchTerm)) {
            classElement.classList.remove('filtered-out');
            classElement.style.display = 'block';
            hasResults = true;
        } else {
            classElement.classList.add('filtered-out');
            classElement.style.display = 'none';
        }
    });

    // Animation des résultats
    animateSearchResults();
}

// Recherche en temps réel
document.addEventListener('DOMContentLoaded', function() {
    const searchInput = document.getElementById('searchInput');
    
    searchInput.addEventListener('input', function() {
        performSearch();
    });
    
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            performSearch();
        }
    });
});

// Animation des résultats de recherche
function animateSearchResults() {
    const visibleClasses = document.querySelectorAll('.list:not(.filtered-out)');
    
    visibleClasses.forEach((classElement, index) => {
        classElement.style.animation = 'none';
        setTimeout(() => {
            classElement.style.animation = `fadeInUp 0.5s ease ${index * 0.1}s both`;
        }, 10);
    });
}

// Fonctions pour afficher les stagiaires et résultats (à compléter)
function showTrainees(className) {
    console.log(`Affichage des stagiaires pour: ${className}`);
    // Implémentation réelle à ajouter ici
    alert(`Liste des stagiaires - ${className}\n\nCette fonctionnalité sera implémentée prochainement.`);
}

function showResults(className) {
    console.log(`Affichage des résultats pour: ${className}`);
    // Implémentation réelle à ajouter ici
    alert(`Résultats de fin d'année - ${className}\n\nCette fonctionnalité sera implémentée prochainement.`);
}

// Animation au chargement de la page
document.addEventListener('DOMContentLoaded', function() {
    console.log("Début du chargement de la plateforme");
    
    // Animation d'entrée des éléments
    const classes = document.querySelectorAll('.list');
    classes.forEach((classElement, index) => {
        classElement.style.animation = `fadeInUp 0.6s ease ${index * 0.1}s both`;
    });

    // Simulation de tâche asynchrone
    setTimeout(() => {
        console.log("Interface complètement chargée et interactive");
    }, 1000);
});

// Ajout des styles d'animation
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(style);

// Gestion responsive du menu
document.getElementById('menu-icon')?.addEventListener('click', function() {
    const navbar = document.querySelector('.navbar');
    navbar.style.display = navbar.style.display === 'flex' ? 'none' : 'flex';
});
