const counters = document.querySelectorAll(".number");
const speed = 100; 

const startCounter = (counter) => {
  const updateCount = () => {
    const target = +counter.getAttribute("data-target");
    const count = +counter.innerText;
    const increment = Math.ceil(target / speed);

    if (count < target) {
      counter.innerText = count + increment;
      setTimeout(updateCount, 20);
    } else {
      counter.innerText = target;
    }
  };
  updateCount();
};


const observer = new IntersectionObserver((entries, obs) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      startCounter(entry.target);
      obs.unobserve(entry.target); 
    }
  });
}, { threshold: 0.5 });

counters.forEach(counter => {
  observer.observe(counter);
});






// تأثير تغيير اللون عند Hover
document.querySelectorAll('.goal-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.background = 'linear-gradient(135deg, #e0f7fa, #ffffff)';
    });

    card.addEventListener('mouseleave', () => {
        card.style.background = 'rgba(255, 255, 255, 0.85)';
    });
});




        // JavaScript optionnel pour améliorer l'expérience
        document.addEventListener('DOMContentLoaded', function() {
            // Dupliquer les images pour un défilement plus fluide
            const rows = document.querySelectorAll('.image-row');
            
            rows.forEach(row => {
                // Cloner les éléments enfants
                const items = row.querySelectorAll('.image-item');
                items.forEach(item => {
                    const clone = item.cloneNode(true);
                    row.appendChild(clone);
                });
            });
            
            // Pause l'animation au survol
            const imageRows = document.querySelectorAll('.image-row');
            imageRows.forEach(row => {
                row.addEventListener('mouseenter', () => {
                    row.style.animationPlayState = 'paused';
                });
                
                row.addEventListener('mouseleave', () => {
                    row.style.animationPlayState = 'running';
                });
            });
        });









        document.addEventListener('DOMContentLoaded', function() {
    // Système d'étoiles
    const stars = document.querySelectorAll('.star');
    let currentRating = 0;
    
    stars.forEach(star => {
        star.addEventListener('click', function() {
            const value = parseInt(this.getAttribute('data-value'));
            currentRating = value;
            
            stars.forEach(s => {
                s.classList.remove('active');
                if (parseInt(s.getAttribute('data-value')) <= value) {
                    s.classList.add('active');
                }
            });
        });
    });

    // Gestion du formulaire
    const feedbackForm = document.getElementById('feedbackForm');
    const reviewsList = document.getElementById('reviewsList');
    const showMoreBtn = document.getElementById('showMoreBtn');
    let showingAll = false;
    const maxVisibleReviews = 3;
    
    feedbackForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const name = document.getElementById('customerName').value || 'Client anonyme';
        const text = document.getElementById('feedbackText').value;
        const currentDate = new Date().toLocaleDateString('fr-FR');
        
        if (!text) {
            showAlert('Veuillez saisir votre commentaire', 'error');
            return;
        }
        
        if (currentRating === 0) {
            showAlert('Veuillez sélectionner une note', 'error');
            return;
        }
        
        addReview(name, currentRating, text, currentDate);
        feedbackForm.reset();
        stars.forEach(s => s.classList.remove('active'));
        currentRating = 0;
        showAlert('Merci pour votre évaluation !', 'success');
    });
    
    function addReview(name, rating, text, date) {
        const reviewItem = document.createElement('div');
        reviewItem.className = 'review-item featured';
        
        let starsHtml = '';
        for (let i = 1; i <= 5; i++) {
            starsHtml += i <= rating ? '★' : '☆';
        }
        
        reviewItem.innerHTML = `
            <div class="review-header">
                <div class="review-rating">${starsHtml}</div>
                <div class="review-date">${date}</div>
            </div>
            <p class="review-text">${text}</p>
            <div class="review-author">- ${name}</div>
        `;
        
        reviewsList.prepend(reviewItem);
        initReviews();
    }
    
    // Gestion de l'affichage des avis
    function initReviews() {
        const allReviews = document.querySelectorAll('.review-item');
        
        if (allReviews.length > maxVisibleReviews) {
            allReviews.forEach((review, index) => {
                if (index >= maxVisibleReviews) {
                    review.classList.add('hidden');
                }
            });
            showMoreBtn.style.display = 'flex';
        } else {
            showMoreBtn.style.display = 'none';
        }
    }
    
    // Bouton "Voir plus d'avis"
    showMoreBtn.addEventListener('click', function() {
        const hiddenReviews = document.querySelectorAll('.review-item.hidden');
        
        hiddenReviews.forEach(review => {
            review.classList.remove('hidden');
        });
        
        showMoreBtn.style.display = 'none';
    });
    
    // Fonction d'alerte stylisée
    function showAlert(message, type) {
        const alert = document.createElement('div');
        alert.className = `alert ${type}`;
        alert.textContent = message;
        document.body.appendChild(alert);
        
        setTimeout(() => {
            alert.classList.add('fade-out');
            setTimeout(() => alert.remove(), 500);
        }, 3000);
    }
    
    // Initialisation
    initReviews();
});






        



