// Project data - Replace with your actual projects
const projects = [
    {
      id: 1,
      title: "Sign Language Translation",
      description: "A real-time sign language recognition and translation system developed using Python, MediaPipe, and machine learning. The project aims to bridge communication gaps between people who are deaf or hard of hearing and others by translating hand gestures into readable text or speech instantly.",
      category: "machine-learning",
      technologies: ["Python", "TensorFlow", "Flask", "NLP", "MediaPipe", "OpenCV", "NumPy", "Pandas", "Scikit-learn", "yolov5", "Vit"],
      image: "https://tse3.mm.bing.net/th/id/OIP.23EBb04nU3xGno23Eak_0gHaDW?pid=Api&P=0&h=180",
      liveUrl: "https://smart-hub-nu.vercel.app/",
      githubUrl: "https://github.com/username/chatbot"
    },
    {
      id: 2,
      title: "String Reverser Web App",
      description: "A simple and interactive web app to reverse any string instantly. Clean UI, fast results, and built with core frontend skills.",
      category: "frontend",
      technologies: ["html", "css", "javascript"],
      image: "Projects/frontend/String Reverser Web App/image1.png",
      liveUrl: "https://string-reverser-6tt3.onrender.com/",
      githubUrl: "https://github.com/Jayeshdeshmukh8772/String-Reverser"
    },
    {
      id: 3,
      title: "Smart Hub Insurance",
      description: "A responsive and user-friendly website developed for a client in the insurance domain, built entirely using HTML, CSS, and JavaScript. The site provides an intuitive interface for users to explore services, view policies, and interact with the platform seamlessly.",
      category: "full-stack",
      technologies: ["html", "css", "javascript"],
      image: "Projects/full-stack/Smart Hub Insurance/Screenshot 2025-07-09 213526.png",
      liveUrl: "https://smart-hub-nu.vercel.app/",
      githubUrl: "https://github.com/username/ecommerce"
    },
    {
      id: 4,
      title: "Palindrome Checker",
      description: "A web application that checks if a given string is a palindrome. Built with HTML, CSS, and JavaScript, it provides instant feedback to users.",
      category: "frontend",
      technologies: ["html", "css", "javascript"],
      image: "Projects/frontend/palindrome/image3.png",
      liveUrl: "https://palindrom-theta.vercel.app/",
      githubUrl: "https://github.com/Jayeshdeshmukh8772/Palindrom"
    },
    {
      id: 5,
      title: "Pune City Analytics",
      description: "A comprehensive data analysis project focusing on various aspects of Pune city, including demographics, infrastructure, and public services. Utilized Python libraries such as Pandas, Matplotlib, and Seaborn to visualize and interpret the data effectively.",
      category: "Data Analytics",
      technologies: ["Python", "Pandas", "Matplotlib", "Seaborn", "Numpy"],
      image: "Projects/data visualisation/pune city analysis/Screenshot 2025-07-03 162514.png",
      liveUrl: "https://example.com/pune-city-analytics",
    },
    {
      id: 6,
      title: "Make In India Analysis",
      description: "An in-depth analysis of the 'Make in India' initiative, examining its impact on various sectors of the Indian economy. The project involved data collection, cleaning, and visualization using Python and relevant libraries to provide insights into the initiative's effectiveness.",
      category: "Data Analytics",
      technologies: ["Python", "Pandas", "Matplotlib", "Seaborn", "Numpy"], 
      image: "Projects/data visualisation/make in india/Screenshot 2025-07-04 161637.png",
      liveUrl: "https://example.com/make-in-india-analysis",
    },
    {
      id: 7,
      title: "Cube Hover Effect",
      description: "A visually appealing 3D cube hover effect created using HTML and CSS. The cube rotates and reveals different faces when hovered over, showcasing various content or images on each face.",
      category: "frontend",
      technologies: ["html", "css","javascript"],
      image: "Projects/frontend/cube hover effect/Screenshot 2025-09-09 230540.png",
      liveUrl: "https://cube-hover-effect-phi.vercel.app/",
      githubUrl: "https://github.com/Jayeshdeshmukh8772/Cube-Hover-Effect"
    },
    {
      id: 8,
      title: "Holographic Card",
      description: "A sleek and modern holographic card design implemented using HTML and CSS. The card features a holographic effect that changes colors and patterns when viewed from different angles, providing an engaging user experience.",  
      category: "frontend",
      technologies: ["html", "CSS"],
      image: "Projects/frontend/holographic card/Screenshot 2025-09-09 231923.png",
      liveUrl: "https://holographic-card-six.vercel.app/",
      githubUrl: "https://github.com/Jayeshdeshmukh8772/holographic-card"
    },
    {
      id: 9,
      title: "Liquid Morphing Button",
      description: "An interactive liquid morphing button created with HTML, CSS, and JavaScript. The button exhibits a fluid morphing effect when clicked or hovered over, enhancing the visual appeal and user interaction.",
      category: "frontend",
      technologies: ["html", "css"],
      image: "Projects/frontend/Liquid Morph/Screenshot 2025-09-09 233417.png",
      liveUrl: "https://liquid-morph.vercel.app/",
      githubUrl: "https://github.com/Jayeshdeshmukh8772/Liquid-Morph"
    },
    {
      id: 10,
      title: "Explosive letter burst on hover",
      description: "A dynamic explosive letter burst effect implemented using HTML, CSS, and JavaScript. When a user hovers over the text, the letters explode into particles and then reassemble, creating an engaging visual experience.",
      category: "frontend",
      technologies: ["html", "css","javascript"],
      image: "Projects/frontend/Explosive letter burst on hover/Screenshot 2025-09-09 233943.png",
      liveUrl: "https://explosive-letter-burst-on-hover.vercel.app/",
      githubUrl: "https://github.com/Jayeshdeshmukh8772/Explosive-letter-burst-on-hover"
    },
    {
      id: 11,
      title: "Dancing Text Animation",
      description: "A fun and lively dancing text animation created using HTML, CSS, and JavaScript. The text moves rhythmically to create a dancing effect, making it perfect for attention-grabbing headings or titles on web pages.",
      category: "frontend",
      technologies: ["html", "css","javascript"],
      image: "Projects/frontend/Dancing text animation/image.png",
      liveUrl: "https://dancing-text-hover.vercel.app/",
      githubUrl: "https://github.com/Jayeshdeshmukh8772/Dancing-Text-Hover"
    },
    {
      id: 12,
      title: "Audio Fingerprint_Extraction_simulator",
      description: "A Python-based simulator that demonstrates the process of audio fingerprint extraction. The project utilizes libraries such as NumPy, SciPy, and Librosa to analyze audio signals and extract unique fingerprints for identification purposes.",
      category: "machine-learning" ,
      technologies: ["Python", "NumPy", "SciPy", "Librosa", "Matplotlib", "Pandas", "html", "css", "javascript"],
      image: "Projects/machine-learning/Audio_fingerprint_extraction_simulator/Screenshot 2025-09-16 191925.png",
      liveUrl: "https://audio-feature-extraction-simulator.vercel.app/",
      githubUrl: "https://github.com/Jayeshdeshmukh8772/Audio_Feature_Extraction_Simulator"
    },
    // Add more projects as needed
  ];
  
  // Global variables
  let filteredProjects = [...projects];
  let currentFilter = 'all';
  
  // DOM elements
  const projectsGrid = document.getElementById('projectsGrid');
  const navItems = document.querySelectorAll('.nav-item');
  const searchInput = document.getElementById('searchInput');
  const projectCount = document.getElementById('projectCount');
  const scrollIndicator = document.getElementById('scroll-down');
  const projectModal = document.getElementById('projectModal');
  const closeModal = document.getElementById('closeModal');
  
  // Initialize the application
  document.addEventListener('DOMContentLoaded', function() {
    renderProjects();
    setupEventListeners();
    updateProjectCount();
  });
  
  // Event Listeners
  function setupEventListeners() {
    // Navigation filter buttons
    navItems.forEach(button => {
      button.addEventListener('click', handleFilterClick);
    });
  
    // Search functionality
    searchInput.addEventListener('input', debounce(handleSearch, 300));
  
    // Scroll indicator
    scrollIndicator.addEventListener('click', () => {
      document.getElementById('projects').scrollIntoView({ 
        behavior: 'smooth' 
      });
    });
  
    // Modal events
    closeModal.addEventListener('click', closeProjectModal);
    projectModal.addEventListener('click', (e) => {
      if (e.target === projectModal) {
        closeProjectModal();
      }
    });
  
    // Escape key to close modal
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && projectModal.classList.contains('active')) {
        closeProjectModal();
      }
    });
  
    // Navbar scroll effect
    window.addEventListener('scroll', handleNavbarScroll);
  }
  
  // Filter functionality
  function handleFilterClick(e) {
    const category = e.target.dataset.category;
    
    // Update active state
    navItems.forEach(item => item.classList.remove('active'));
    e.target.classList.add('active');
    
    // Filter projects
    currentFilter = category;
    filterProjects();
  }
  
  function handleSearch(e) {
    const searchTerm = e.target.value.toLowerCase();
    filterProjects(searchTerm);
  }
  
  function filterProjects(searchTerm = '') {
    filteredProjects = projects.filter(project => {
      const matchesCategory = currentFilter === 'all' || project.category === currentFilter;
      const matchesSearch = searchTerm === '' || 
        project.title.toLowerCase().includes(searchTerm) ||
        project.description.toLowerCase().includes(searchTerm) ||
        project.technologies.some(tech => tech.toLowerCase().includes(searchTerm));
      
      return matchesCategory && matchesSearch;
    });
    
    renderProjects();
    updateProjectCount();
  }
  
  // Render projects
  function renderProjects() {
    projectsGrid.innerHTML = '';
    
    if (filteredProjects.length === 0) {
      projectsGrid.innerHTML = `
        <div class="no-projects">
          <i class="fas fa-search" style="font-size: 3rem; color: var(--gray-400); margin-bottom: 1rem;"></i>
          <h3 style="color: var(--gray-600); margin-bottom: 0.5rem;">No projects found</h3>
          <p style="color: var(--gray-500);">Try adjusting your search or filter criteria</p>
        </div>
      `;
      return;
    }
  
    filteredProjects.forEach((project, index) => {
      const projectCard = createProjectCard(project);
      projectsGrid.appendChild(projectCard);
      
      // Stagger animation
      setTimeout(() => {
        projectCard.style.opacity = '1';
        projectCard.style.transform = 'translateY(0)';
      }, index * 100);
    });
  }
  
  function createProjectCard(project) {
    const card = document.createElement('div');
    card.className = 'project-card';
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    
    card.innerHTML = `
      <div class="project-image">
        <img src="${project.image}" alt="${project.title}" loading="lazy">
        <div class="project-category">${formatCategory(project.category)}</div>
      </div>
      <div class="project-content">
        <h3 class="project-title">${project.title}</h3>
        <p class="project-description">${project.description}</p>
        <div class="project-technologies">
          ${project.technologies.map(tech => `<span class="tech-tag">${tech}</span>`).join('')}
        </div>
        <div class="project-actions">
          <a href="${project.liveUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
            <i class="fas fa-external-link-alt"></i>
            View Live
          </a>
          <a href="${project.githubUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary">
            <i class="fab fa-github"></i>
            Code
          </a>
        </div>
      </div>
    `;
    
    // Add click event to open modal
    card.addEventListener('click', (e) => {
      // Don't open modal if clicking on action buttons
      if (e.target.closest('.project-actions')) return;
      openProjectModal(project);
    });
    
    return card;
  }
  
  // Modal functionality
  function openProjectModal(project) {
    const modalImage = document.getElementById('modalImage');
    const modalTitle = document.getElementById('modalTitle');
    const modalDescription = document.getElementById('modalDescription');
    const modalTechnologies = document.getElementById('modalTechnologies');
    const modalLiveLink = document.getElementById('modalLiveLink');
    const modalGithubLink = document.getElementById('modalGithubLink');
    
    modalImage.src = project.image;
    modalImage.alt = project.title;
    modalTitle.textContent = project.title;
    modalDescription.textContent = project.description;
    modalLiveLink.href = project.liveUrl;
    modalGithubLink.href = project.githubUrl;
    
    modalTechnologies.innerHTML = project.technologies
      .map(tech => `<span class="tech-tag">${tech}</span>`)
      .join('');
    
    projectModal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
  
  function closeProjectModal() {
    projectModal.classList.remove('active');
    document.body.style.overflow = '';
  }
  
  // Utility functions
  function formatCategory(category) {
    return category.split('-').map(word => 
      word.charAt(0).toUpperCase() + word.slice(1)
    ).join(' ');
  }
  
  function updateProjectCount() {
    projectCount.textContent = filteredProjects.length;
  }
  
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
  
  function handleNavbarScroll() {
    const navbar = document.getElementById('navbar');
    const scrolled = window.scrollY > 100;
    
    if (scrolled) {
      navbar.style.background = 'rgba(255, 255, 255, 0.98)';
      navbar.style.backdropFilter = 'blur(20px)';
    } else {
      navbar.style.background = 'rgba(255, 255, 255, 0.95)';
      navbar.style.backdropFilter = 'blur(10px)';
    }
  }
  
  // Smooth scrolling for navigation
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });
  
  // Add some loading animations
  window.addEventListener('load', () => {
    document.body.classList.add('loaded');
  });