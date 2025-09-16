// Portfolio Website JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Mobile menu functionality
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileMenuIcon = mobileMenuBtn.querySelector('i');

    mobileMenuBtn.addEventListener('click', function() {
        mobileMenu.classList.toggle('hidden');
        
        if (mobileMenu.classList.contains('hidden')) {
            mobileMenuIcon.className = 'fas fa-bars text-xl';
        } else {
            mobileMenuIcon.className = 'fas fa-times text-xl';
        }
    });

    // Navigation active state and smooth scrolling
    const navLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');
    const sections = document.querySelectorAll('section[id]');

    // Smooth scrolling for navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Check if it's an external page link (not a section anchor)
            if (href.includes('.html') || href.startsWith('http')) {
                // Allow normal navigation for external pages
                return;
            }
            
            // Handle section scrolling for anchor links
            e.preventDefault();
            const targetId = href.substring(1);
            const targetSection = document.getElementById(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }

            // Close mobile menu if open
            if (!mobileMenu.classList.contains('hidden')) {
                mobileMenu.classList.add('hidden');
                mobileMenuIcon.className = 'fas fa-bars text-xl';
            }
        });
    });

    // Update active navigation state on scroll
    function updateActiveNav() {
        const scrollPosition = window.scrollY + 100;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                // Remove active class from all nav links
                navLinks.forEach(link => {
                    link.classList.remove('text-blue-600');
                    link.classList.add('text-gray-600');
                });

                // Add active class to current section nav links
                const activeLinks = document.querySelectorAll(`a[href="#${sectionId}"]`);
                activeLinks.forEach(link => {
                    link.classList.remove('text-gray-600');
                    link.classList.add('text-blue-600');
                });
            }
        });
    }

    // Scroll down button functionality
    const scrollDownBtn = document.getElementById('scroll-down');
    if (scrollDownBtn) {
        scrollDownBtn.addEventListener('click', function() {
            const skillsSection = document.getElementById('skills');
            if (skillsSection) {
                skillsSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }

    // Back to top button functionality
    const backToTopBtn = document.getElementById('back-to-top');
    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', function() {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // Contact form functionality
    const contactForm = document.getElementById('contact-form');
    const formSuccess = document.getElementById('form-success');

    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(contactForm);
            const name = formData.get('name');
            const email = formData.get('email');
            const subject = formData.get('subject');
            const message = formData.get('message');

            // Simple validation
            if (!name || !email || !subject || !message) {
                alert('Please fill in all fields.');
                return;
            }

            // Show loading state
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i>Sending...';
            submitBtn.disabled = true;

            // Simulate form submission (replace with actual form handling)
            setTimeout(() => {
                // Hide form and show success message
                contactForm.style.display = 'none';
                formSuccess.classList.remove('hidden');

                // Reset form after 3 seconds
                setTimeout(() => {
                    contactForm.style.display = 'block';
                    formSuccess.classList.add('hidden');
                    contactForm.reset();
                    submitBtn.innerHTML = originalText;
                    submitBtn.disabled = false;
                }, 3000);
            }, 1500);
        });
    }

    // Intersection Observer for animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // Observe skill cards for animation
    const skillCards = document.querySelectorAll('.skill-card');
    skillCards.forEach((card, index) => {
        card.style.animationDelay = `${index * 100}ms`;
        card.classList.add('fade-in-up');
        observer.observe(card);
    });

    // Observe other elements for animation
    const animatedElements = document.querySelectorAll('.group, .bg-white.rounded-2xl');
    animatedElements.forEach(element => {
        element.classList.add('fade-in-up');
        observer.observe(element);
    });

    // Header background change on scroll
    const header = document.getElementById('header');
    function updateHeaderBackground() {
        if (window.scrollY > 50) {
            header.classList.add('bg-white/95');
            header.classList.remove('bg-white/90');
        } else {
            header.classList.add('bg-white/90');
            header.classList.remove('bg-white/95');
        }
    }

    // Scroll event listeners
    window.addEventListener('scroll', function() {
        updateActiveNav();
        updateHeaderBackground();
    });

    // Initialize on page load
    updateActiveNav();
    updateHeaderBackground();

    // Hero role rotator (changes text every 3 seconds with fade)
    const rotatorEl = document.getElementById('role-rotator');
    if (rotatorEl) {
        const roles = [
            'Machine Learning Engineer',
            'Data Scientist',
            'Data Analytics & BI Specialist',
            'AI Engineer & Insight Generator',
            'Problem Solver & Critical Thinker',
            'Java Developer',
            'Python Developer',
            'Software Developer'
        ];

        let currentIndex = 0;
        const displayMs = 3000; // 3 seconds per role
        const fadeMs = 500; // match duration-500 in HTML

        function showNextRole() {
            // fade out
            rotatorEl.classList.add('opacity-0');
            setTimeout(() => {
                // update text
                rotatorEl.textContent = roles[currentIndex];
                // advance index
                currentIndex = (currentIndex + 1) % roles.length;
                // fade in
                rotatorEl.classList.remove('opacity-0');
            }, fadeMs);
        }

        // start with first provided text, then rotate
        setInterval(showNextRole, displayMs);
    }

    // Typing animation for hero section (optional enhancement)
    const heroTitle = document.querySelector('#about h1');
    if (heroTitle) {
        const text = heroTitle.textContent;
        heroTitle.textContent = '';
        let i = 0;
        
        function typeWriter() {
            if (i < text.length) {
                heroTitle.textContent += text.charAt(i);
                i++;
                setTimeout(typeWriter, 100);
            }
        }
        
        // Start typing animation after a delay
        setTimeout(typeWriter, 500);
    }

    // Parallax effect for hero section (subtle)
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const heroSection = document.getElementById('about');
        if (heroSection) {
            const rate = scrolled * -0.5;
            heroSection.style.transform = `translateY(${rate}px)`;
        }
    });

    // Add hover effects to social links
    const socialLinks = document.querySelectorAll('.social-link');
    socialLinks.forEach(link => {
        link.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.1) rotate(5deg)';
        });
        
        link.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1) rotate(0deg)';
        });
    });

    // Smooth reveal animation for sections
    const sectionObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });

    // Apply to all sections
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        sectionObserver.observe(section);
    });

    // Add loading animation to page
    window.addEventListener('load', function() {
        document.body.classList.add('loaded');
    });
});

