// Global variables
let currentCourse = 'mushroom-cultivation';
let isLoggedIn = false;

// Course data
const courseData = {
    'mushroom-cultivation': {
        title: 'Mushroom Cultivation Basics',
        description: 'Learn the fundamental principles of mushroom cultivation from substrate preparation to harvesting techniques.',
        videos: [
            {
                id: 1,
                title: 'Introduction to Mushroom Cultivation',
                description: 'Overview of mushroom farming and its benefits',
                duration: '5:30',
                videoId: 'dQw4w9WgXcQ'
            },
            {
                id: 2,
                title: 'Substrate Preparation',
                description: 'How to prepare the perfect growing medium',
                duration: '8:15',
                videoId: 'dQw4w9WgXcQ'
            },
            {
                id: 3,
                title: 'Spawning and Inoculation',
                description: 'Step-by-step guide to mushroom spawning',
                duration: '6:45',
                videoId: 'dQw4w9WgXcQ'
            },
            {
                id: 4,
                title: 'Growing Environment Setup',
                description: 'Creating optimal conditions for mushroom growth',
                duration: '7:20',
                videoId: 'dQw4w9WgXcQ'
            },
            {
                id: 5,
                title: 'Harvesting and Storage',
                description: 'When and how to harvest mushrooms properly',
                duration: '4:50',
                videoId: 'dQw4w9WgXcQ'
            }
        ]
    },
    'bee-farming': {
        title: 'Bee Farming Mastery',
        description: 'Master the art of beekeeping and honey production techniques.',
        videos: [
            {
                id: 1,
                title: 'Introduction to Beekeeping',
                description: 'Understanding bee behavior and hive dynamics',
                duration: '6:20',
                videoId: 'dQw4w9WgXcQ'
            },
            {
                id: 2,
                title: 'Hive Setup and Management',
                description: 'Setting up your first beehive',
                duration: '9:10',
                videoId: 'dQw4w9WgXcQ'
            },
            {
                id: 3,
                title: 'Honey Extraction Process',
                description: 'Safe and efficient honey harvesting',
                duration: '7:30',
                videoId: 'dQw4w9WgXcQ'
            }
        ]
    },
    'dragon-fruit-farming': {
        title: 'Dragon Fruit Cultivation',
        description: 'Discover the secrets of profitable dragon fruit cultivation.',
        videos: [
            {
                id: 1,
                title: 'Dragon Fruit Plant Selection',
                description: 'Choosing the right varieties for your climate',
                duration: '5:45',
                videoId: 'dQw4w9WgXcQ'
            },
            {
                id: 2,
                title: 'Planting and Support Systems',
                description: 'Setting up trellises and planting techniques',
                duration: '8:30',
                videoId: 'dQw4w9WgXcQ'
            },
            {
                id: 3,
                title: 'Care and Maintenance',
                description: 'Ongoing care for healthy dragon fruit plants',
                duration: '6:15',
                videoId: 'dQw4w9WgXcQ'
            }
        ]
    },
    'dairy-farming': {
        title: 'Modern Dairy Farming',
        description: 'Learn modern dairy farming techniques for maximum milk production.',
        videos: [
            {
                id: 1,
                title: 'Cattle Selection and Breeding',
                description: 'Choosing the right dairy cattle breeds',
                duration: '7:20',
                videoId: 'dQw4w9WgXcQ'
            },
            {
                id: 2,
                title: 'Nutrition and Feeding',
                description: 'Optimal feeding strategies for milk production',
                duration: '9:45',
                videoId: 'dQw4w9WgXcQ'
            },
            {
                id: 3,
                title: 'Milking and Health Management',
                description: 'Proper milking techniques and health care',
                duration: '8:10',
                videoId: 'dQw4w9WgXcQ'
            }
        ]
    },
    'organic-farming': {
        title: 'Organic Farming Practices',
        description: 'Master sustainable organic farming practices for healthy crops.',
        videos: [
            {
                id: 1,
                title: 'Soil Health and Composting',
                description: 'Building healthy soil through composting',
                duration: '6:50',
                videoId: 'dQw4w9WgXcQ'
            },
            {
                id: 2,
                title: 'Natural Pest Control',
                description: 'Organic methods for pest management',
                duration: '7:35',
                videoId: 'dQw4w9WgXcQ'
            },
            {
                id: 3,
                title: 'Crop Rotation and Planning',
                description: 'Strategic crop rotation for soil health',
                duration: '5:25',
                videoId: 'dQw4w9WgXcQ'
            }
        ]
    },
    'poultry-farming': {
        title: 'Poultry Farming Essentials',
        description: 'Learn efficient poultry farming for eggs and meat production.',
        videos: [
            {
                id: 1,
                title: 'Poultry Housing Setup',
                description: 'Designing optimal housing for chickens',
                duration: '6:15',
                videoId: 'dQw4w9WgXcQ'
            },
            {
                id: 2,
                title: 'Feeding and Nutrition',
                description: 'Proper nutrition for healthy poultry',
                duration: '5:40',
                videoId: 'dQw4w9WgXcQ'
            },
            {
                id: 3,
                title: 'Disease Prevention',
                description: 'Keeping your flock healthy and productive',
                duration: '7:20',
                videoId: 'dQw4w9WgXcQ'
            }
        ]
    },
    'fish-farming': {
        title: 'Aquaculture and Fish Farming',
        description: 'Master aquaculture techniques for profitable fish farming.',
        videos: [
            {
                id: 1,
                title: 'Pond Design and Construction',
                description: 'Building the perfect fish pond',
                duration: '8:30',
                videoId: 'dQw4w9WgXcQ'
            },
            {
                id: 2,
                title: 'Fish Selection and Stocking',
                description: 'Choosing the right fish species',
                duration: '6:45',
                videoId: 'dQw4w9WgXcQ'
            },
            {
                id: 3,
                title: 'Water Quality Management',
                description: 'Maintaining optimal water conditions',
                duration: '7:15',
                videoId: 'dQw4w9WgXcQ'
            }
        ]
    },
    'goat-farming': {
        title: 'Goat Farming Success',
        description: 'Learn profitable goat farming techniques.',
        videos: [
            {
                id: 1,
                title: 'Goat Breeds and Selection',
                description: 'Choosing the right goat breeds for your farm',
                duration: '5:20',
                videoId: 'dQw4w9WgXcQ'
            },
            {
                id: 2,
                title: 'Housing and Fencing',
                description: 'Setting up proper goat housing',
                duration: '6:30',
                videoId: 'dQw4w9WgXcQ'
            },
            {
                id: 3,
                title: 'Feeding and Health Care',
                description: 'Nutrition and health management for goats',
                duration: '7:45',
                videoId: 'dQw4w9WgXcQ'
            }
        ]
    },
    'vegetable-farming': {
        title: 'Modern Vegetable Farming',
        description: 'Master modern vegetable farming techniques for year-round production.',
        videos: [
            {
                id: 1,
                title: 'Greenhouse Setup',
                description: 'Building and managing greenhouses',
                duration: '9:15',
                videoId: 'dQw4w9WgXcQ'
            },
            {
                id: 2,
                title: 'Seed Selection and Planting',
                description: 'Choosing quality seeds and planting techniques',
                duration: '6:50',
                videoId: 'dQw4w9WgXcQ'
            },
            {
                id: 3,
                title: 'Crop Rotation and Management',
                description: 'Planning and managing vegetable crops',
                duration: '8:20',
                videoId: 'dQw4w9WgXcQ'
            }
        ]
    }
};

