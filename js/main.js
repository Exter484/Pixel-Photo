// Main JavaScript file for Pixel Art Photography Portfolio

// DOM Content Loaded Event
document.addEventListener('DOMContentLoaded', function() {
    // Initialize theme based on system preference
    initTheme();
    
    // Add event listeners
    attachEventListeners();
    
    // Initialize animations
    initAnimations();
});

// Initialize theme based on system preference
function initTheme() {
    const prefersDarkScheme = window.matchMedia('(prefers-color-scheme: dark)');
    const currentTheme = localStorage.getItem('theme');
    
    if (currentTheme === 'dark' || (!currentTheme && prefersDarkScheme.matches)) {
        document.documentElement.classList.add('dark');
    } else {
        document.documentElement.classList.remove('dark');
    }
}

// Toggle theme function
function toggleTheme() {
    if (document.documentElement.classList.contains('dark')) {
        document.documentElement.classList.remove('dark');
        localStorage.setItem('theme', 'light');
    } else {
        document.documentElement.classList.add('dark');
        localStorage.setItem('theme', 'dark');
    }
}

// Attach event listeners to interactive elements
function attachEventListeners() {
    // Theme toggle button (if exists)
    const themeToggle = document.getElementById('theme-toggle');
    if (themeToggle) {
        themeToggle.addEventListener('click', toggleTheme);
    }

    // Menu button functionality
    const menuButtons = document.querySelectorAll('.menu-button');
    menuButtons.forEach(button => {
        button.addEventListener('click', function() {
            toggleDropdownMenu();
        });
    });

    
    // Navigation link highlighting
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            // Remove active class from all links
            navLinks.forEach(l => l.classList.remove('active'));
            // Add active class to clicked link
            this.classList.add('active');
        });
    });

    // CTA button hover effects
    const ctaButtons = document.querySelectorAll('.cta-button, .cta-button-outline');
    ctaButtons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-3px)';
        });

        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });

    // Feature card hover effects
    const featureCards = document.querySelectorAll('.feature-card');
    featureCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
        });

        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
}

// Toggle dropdown menu
function toggleDropdownMenu() {
    const dropdown = document.querySelector('.dropdown-menu');
    if (dropdown) {
        if (dropdown.classList.contains('hidden')) {
            // Reposition dropdown when showing (in case of scroll/resize)
            const menuButton = document.querySelector('.menu-button');
            if (menuButton) {
                const buttonRect = menuButton.getBoundingClientRect();
                const dropdownWidth = dropdown.offsetWidth || 160; // fallback width if not rendered yet
                const centeredLeft = buttonRect.left + (buttonRect.width / 2) - (dropdownWidth / 2);

                dropdown.style.position = 'fixed';
                dropdown.style.top = `${buttonRect.bottom}px`;
                dropdown.style.left = `${centeredLeft}px`;
                dropdown.style.zIndex = '9999';
            }
            dropdown.classList.remove('hidden');
        } else {
            dropdown.classList.add('hidden');
        }
    } else {
        createDropdownMenu();
    }
}

// Close dropdown menu
function closeDropdownMenu() {
    const dropdown = document.querySelector('.dropdown-menu');
    if (dropdown) {
        dropdown.classList.add('hidden');
    }
}

// Remove dropdown when clicking outside - updated version
document.addEventListener('click', function(event) {
    const dropdown = document.querySelector('.dropdown-menu');
    const menuButton = document.querySelector('.menu-button');

    if (dropdown && !dropdown.contains(event.target) && !menuButton.contains(event.target)) {
        closeDropdownMenu();
    }
});