// Utility functions
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Download CV
document.getElementById("downloadCV").addEventListener("click", function() {
    // Create a temporary link
    const link = document.createElement("a");
    link.href = "Resume/Jayesh_Deshmukh_Resume.pdf"; // ✅ make sure this path is correct
    link.download = "Jayesh_Deshmukh_Resume.pdf";    // ✅ this will force download
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
});

// Performance optimization for scroll events
const debouncedScroll = debounce(function() {
    // Any expensive scroll operations can go here
}, 10);

window.addEventListener('scroll', debouncedScroll);

// Add keyboard navigation support
document.addEventListener('keydown', function(e) {
    // ESC key closes mobile menu
    if (e.key === 'Escape') {
        const mobileMenu = document.getElementById('mobile-menu');
        const mobileMenuIcon = document.querySelector('#mobile-menu-btn i');
        
        if (!mobileMenu.classList.contains('hidden')) {
            mobileMenu.classList.add('hidden');
            mobileMenuIcon.className = 'fas fa-bars text-xl';
        }
    }
});

// Add touch support for mobile devices
let touchStartY = 0;
let touchEndY = 0;

document.addEventListener('touchstart', function(e) {
    touchStartY = e.changedTouches[0].screenY;
});

document.addEventListener('touchend', function(e) {
    touchEndY = e.changedTouches[0].screenY;
    handleSwipe();
});