// ✅ Replace all intro (first) videos with your YouTube video
for (const key in courseData) {
    if (courseData[key].videos && courseData[key].videos.length > 0) {
        courseData[key].videos[0].videoId = "-6DIaijyt08";
    }
}


// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

// Initialize the application
function initializeApp() {
    // Show loading screen
    showLoadingScreen();
    
    // Initialize mobile menu
    initializeMobileMenu();
    
    // Set active navigation link
    setActiveNavLink();
    
    // Handle hash navigation (for contact section)
    handleHashNavigation();
    
    // Initialize forms
    initializeForms();
    
    // Initialize course detail page if on course-detail.html
    if (window.location.pathname.includes('course-detail.html')) {
        initializeCourseDetail();
    }
    
    // Check if user is logged in
    checkLoginStatus();
    
    // Hide loading screen after 2 seconds
    setTimeout(hideLoadingScreen, 2000);
}

// Loading screen functions
function showLoadingScreen() {
    const loadingScreen = document.getElementById('loading-screen');
    if (loadingScreen) {
        loadingScreen.style.display = 'flex';
    }
}

function hideLoadingScreen() {
    const loadingScreen = document.getElementById('loading-screen');
    if (loadingScreen) {
        loadingScreen.style.opacity = '0';
        setTimeout(() => {
            loadingScreen.style.display = 'none';
        }, 500);
    }
}

