// 🎥 NETFLIX MOVIES DATA .
const moviesData = {
    action: [
        { title: 'Extraction 2', genre: 'Action', rating: 4.7, year: 2023, poster: 'extraction 2.jpg' },
        { title: 'The Gray Man', genre: 'Action', rating: 4.5, year: 2022, poster: 'the gray man.jpg' },
        { title: 'Red Notice', genre: 'Action', rating: 4.4, year: 2021, poster: 'red notice.jpg' },
        { title: '6 Underground', genre: 'Action', rating: 4.2, year: 2019, poster: '6 underground.jpg' },
        { title: 'Triple Frontier', genre: 'Action', rating: 4.3, year: 2019, poster: 'triple frontier.jpg' }
    ],
    drama: [
        { title: 'The Irishman', genre: 'Drama', rating: 4.8, year: 2019, poster: 'the irishman.jpg' },
        { title: 'Ginny & Georgia', genre: 'Drama', rating: 4.9, year: 2021, poster: 'ginny and georgia.jpg' },
        { title: 'Never Have I Ever', genre: 'Drama', rating: 4.7, year: 2020, poster: 'never have i ever.jpg' },
        { title: 'The Trial of the Chicago 7', genre: 'Drama', rating: 4.6, year: 2020, poster: 'the trial of the chicago 7.jpg' },
        { title: 'Mank', genre: 'Drama', rating: 4.4, year: 2020, poster: 'mank.jpg' }
    ],
    comedy: [
        { title: "Don't Look Up", genre: 'Comedy', rating: 4.5, year: 2021, poster: 'dont look up.jpg' },
        { title: 'Dumb and Dumber', genre: 'Comedy', rating: 4.8, year: 1994, poster: 'dumb and dumber.jpg' },
        { title: 'Eurovision Song Contest', genre: 'Comedy', rating: 4.3, year: 2020, poster: 'eurovision song contest.jpg' },
        { title: 'Murder Mystery', genre: 'Comedy', rating: 4.2, year: 2019, poster: 'murder mytery.jpg' },
        { title: 'The Nice Guys', genre: 'Comedy', rating: 4.6, year: 2016, poster: 'the nice guys.jpg' }
    ],
    fantasy: [
        { title: 'Shadow and Bone', genre: 'Fantasy', rating: 4.5, year: 2021, poster: 'shadow and bone.jpg' },
        { title: 'Matilda', genre: 'Fantasy', rating: 4.4, year: 1996, poster: 'matilda.jpg' },
        { title: 'Enola Holmes', genre: 'Fantasy', rating: 4.1, year: 2020, poster: 'enola holmes.jpg' },
        { title: 'The School For Good and Evil', genre: 'Fantasy', rating: 4.3, year: 2022, poster: 'the school for good and evil.jpg' },
        { title: 'Slumberland', genre: 'Fantasy', rating: 4.0, year: 2022, poster: 'slumberland.jpg' }
    ],
    romance: [
        { title: "To All the Boys I've Loved Before", genre: 'Romance', rating: 4.6, year: 2018, poster: 'to all the boys ive loved before.jpg' },
        { title: 'Love at First Sight', genre: 'Romance', rating: 4.4, year: 2023, poster: 'love at the first sight.jpg' },
        { title: 'Always Be My Maybe', genre: 'Romance', rating: 4.7, year: 2019, poster: 'always be my maybe.jpg' },
        { title: 'Set It Up', genre: 'Romance', rating: 4.5, year: 2018, poster: 'set it up.jpg' },
        { title: 'Along for the Ride', genre: 'Romance', rating: 4.6, year: 2022, poster: 'along for the ride.jpg' }
    ]
};

