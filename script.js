// Movie Website JavaScript

// Wait for DOM to load
document.addEventListener('DOMContentLoaded', function() {
    initializeWebsite();
});

function initializeWebsite() {
    // Navigation
    setupNavigation();
    
    // Search functionality
    setupSearch();
    
    // Genre filtering
    setupGenreFilters();
    
    // Movie cards interaction
    setupMovieCards();
    
    // Smooth scrolling for navigation links
    setupSmoothScrolling();
    
    // Hero section animations
    animateHero();
}

// Navigation functionality
function setupNavigation() {
    const navLinks = document.querySelectorAll('.nav-links a');
    
    // Update active link on scroll
    window.addEventListener('scroll', function() {
        let current = '';
        const sections = document.querySelectorAll('section');
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });
    });
}

// Search functionality
function setupSearch() {
    const searchInput = document.getElementById('searchInput');
    const searchBtn = document.getElementById('searchBtn');
    const movieCards = document.querySelectorAll('.movie-card');
    
    function performSearch() {
        const searchTerm = searchInput.value.toLowerCase().trim();
        
        movieCards.forEach(card => {
            const movieTitle = card.querySelector('.movie-title').textContent.toLowerCase();
            const movieGenre = card.querySelector('.movie-genre').textContent.toLowerCase();
            
            if (movieTitle.includes(searchTerm) || movieGenre.includes(searchTerm)) {
                card.style.display = 'block';
                card.style.animation = 'fadeIn 0.5s ease-in';
            } else {
                card.style.display = 'none';
            }
        });
        
        // Show message if no results
        const visibleCards = Array.from(movieCards).filter(card => card.style.display !== 'none');
        const moviesGrid = document.getElementById('moviesGrid');
        let noResultsMsg = document.getElementById('noResultsMsg');
        
        if (visibleCards.length === 0 && searchTerm !== '') {
            if (!noResultsMsg) {
                noResultsMsg = document.createElement('p');
                noResultsMsg.id = 'noResultsMsg';
                noResultsMsg.style.gridColumn = '1 / -1';
                noResultsMsg.style.textAlign = 'center';
                noResultsMsg.style.fontSize = '1.5rem';
                noResultsMsg.style.color = '#999';
                noResultsMsg.style.padding = '2rem';
                noResultsMsg.textContent = 'No movies found. Try a different search.';
                moviesGrid.appendChild(noResultsMsg);
            }
        } else if (noResultsMsg) {
            noResultsMsg.remove();
        }
    }
    
    searchBtn.addEventListener('click', performSearch);
    
    searchInput.addEventListener('keyup', function(e) {
        if (e.key === 'Enter') {
            performSearch();
        }
    });
    
    // Real-time search
    searchInput.addEventListener('input', function() {
        if (searchInput.value === '') {
            movieCards.forEach(card => {
                card.style.display = 'block';
            });
            const noResultsMsg = document.getElementById('noResultsMsg');
            if (noResultsMsg) {
                noResultsMsg.remove();
            }
        }
    });
}

// Genre filtering
function setupGenreFilters() {
    const genreCards = document.querySelectorAll('.genre-card');
    const movieCards = document.querySelectorAll('.movie-card');
    
    genreCards.forEach(genre => {
        genre.addEventListener('click', function() {
            const filter = this.getAttribute('data-filter');
            
            // Scroll to movies section
            document.getElementById('movies').scrollIntoView({ behavior: 'smooth' });
            
            // Filter movies after a short delay
            setTimeout(() => {
                movieCards.forEach(card => {
                    const movieGenre = card.getAttribute('data-genre');
                    
                    if (filter === 'all' || movieGenre === filter) {
                        card.style.display = 'block';
                        card.style.animation = 'fadeIn 0.5s ease-in';
                    } else {
                        card.style.display = 'none';
                    }
                });
            }, 500);
            
            // Visual feedback
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 200);
        });
    });
}

// Movie cards interaction
function setupMovieCards() {
    const playButtons = document.querySelectorAll('.play-btn');
    const movieCards = document.querySelectorAll('.movie-card');
    
    playButtons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation();
            const movieCard = this.closest('.movie-card');
            const movieTitle = movieCard.querySelector('.movie-title').textContent;
            
            // Create modal effect
            showMovieModal(movieTitle);
        });
    });
    
    // Add click event to entire card
    movieCards.forEach(card => {
        card.addEventListener('click', function() {
            const movieTitle = this.querySelector('.movie-title').textContent;
            showMovieInfo(movieTitle);
        });
    });
}