// Mobile menu functionality
function initializeMobileMenu() {
    const mobileToggle = document.querySelector('.mobile-menu-toggle');
    const navList = document.querySelector('.nav-list');
    
    if (mobileToggle && navList) {
        mobileToggle.addEventListener('click', function() {
            navList.classList.toggle('active');
            mobileToggle.classList.toggle('active');
        });
        
        // Close mobile menu when clicking on a link
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                navList.classList.remove('active');
                mobileToggle.classList.remove('active');
            });
        });
    }
}

// Form initialization
function initializeForms() {
    // Contact form
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactForm);
    }
    
    // Login form
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLoginForm);
    }
    
    // Registration form
    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
        registerForm.addEventListener('submit', handleRegisterForm);
    }
    
    // Forgot password form
    const forgotPasswordForm = document.getElementById('forgotPasswordForm');
    if (forgotPasswordForm) {
        forgotPasswordForm.addEventListener('submit', handleForgotPasswordForm);
    }
}

// Contact form handler
function handleContactForm(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const name = formData.get('name');
    const email = formData.get('email');
    const message = formData.get('message');
    
    // Simulate form submission
    showNotification('Thank you for your message! We will get back to you soon.', 'success');
    e.target.reset();
}

// Login form handler
function handleLoginForm(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const email = formData.get('email');
    const password = formData.get('password');
    
    // Simulate login process
    showNotification('Logging in...', 'info');
    
    setTimeout(() => {
        // Simulate successful login
        localStorage.setItem('isLoggedIn', 'true');
        localStorage.setItem('userEmail', email);
        isLoggedIn = true;
        
        showNotification('Login successful! Redirecting to dashboard...', 'success');
        
        setTimeout(() => {
            window.location.href = 'dashboard.html';
        }, 1500);
    }, 1000);
}

// Registration form handler
function handleRegisterForm(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const email = formData.get('email');
    const password = formData.get('password');
    const bkashNumber = formData.get('bkashNumber');
    const bkashTransaction = formData.get('bkashTransaction');
    
    // Validate bKash number format
    if (!validateBkashNumber(bkashNumber)) {
        showNotification('Please enter a valid bKash number (01XXXXXXXXX)', 'error');
        return;
    }
    
    // Simulate registration process
    showNotification('Creating your account...', 'info');
    
    setTimeout(() => {
        // Simulate successful registration
        localStorage.setItem('isLoggedIn', 'true');
        localStorage.setItem('userEmail', email);
        isLoggedIn = true;
        
        showNotification('Account created successfully! Redirecting to dashboard...', 'success');
        
        setTimeout(() => {
            window.location.href = 'dashboard.html';
        }, 1500);
    }, 2000);
}

// Forgot password form handler
function handleForgotPasswordForm(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const email = formData.get('email');
    
    // Simulate password reset process
    showNotification('If your email exists, a reset link has been sent.', 'info');
    e.target.reset();
}

// Validate bKash number
function validateBkashNumber(number) {
    const bkashRegex = /^01[3-9]\d{8}$/;
    return bkashRegex.test(number);
}

// Check login status
function checkLoginStatus() {
    const loginStatus = localStorage.getItem('isLoggedIn');
    if (loginStatus === 'true') {
        isLoggedIn = true;
        updateNavigationForLoggedInUser();
    }
}

// Update navigation for logged in user
function updateNavigationForLoggedInUser() {
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        if (link.textContent === 'Login') {
            link.textContent = 'Dashboard';
            link.href = 'dashboard.html';
        }
    });
}

// Logout function
function logout() {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('userEmail');
    isLoggedIn = false;
    showNotification('Logged out successfully!', 'success');
    
    setTimeout(() => {
        window.location.href = 'index.html';
    }, 1000);
}

// Mission popup functions
function openMissionPopup() {
    const popup = document.getElementById('missionPopup');
    if (popup) {
        popup.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }
}

function closeMissionPopup() {
    const popup = document.getElementById('missionPopup');
    if (popup) {
        popup.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
}

// Scroll to contact section
function scrollToContact() {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
        // If we're on the home page, just scroll to contact section
        contactSection.scrollIntoView({ behavior: 'smooth' });
    } else {
        // If we're on another page, navigate to home page first
        window.location.href = 'index.html#contact';
    }
}

