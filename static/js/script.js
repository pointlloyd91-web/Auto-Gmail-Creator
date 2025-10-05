// Mobile Menu Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        hamburger.classList.toggle('active');
    });
}

// Smooth Scrolling for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
            // Close mobile menu if open
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
        }
    });
});

// Active Navigation on Scroll
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Header Background on Scroll
const header = document.querySelector('.header');
window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        header.style.background = 'rgba(15, 23, 42, 0.98)';
        header.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.3)';
    } else {
        header.style.background = 'rgba(15, 23, 42, 0.95)';
        header.style.boxShadow = 'none';
    }
});

// Category Filter
const categoryBtns = document.querySelectorAll('.category-btn');
const gameCards = document.querySelectorAll('.game-card');

categoryBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active class from all buttons
        categoryBtns.forEach(b => b.classList.remove('active'));
        // Add active class to clicked button
        btn.classList.add('active');
        
        const category = btn.dataset.category;
        
        gameCards.forEach(card => {
            if (category === 'All' || card.dataset.category === category) {
                card.style.display = 'block';
                card.style.animation = 'fadeIn 0.5s ease-out';
            } else {
                card.style.display = 'none';
            }
        });
    });
});

// Featured Games Slider
const sliderContainer = document.querySelector('.slider-container');
const prevBtn = document.querySelector('.slider-btn.prev');
const nextBtn = document.querySelector('.slider-btn.next');

if (prevBtn && nextBtn && sliderContainer) {
    let scrollAmount = 0;
    const scrollStep = 400;

    nextBtn.addEventListener('click', () => {
        sliderContainer.scrollBy({
            left: scrollStep,
            behavior: 'smooth'
        });
    });

    prevBtn.addEventListener('click', () => {
        sliderContainer.scrollBy({
            left: -scrollStep,
            behavior: 'smooth'
        });
    });
}

// Sort Games
const sortSelect = document.querySelector('.sort-select');
if (sortSelect) {
    sortSelect.addEventListener('change', (e) => {
        const sortBy = e.target.value;
        const gamesGrid = document.getElementById('games-grid');
        const cards = Array.from(gamesGrid.querySelectorAll('.game-card'));
        
        cards.sort((a, b) => {
            if (sortBy === 'rating') {
                const ratingA = parseFloat(a.querySelector('.stat-item span').textContent);
                const ratingB = parseFloat(b.querySelector('.stat-item span').textContent);
                return ratingB - ratingA;
            } else if (sortBy === 'downloads') {
                const downloadA = a.querySelectorAll('.stat-item span')[1].textContent;
                const downloadB = b.querySelectorAll('.stat-item span')[1].textContent;
                return parseInt(downloadB) - parseInt(downloadA);
            }
            return 0;
        });
        
        cards.forEach(card => gamesGrid.appendChild(card));
    });
}

// Newsletter Form
const newsletterForm = document.querySelector('.newsletter-form');
if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = newsletterForm.querySelector('input[type="email"]').value;
        
        // Show success message (you can replace with actual API call)
        alert(`Thank you for subscribing with ${email}!`);
        newsletterForm.reset();
    });
}

// Like/Favorite Button
document.querySelectorAll('.action-btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
        e.stopPropagation();
        const icon = this.querySelector('i');
        
        if (icon.classList.contains('fa-heart')) {
            if (icon.style.color === 'rgb(236, 72, 153)') {
                icon.style.color = '';
            } else {
                icon.style.color = '#ec4899';
            }
        }
    });
});

// Download Button
document.querySelectorAll('.btn-download').forEach(btn => {
    btn.addEventListener('click', function(e) {
        e.preventDefault();
        const gameTitle = this.closest('.game-card').querySelector('.game-title').textContent;
        
        // Show download animation
        const originalText = this.innerHTML;
        this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Downloading...';
        this.disabled = true;
        
        setTimeout(() => {
            this.innerHTML = '<i class="fas fa-check"></i> Downloaded!';
            this.style.background = '#10b981';
            
            setTimeout(() => {
                this.innerHTML = originalText;
                this.disabled = false;
                this.style.background = '';
            }, 2000);
        }, 2000);
    });
});

// Intersection Observer for Scroll Animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe game cards
document.querySelectorAll('.game-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    observer.observe(card);
});

// Load More Games
const loadMoreBtn = document.querySelector('.load-more .btn-secondary');
if (loadMoreBtn) {
    loadMoreBtn.addEventListener('click', () => {
        // Show loading state
        loadMoreBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Loading...';
        loadMoreBtn.disabled = true;
        
        // Simulate loading more games
        setTimeout(() => {
            loadMoreBtn.innerHTML = 'Load More Games';
            loadMoreBtn.disabled = false;
            
            // You can add logic here to actually load more games from API
            alert('More games would be loaded here!');
        }, 1500);
    });
}

// Play Button on Featured Games
document.querySelectorAll('.play-btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
        e.stopPropagation();
        const gameCard = this.closest('.featured-game-card');
        const gameTitle = gameCard.querySelector('h3').textContent;
        
        // Show play animation or redirect to game page
        console.log(`Playing: ${gameTitle}`);
        alert(`Launching ${gameTitle}...`);
    });
});

// Search Functionality
const searchBtn = document.querySelector('.search-btn');
if (searchBtn) {
    searchBtn.addEventListener('click', () => {
        const searchQuery = prompt('Search for games:');
        if (searchQuery) {
            const query = searchQuery.toLowerCase();
            gameCards.forEach(card => {
                const title = card.querySelector('.game-title').textContent.toLowerCase();
                const category = card.dataset.category.toLowerCase();
                
                if (title.includes(query) || category.includes(query)) {
                    card.style.display = 'block';
                    card.style.animation = 'fadeIn 0.5s ease-out';
                } else {
                    card.style.display = 'none';
                }
            });
            
            // Reset category filter
            categoryBtns.forEach(btn => btn.classList.remove('active'));
            categoryBtns[0].classList.add('active');
        }
    });
}

// Parallax Effect for Hero
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    if (hero) {
        hero.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// Dynamic Year in Footer
const currentYear = new Date().getFullYear();
const footerYear = document.querySelector('.footer-bottom p');
if (footerYear) {
    footerYear.textContent = `© ${currentYear} GameHub. All rights reserved.`;
}

// Hero CTA Buttons
const heroButtons = document.querySelectorAll('.hero-actions button');
heroButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        if (btn.textContent.includes('Browse Games')) {
            document.querySelector('#games').scrollIntoView({ behavior: 'smooth' });
        } else if (btn.textContent.includes('Watch Trailer')) {
            alert('Game trailer would play here!');
        }
    });
});

console.log('GameHub landing page loaded successfully!');