// 🎛️ MAIN APP FUNCTIONS
const App = {
    // DOM Elements
    elements: {
        genresGrid: document.getElementById('genresGrid'),
        moviesGrid: document.getElementById('moviesGrid'),
        tabBtns: document.querySelectorAll('.tab-btn'),
        navLinks: document.querySelectorAll('.nav-link')
    },

    // Initialize
    init() {
        this.renderGenres();
        this.renderMovies('action');
        this.bindEvents();
        this.setupScrollEffects();
    },

    // Render Genres Grid
    renderGenres() {
        const genres = [
            { id: 'action', name: 'Action', icon: '⚔️' },
            { id: 'drama', name: 'Drama', icon: '🎭' },
            { id: 'comedy', name: 'Comedy', icon: '😂' },
            { id: 'fantasy', name: 'Fantasy', icon: '🧙‍♀️' },
            { id: 'romance', name: 'Romance', icon: '💕' }
        ];

        this.elements.genresGrid.innerHTML = genres.map(genre => `
            <div class="genre-card" data-genre="${genre.id}">
                <div class="genre-icon">${genre.icon}</div>
                <h3>${genre.name}</h3>
                <p>Ratusan film menarik</p>
            </div>
        `).join('');
    },

    // Render Movies
    renderMovies(genreId) {
        const movies = moviesData[genreId] || moviesData.action;
        this.elements.moviesGrid.innerHTML = movies.map((movie, index) => `
            <div class="movie-card" style="animation-delay: ${index * 0.1}s">
                <div class="movie-poster" 
                     style="background-image: 
                     ${movie.poster ? `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.7)), url('${movie.poster}')` : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'};
                     background-size: cover; background-position: center;">
                    <div class="play-overlay">
                        <i class="fas fa-play"></i>
                    </div>
                </div>
                <div class="movie-info">
                    <h3 class="movie-title">${movie.title}</h3>
                    <div class="movie-genre">${movie.genre}</div>
                    <div class="movie-rating">
                        <div class="stars">
                            ${'★'.repeat(Math.floor(movie.rating))}${'☆'.repeat(5 - Math.floor(movie.rating))}
                        </div>
                        <span>${movie.rating}</span>
                        <span>• ${movie.year}</span>
                    </div>
                </div>
            </div>
        `).join('');
    },

    // Event Bindings
    bindEvents() {
        // Tab buttons
        this.elements.tabBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.elements.tabBtns.forEach(b => b.classList.remove('active'));
                e.currentTarget.classList.add('active');
                this.renderMovies(e.currentTarget.dataset.genre);
            });
        });

        // Genre cards
        this.elements.genresGrid.addEventListener('click', (e) => {
            const genreCard = e.target.closest('.genre-card');
            if (genreCard) {
                const genreId = genreCard.dataset.genre;
                document.querySelector(`[data-genre="${genreId}"]`)?.click();
                scrollToSection('recommend');
            }
        });

        // Nav links
        this.elements.navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                scrollToSection(link.getAttribute('href').substring(1));
            });
        });
    },

    // Scroll Effects
    setupScrollEffects() {
        // Header effect
        let ticking = false;
        const updateHeader = () => {
            const header = document.querySelector('.header');
            if (window.scrollY > 100) {
                header.style.background = 'rgba(0,0,0,0.98)';
                header.style.padding = '0.5rem 0';
            } else {
                header.style.background = 'rgba(0,0,0,0.95)';
                header.style.padding = '1rem 0';
            }
        };

        window.addEventListener('scroll', () => {
            if (!ticking) {
                requestAnimationFrame(() => {
                    updateHeader();
                    ticking = false;
                });
                ticking = true;
            }
        });

        // Active nav link
        window.addEventListener('scroll', () => {
            let current = '';
            document.querySelectorAll('section[id]').forEach(section => {
                if (window.scrollY >= (section.offsetTop - 200)) {
                    current = section.getAttribute('id');
                }
            });

            this.elements.navLinks.forEach(link => {
                link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
            });
        });

        // Animate on scroll
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

        document.querySelectorAll('.movie-card, .genre-card, .feature').forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            el.style.transition = 'all 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
            observer.observe(el);
        });
    }
};

// 🌐 SMOOTH SCROLL GLOBAL FUNCTION
function scrollToSection(sectionId) {
    document.getElementById(sectionId)?.scrollIntoView({ 
        behavior: 'smooth', block: 'start' 
    });
}

// 🚀 START APP
document.addEventListener('DOMContentLoaded', () => App.init());