// Show movie modal
function showMovieModal(movieTitle) {
    // Create modal overlay
    const modal = document.createElement('div');
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.9);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 2000;
        animation: fadeIn 0.3s ease-in;
    `;
    
    const modalContent = document.createElement('div');
    modalContent.style.cssText = `
        background: #1a1a1a;
        padding: 2rem;
        border-radius: 10px;
        max-width: 500px;
        text-align: center;
        box-shadow: 0 10px 40px rgba(229, 9, 20, 0.5);
    `;
    
    modalContent.innerHTML = `
        <h2 style="color: #e50914; margin-bottom: 1rem;">
            <i class="fas fa-play-circle"></i> Now Playing
        </h2>
        <h3 style="margin-bottom: 1.5rem;">${movieTitle}</h3>
        <p style="color: #999; margin-bottom: 2rem;">
            This is a demo. In a real application, the movie would start playing here.
        </p>
        <button id="closeModal" style="
            padding: 0.8rem 2rem;
            background: #e50914;
            border: none;
            border-radius: 5px;
            color: white;
            font-size: 1rem;
            cursor: pointer;
            transition: all 0.3s;
        ">Close</button>
    `;
    
    modal.appendChild(modalContent);
    document.body.appendChild(modal);
    
    // Close modal
    document.getElementById('closeModal').addEventListener('click', function() {
        modal.remove();
    });
    
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            modal.remove();
        }
    });
    
    // Add hover effect to close button
    const closeBtn = document.getElementById('closeModal');
    closeBtn.addEventListener('mouseenter', function() {
        this.style.background = '#b8070f';
        this.style.transform = 'scale(1.05)';
    });
    closeBtn.addEventListener('mouseleave', function() {
        this.style.background = '#e50914';
        this.style.transform = 'scale(1)';
    });
}

// Show movie info
function showMovieInfo(movieTitle) {
    console.log(`Showing info for: ${movieTitle}`);
    // This could be expanded to show detailed movie information
}

// Smooth scrolling for navigation
function setupSmoothScrolling() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({ 
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Hero section animations
function animateHero() {
    const heroButtons = document.querySelectorAll('.hero-buttons .btn');
    
    heroButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            if (this.classList.contains('btn-primary')) {
                // Scroll to movies section
                document.getElementById('movies').scrollIntoView({ behavior: 'smooth' });
            } else {
                // Show info modal
                showInfoModal();
            }
        });
    });
}

// Show info modal
function showInfoModal() {
    const modal = document.createElement('div');
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.9);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 2000;
        animation: fadeIn 0.3s ease-in;
    `;
    
    const modalContent = document.createElement('div');
    modalContent.style.cssText = `
        background: #1a1a1a;
        padding: 3rem;
        border-radius: 10px;
        max-width: 600px;
        text-align: center;
        box-shadow: 0 10px 40px rgba(229, 9, 20, 0.5);
    `;
    
    modalContent.innerHTML = `
        <h2 style="color: #e50914; margin-bottom: 1.5rem;">
            <i class="fas fa-info-circle"></i> About MovieFlix
        </h2>
        <p style="color: #ccc; line-height: 1.8; margin-bottom: 2rem;">
            Welcome to MovieFlix - your ultimate destination for discovering amazing movies. 
            Browse through our extensive collection of films across various genres, from action-packed 
            blockbusters to heartwarming dramas. Use the search feature to find your favorites or 
            explore by genre to discover something new!
        </p>
        <button id="closeInfoModal" style="
            padding: 0.8rem 2rem;
            background: #e50914;
            border: none;
            border-radius: 5px;
            color: white;
            font-size: 1rem;
            cursor: pointer;
            transition: all 0.3s;
        ">Got it!</button>
    `;
    
    modal.appendChild(modalContent);
    document.body.appendChild(modal);
    
    // Close modal
    document.getElementById('closeInfoModal').addEventListener('click', function() {
        modal.remove();
    });
    
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            modal.remove();
        }
    });
    
    // Add hover effect to close button
    const closeBtn = document.getElementById('closeInfoModal');
    closeBtn.addEventListener('mouseenter', function() {
        this.style.background = '#b8070f';
        this.style.transform = 'scale(1.05)';
    });
    closeBtn.addEventListener('mouseleave', function() {
        this.style.background = '#e50914';
        this.style.transform = 'scale(1)';
    });
}

// Trending cards interaction
const trendingCards = document.querySelectorAll('.trending-card');
trendingCards.forEach(card => {
    card.addEventListener('click', function() {
        const movieTitle = this.querySelector('h4').textContent;
        showMovieModal(movieTitle);
    });
});

// Add parallax effect to hero section
window.addEventListener('scroll', function() {
    const hero = document.querySelector('.hero');
    if (hero) {
        const scrolled = window.pageYOffset;
        hero.style.backgroundPositionY = scrolled * 0.5 + 'px';
    }
});

// Add fade-in animation for sections
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe sections
document.querySelectorAll('.movies-section, .trending-section, .genres-section').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(50px)';
    section.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    observer.observe(section);
});

// Console message
console.log('%cMovieFlix 🎬', 'color: #e50914; font-size: 24px; font-weight: bold;');
console.log('%cWelcome to your movie destination!', 'color: #999; font-size: 14px;');
