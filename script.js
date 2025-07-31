document.addEventListener('DOMContentLoaded', () => {
    // --- Scroll Reveal Animation ---
    function setupScrollReveal() {
        const sectionObserverOptions = {
            root: null,
            rootMargin: '0px',
            threshold: 0.1
        };

        const sectionObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                    observer.unobserve(entry.target);
                }
            });
        }, sectionObserverOptions);

        document.querySelectorAll('.section-reveal').forEach(section => {
            sectionObserver.observe(section);
        });

        const itemObserverOptions = {
            root: null,
            rootMargin: '0px',
            threshold: 0.15
        };

        const itemObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const delay = parseInt(entry.target.getAttribute('data-delay'), 10);
                    if (!isNaN(delay)) {
                        setTimeout(() => {
                            entry.target.classList.add('revealed');
                        }, delay);
                    } else {
                        entry.target.classList.add('revealed');
                    }
                    observer.unobserve(entry.target);
                }
            });
        }, itemObserverOptions);

        document.querySelectorAll('.reveal-item').forEach(item => {
            itemObserver.observe(item);
        });
    }

    setupScrollReveal();

    // --- Mobile Hamburger Menu ---
    const hamburgerBtn = document.querySelector('.hamburger-menu');
    const mainNav = document.querySelector('.main-nav');
    const navLinks = document.querySelectorAll('.main-nav a');

    hamburgerBtn.addEventListener('click', () => {
        mainNav.classList.toggle('active');
        hamburgerBtn.querySelector('i').classList.toggle('fa-bars');
        hamburgerBtn.querySelector('i').classList.toggle('fa-times'); // Change icon to 'X'
    });

    // Close menu when a nav link is clicked (for smooth scrolling)
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (mainNav.classList.contains('active')) {
                mainNav.classList.remove('active');
                hamburgerBtn.querySelector('i').classList.remove('fa-times');
                hamburgerBtn.querySelector('i').classList.add('fa-bars');
            }
        });
    });

    // --- Dark/Light Mode Toggle ---
    const themeToggle = document.getElementById('checkbox');
    const htmlElement = document.documentElement; // Targets the <html> tag

    // Function to set the theme
    function setTheme(theme) {
        console.log("Attempting to set theme to:", theme); // Debugging log
        htmlElement.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme); // Store preference
        themeToggle.checked = (theme === 'dark'); // Update toggle state
        console.log("data-theme attribute set to:", htmlElement.getAttribute('data-theme')); // Debugging log
        console.log("Toggle checked state:", themeToggle.checked); // Debugging log
    }

    // Check for saved theme preference or system preference on load
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;

    if (savedTheme) {
        setTheme(savedTheme);
        console.log("Theme loaded from localStorage:", savedTheme); // Debugging log
    } else if (prefersDark) {
        setTheme('dark');
        console.log("Theme set based on system preference: dark"); // Debugging log
    } else {
        setTheme('light');
        console.log("Default theme set to: light"); // Debugging log
    }

    // Listen for toggle changes
    themeToggle.addEventListener('change', () => {
        console.log("Toggle changed! Initial checked state:", themeToggle.checked); // Debugging log
        if (themeToggle.checked) {
            setTheme('dark');
        } else {
            setTheme('light');
        }
    });
});