// Open course function
function openCourse(courseId) {
    currentCourse = courseId;
    
    // Check if user is logged in
    if (!isLoggedIn) {
        showNotification('Please login to access course content', 'warning');
        setTimeout(() => {
            window.location.href = 'login.html';
        }, 2000);
        return;
    }
    
    // Redirect to course detail page
    window.location.href = `course-detail.html?course=${courseId}`;
}

// Initialize course detail page
function initializeCourseDetail() {
    // Get course from URL parameter
    const urlParams = new URLSearchParams(window.location.search);
    const courseId = urlParams.get('course') || 'mushroom-cultivation';
    
    currentCourse = courseId;
    loadCourseContent(courseId);
}

// Load course content
function loadCourseContent(courseId) {
    const course = courseData[courseId];
    if (!course) {
        showNotification('Course not found', 'error');
        return;
    }
    
    // Update course title and description
    const courseTitle = document.getElementById('courseTitle');
    const courseDescription = document.getElementById('courseDescription');
    
    if (courseTitle) {
        courseTitle.textContent = course.title;
    }
    
    if (courseDescription) {
        courseDescription.textContent = course.description;
    }
    
    // Load video list
    loadVideoList(course.videos);
    
    // Load first video
    if (course.videos.length > 0) {
        loadVideo(course.videos[0]);
    }
}

// Load video list
function loadVideoList(videos) {
    const videoList = document.getElementById('videoList');
    if (!videoList) return;
    
    videoList.innerHTML = '';
    
    videos.forEach((video, index) => {
        const videoItem = document.createElement('div');
        videoItem.className = 'video-item';
        if (index === 0) videoItem.classList.add('active');
        
        videoItem.innerHTML = `
            <i class="fas fa-play-circle"></i>
            <div class="video-item-info">
                <h4>${video.title}</h4>
                <p>${video.description} • ${video.duration}</p>
            </div>
        `;
        
        videoItem.addEventListener('click', () => {
            // Remove active class from all items
            document.querySelectorAll('.video-item').forEach(item => {
                item.classList.remove('active');
            });
            
            // Add active class to clicked item
            videoItem.classList.add('active');
            
            // Load the video
            loadVideo(video);
        });
        
        videoList.appendChild(videoItem);
    });
}

// Load video
function loadVideo(video) {
    const videoPlayer = document.getElementById('courseVideo');
    if (videoPlayer) {
        videoPlayer.src = `https://www.youtube.com/embed/${video.videoId}`;
    }
}

// Notification system
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => notification.remove());
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-message">${message}</span>
            <button class="notification-close" onclick="this.parentElement.parentElement.remove()">&times;</button>
        </div>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${getNotificationColor(type)};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 3000;
        max-width: 400px;
        animation: slideInRight 0.3s ease;
    `;
    
    // Add to document
    document.body.appendChild(notification);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentElement) {
            notification.style.animation = 'slideOutRight 0.3s ease';
            setTimeout(() => {
                if (notification.parentElement) {
                    notification.remove();
                }
            }, 300);
        }
    }, 5000);
}

// Get notification color based on type
function getNotificationColor(type) {
    const colors = {
        success: '#4CAF50',
        error: '#f44336',
        warning: '#ff9800',
        info: '#2196F3'
    };
    return colors[type] || colors.info;
}

// Add CSS animations for notifications
const notificationStyles = document.createElement('style');
notificationStyles.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
    
    .notification-content {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 1rem;
    }
    
    .notification-close {
        background: none;
        border: none;
        color: white;
        font-size: 1.2rem;
        cursor: pointer;
        padding: 0;
        width: 20px;
        height: 20px;
        display: flex;
        align-items: center;
        justify-content: center;
    }
    
    .notification-close:hover {
        opacity: 0.8;
    }
`;
document.head.appendChild(notificationStyles);

// Smooth scrolling for anchor links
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

// Header scroll effect
window.addEventListener('scroll', function() {
    const header = document.querySelector('.header');
    if (header) {
        if (window.scrollY > 100) {
            header.style.background = 'linear-gradient(135deg, rgba(46, 125, 50, 0.95) 0%, rgba(76, 175, 80, 0.95) 100%)';
            header.style.backdropFilter = 'blur(10px)';
        } else {
            header.style.background = 'linear-gradient(135deg, #2E7D32 0%, #4CAF50 100%)';
            header.style.backdropFilter = 'none';
        }
    }
});

// Close popup when clicking outside
window.addEventListener('click', function(e) {
    const popup = document.getElementById('missionPopup');
    if (popup && e.target === popup) {
        closeMissionPopup();
    }
});