function handleSwipe() {
    const swipeThreshold = 50;
    const diff = touchStartY - touchEndY;
    
    if (Math.abs(diff) > swipeThreshold) {
        if (diff > 0) {
            // Swipe up - could trigger some action
        } else {
            // Swipe down - could trigger some action
        }
    }
}

// Projects JS
// Demo data
const projectsData = {
    'internships': [
      {
        id: 101,
        title: 'Microsoft Azure Intern',
        description: 'Worked on cloud deployment, resource optimization, and monitoring dashboards.',
        technologies: ['Azure', 'DevOps', 'Cloud Services'],
        liveLink: null,
        images: []
      },
      {
        id: 102,
        title: 'Scientific Interstellar Intern',
        description: 'Redesigned company website and optimized frontend for better user experience.',
        technologies: ['HTML', 'CSS', 'JavaScript'],
        liveLink: 'https://scientific-interstellar-demo.com',
        images: []
      },
      {
        id: 103,
        title: 'D2B Innovations - Data Analyst Intern',
        description: 'Analyzed sales data and automated reporting with Python & SQL.',
        technologies: ['Python', 'SQL', 'Pandas'],
        liveLink: null,
        images: []
      },
      {
        id: 104,
        title: 'Kasnet Internship',
        description: 'Contributed to backend APIs and integrated authentication modules.',
        technologies: ['Node.js', 'Express', 'MongoDB'],
        liveLink: null,
        images: []
      }
    ]
  };
  
  // Add your old categories (machine-learning, full-stack, etc.) here too...
  // projectsData['machine-learning'] = [...]
  
  let currentCategory = 'all';
  
  document.addEventListener('DOMContentLoaded', function() {
    initializeNavigation();
    renderProjects('all');
  });
  
  // Navigation
  function initializeNavigation() {
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
      item.addEventListener('click', function() {
        const category = this.dataset.category;
        if (category === currentCategory) return;
        document.querySelectorAll('.nav-item').forEach(el => el.classList.remove('active'));
        this.classList.add('active');
        currentCategory = category;
        renderProjects(category);
      });
    });
  }
  
  // Render projects
  function renderProjects(category) {
    const grid = document.getElementById('projectsGrid');
    grid.innerHTML = '';
  
    let projectsToShow = [];
    if (category === 'all') {
      Object.values(projectsData).forEach(arr => projectsToShow = projectsToShow.concat(arr));
    } else {
      projectsToShow = projectsData[category] || [];
    }
  
    if (projectsToShow.length === 0) {
      grid.innerHTML = `<div class="no-projects"><h3>No Projects Found</h3></div>`;
      return;
    }
  
    projectsToShow.forEach((p, idx) => {
      const card = document.createElement('div');
      card.className = 'project-card';
      if (category === 'internships') card.classList.add('internships');
  
      card.innerHTML = `
        <div class="project-content">
          <h3 class="project-title">${p.title}</h3>
          <p class="project-description">${p.description}</p>
          <div class="project-technologies">
            ${p.technologies.map(t => `<span class="tech-tag">${t}</span>`).join('')}
          </div>
          ${p.liveLink 
            ? `<a href="${p.liveLink}" target="_blank" class="project-link">View Live →</a>`
            : `<span class="project-link" style="background:#94a3b8;cursor:not-allowed;">Coming Soon</span>`}
        </div>
      `;
      grid.appendChild(card);
    });
  }
  
// --------------------------------------------------------
// projects js
// Project data
// Scroll down button
document.getElementById("scroll-down").addEventListener("click", () => {
  document.getElementById("projects").scrollIntoView({ behavior: "smooth" });
});

// Nav active toggle
const navItems = document.querySelectorAll(".nav-item");

navItems.forEach(item => {
  item.addEventListener("click", () => {
    navItems.forEach(btn => btn.classList.remove("active"));
    item.classList.add("active");
  });
});