// Create dropdown menu dynamically
function createDropdownMenu() {
    // Determine the base path based on current page
    const pathArray = window.location.pathname.split('/');
    const currentPage = pathArray[pathArray.length - 1]; // Get the last part of the path

    // Check if we're in the pages directory by looking at the path
    const isInPagesDir = window.location.pathname.includes('/pages/');

    // Create dropdown container
    const dropdown = document.createElement('div');
    dropdown.className = 'dropdown-menu absolute top-full right-0 mt-2 w-64 bg-surface-dark border-2 border-border-dark rounded-sm shadow-lg z-50 hidden';

    // Define navigation links based on current location
    let homeLink, portfolioLink, aboutLink, contactLink, galleryLink;

    if (isInPagesDir) {
        // We're in the pages directory
        homeLink = '../index.html';
        portfolioLink = 'portfolio.html';
        aboutLink = 'about.html';
        contactLink = 'contact.html';
        galleryLink = 'gallery.html';
    } else {
        // We're at root level (like index.html or home.html)
        homeLink = './index.html';
        portfolioLink = 'pages/portfolio.html';
        aboutLink = 'pages/about.html';
        contactLink = 'pages/contact.html';
        galleryLink = 'pages/gallery.html';
    }

    dropdown.innerHTML = `
        <div class="py-2">
            <div class="px-4 py-2 border-b border-border-dark">
                <h3 class="text-primary text-sm font-bold tracking-[0.2em] uppercase">NAVIGATION</h3>
            </div>
            <a href="${homeLink}" class="dropdown-link block px-4 py-3 text-white hover:bg-primary hover:text-background-dark transition-colors">Home</a>
            <a href="${portfolioLink}" class="dropdown-link block px-4 py-3 text-white hover:bg-primary hover:text-background-dark transition-colors">Portfolio</a>
            <a href="${aboutLink}" class="dropdown-link block px-4 py-3 text-white hover:bg-primary hover:text-background-dark transition-colors">About</a>
            <a href="${contactLink}" class="dropdown-link block px-4 py-3 text-white hover:bg-primary hover:text-background-dark transition-colors">Contact</a>

            <div class="px-4 py-2 border-t border-border-dark mt-2">
                <h3 class="text-primary text-sm font-bold tracking-[0.2em] uppercase">PORTFOLIO GALLERIES</h3>
            </div>
            <a href="${galleryLink}" data-type="nature" class="dropdown-link block px-4 py-3 text-white hover:bg-primary hover:text-background-dark transition-colors">Nature Collection</a>
            <a href="${galleryLink}" data-type="portrait" class="dropdown-link block px-4 py-3 text-white hover:bg-primary hover:text-background-dark transition-colors">Portrait Series</a>
            <a href="${galleryLink}" data-type="urban" class="dropdown-link block px-4 py-3 text-white hover:bg-primary hover:text-background-dark transition-colors">Urban Exploration</a>
            <a href="${galleryLink}" data-type="night" class="dropdown-link block px-4 py-3 text-white hover:bg-primary hover:text-background-dark transition-colors">Night Scenes</a>
            <a href="${galleryLink}" data-type="macro" class="dropdown-link block px-4 py-3 text-white hover:bg-primary hover:text-background-dark transition-colors">Macro Details</a>
            <a href="${galleryLink}" data-type="action" class="dropdown-link block px-4 py-3 text-white hover:bg-primary hover:text-background-dark transition-colors">Action Shots</a>
        </div>
    `;

    // Append the dropdown to the body to avoid stacking context issues
    document.body.appendChild(dropdown);

    // Position the dropdown relative to the button
    const menuButton = document.querySelector('.menu-button');
    if (menuButton) {
        const buttonRect = menuButton.getBoundingClientRect();

        // Calculate position to center dropdown under the menu button
        const dropdownWidth = dropdown.offsetWidth || 160; // fallback width if not rendered yet
        const centeredLeft = buttonRect.left + (buttonRect.width / 2) - (dropdownWidth / 2);

        // Calculate position relative to viewport and set fixed position
        dropdown.style.position = 'fixed';
        dropdown.style.top = `${buttonRect.bottom}px`;
        dropdown.style.left = `${centeredLeft}px`;
        dropdown.style.zIndex = '9999'; // Ensure highest z-index

        dropdown.classList.remove('hidden');

        // Add event listeners to dropdown links
        const dropdownLinks = dropdown.querySelectorAll('.dropdown-link');
        dropdownLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();

                // Check if this is a gallery link with data-type attribute
                const galleryType = this.getAttribute('data-type');
                if (galleryType) {
                    // Navigate to gallery page with the specific type
                    window.location.href = this.getAttribute('href') + '?type=' + galleryType;
                } else {
                    // Navigate to the page specified in href
                    window.location.href = this.getAttribute('href');
                }

                closeDropdownMenu();
            });
        });
    }
}

// Initialize animations
function initAnimations() {
    // Add scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-fadeIn');
            }
        });
    }, observerOptions);
    
    // Observe elements that should animate on scroll
    const animatedElements = document.querySelectorAll('.feature-card, .cta-button');
    animatedElements.forEach(el => {
        observer.observe(el);
    });
}

// Utility function to handle form submissions
function handleFormSubmission(formId, successCallback, errorCallback) {
    const form = document.getElementById(formId);
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(form);
            
            // Perform validation
            if (validateForm(formData)) {
                // Simulate form submission
                simulateFormSubmission(formData)
                    .then(successCallback)
                    .catch(errorCallback);
            }
        });
    }
}

// Validate form data
function validateForm(formData) {
    // Basic validation - implement as needed
    return true;
}

// Simulate form submission (replace with actual API call)
function simulateFormSubmission(formData) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            // Simulate success
            resolve({success: true});
        }, 1000);
    });
}

// Add smooth scrolling for anchor links
function initSmoothScrolling() {
    const links = document.querySelectorAll('a[href^="#"]');
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();

            const targetId = this.getAttribute('href');
            if (targetId === '#' || !targetId) return; // Skip if href is just '#'

            const targetSection = document.querySelector(targetId);

            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Initialize stars for background (for home page)
function initStars() {
    const starContainer = document.querySelector('.star-container');
    if (starContainer) {
        // Create random stars
        for (let i = 0; i < 50; i++) {
            const star = document.createElement('div');
            star.classList.add('star');
            star.style.width = `${Math.random() * 3}px`;
            star.style.height = `${Math.random() * 3}px`;
            star.style.top = `${Math.random() * 100}%`;
            star.style.left = `${Math.random() * 100}%`;
            star.style.opacity = Math.random() * 0.8 + 0.2;
            
            // Random color
            const colors = ['#ffffff', '#25f46a', '#00ffff', '#ff00ff'];
            star.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            
            starContainer.appendChild(star);
        }
    }
}

// Export functions if using modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        initTheme,
        toggleTheme,
        attachEventListeners,
        initAnimations
    };
}