// Close popup with Escape key
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeMissionPopup();
    }
});

// Form validation helpers
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function validatePassword(password) {
    return password.length >= 6;
}

// Add form validation to inputs
document.addEventListener('DOMContentLoaded', function() {
    const emailInputs = document.querySelectorAll('input[type="email"]');
    emailInputs.forEach(input => {
        input.addEventListener('blur', function() {
            if (this.value && !validateEmail(this.value)) {
                this.style.borderColor = '#f44336';
                showFieldError(this, 'Please enter a valid email address');
            } else {
                this.style.borderColor = '#4CAF50';
                hideFieldError(this);
            }
        });
    });
    
    const passwordInputs = document.querySelectorAll('input[type="password"]');
    passwordInputs.forEach(input => {
        input.addEventListener('blur', function() {
            if (this.value && !validatePassword(this.value)) {
                this.style.borderColor = '#f44336';
                showFieldError(this, 'Password must be at least 6 characters long');
            } else {
                this.style.borderColor = '#4CAF50';
                hideFieldError(this);
            }
        });
    });
});

// Field error helpers
function showFieldError(field, message) {
    hideFieldError(field);
    const errorDiv = document.createElement('div');
    errorDiv.className = 'field-error';
    errorDiv.textContent = message;
    errorDiv.style.cssText = 'color: #f44336; font-size: 0.8rem; margin-top: 0.25rem;';
    field.parentNode.appendChild(errorDiv);
}

function hideFieldError(field) {
    const existingError = field.parentNode.querySelector('.field-error');
    if (existingError) {
        existingError.remove();
    }
}

// Success stories animation pause on hover
document.addEventListener('DOMContentLoaded', function() {
    const storiesTrack = document.querySelector('.stories-track');
    if (storiesTrack) {
        storiesTrack.addEventListener('mouseenter', function() {
            this.style.animationPlayState = 'paused';
        });
        
        storiesTrack.addEventListener('mouseleave', function() {
            this.style.animationPlayState = 'running';
        });
    }
});

// Lazy loading for images - DISABLED to fix image display issues
// document.addEventListener('DOMContentLoaded', function() {
//     const images = document.querySelectorAll('img[src]');
//     const imageObserver = new IntersectionObserver((entries, observer) => {
//         entries.forEach(entry => {
//             if (entry.isIntersecting) {
//                 const img = entry.target;
//                 
//                 // Only apply lazy loading effect if image hasn't loaded yet
//                 if (!img.complete) {
//                     img.style.opacity = '0';
//                     img.style.transition = 'opacity 0.3s ease';
//                     
//                     img.onload = function() {
//                         this.style.opacity = '1';
//                     };
//                 }
//                 
//                 observer.unobserve(img);
//             }
//         });
//     });
//     
//     images.forEach(img => {
//         // If image is already loaded, don't apply lazy loading
//         if (img.complete) {
//             img.style.opacity = '1';
//         } else {
//             imageObserver.observe(img);
//         }
//     });
// });

// Performance optimization: Debounce scroll events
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

// Apply debounced scroll handler
const debouncedScrollHandler = debounce(function() {
    // Scroll-based animations or effects can be added here
}, 10);

window.addEventListener('scroll', debouncedScrollHandler);

// Service Worker registration for offline functionality (optional)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
        // Uncomment the following lines if you want to add offline functionality
        // navigator.serviceWorker.register('/sw.js')
        //     .then(registration => console.log('SW registered'))
        //     .catch(registrationError => console.log('SW registration failed'));
    });
}

// Navigation active state handling
function setActiveNavLink() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        const href = link.getAttribute('href');
        
        if (href === currentPage || 
            (currentPage === '' && href === 'index.html') ||
            (currentPage === 'index.html' && href === 'index.html')) {
            link.classList.add('active');
        }
    });
}

// Handle hash navigation (for contact section)
function handleHashNavigation() {
    // Check if there's a hash in the URL
    if (window.location.hash === '#contact') {
        // Wait a bit for the page to load, then scroll to contact section
        setTimeout(() => {
            const contactSection = document.getElementById('contact');
            if (contactSection) {
                contactSection.scrollIntoView({ behavior: 'smooth' });
            }
        }, 500);
    }
}

// Export functions for global access
window.openMissionPopup = openMissionPopup;
window.closeMissionPopup = closeMissionPopup;
window.scrollToContact = scrollToContact;
window.openCourse = openCourse;
window.logout = logout;
window.setActiveNavLink = setActiveNavLink;
