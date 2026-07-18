document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Menu Toggle
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');
    
    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            menuToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
            
            // Toggle body scroll locking when menu is open
            if (navMenu.classList.contains('active')) {
                document.body.style.overflow = 'hidden';
            } else {
                document.body.style.overflow = '';
            }
        });

        // Close menu when clicking a nav link
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                menuToggle.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
    }

    // 2. Sticky Navbar Scroll Effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 3. Scroll Reveal Animations & Active Navbar Tracking
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');

    // Scroll reveal observer
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    // Active link observer
    const activeSectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    } else {
                        link.classList.remove('active');
                    }
                });
            }
        });
    }, {
        threshold: 0.3,
        rootMargin: '-20% 0px -50% 0px'
    });

    sections.forEach(section => {
        revealObserver.observe(section);
        activeSectionObserver.observe(section);
    });

    // 4. Form Validation and Mock Submission Feedback
    const contactForm = document.getElementById('contactForm');
    const emailInput = document.getElementById('formEmail');
    const emailValidationMsg = document.getElementById('emailValidationMsg');
    const formFeedback = document.getElementById('formFeedback');
    const submitBtn = document.getElementById('submitBtn');

    if (contactForm && emailInput) {
        // Email validation regex
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        const validateEmail = () => {
            const emailValue = emailInput.value.trim();
            if (emailValue === '') {
                emailValidationMsg.textContent = '';
                emailValidationMsg.className = 'validation-message';
                return false;
            } else if (!emailRegex.test(emailValue)) {
                emailValidationMsg.textContent = 'Please enter a valid email address.';
                emailValidationMsg.className = 'validation-message error';
                return false;
            } else {
                emailValidationMsg.textContent = 'Email address looks valid.';
                emailValidationMsg.className = 'validation-message success';
                return true;
            }
        };

        emailInput.addEventListener('input', validateEmail);
        emailInput.addEventListener('blur', validateEmail);

        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Clear previous feedback
            formFeedback.style.display = '';
            formFeedback.textContent = '';
            formFeedback.className = 'form-feedback';

            const isEmailValid = validateEmail();
            const nameInput = document.getElementById('formName');
            const messageInput = document.getElementById('formMessage');

            if (!nameInput.value.trim() || !messageInput.value.trim()) {
                formFeedback.textContent = 'Please fill out all required fields.';
                formFeedback.classList.add('error');
                return;
            }

            if (!isEmailValid) {
                formFeedback.textContent = 'Please correct the email format error before sending.';
                formFeedback.classList.add('error');
                return;
            }

            // Visual loading state
            const originalBtnContent = submitBtn.innerHTML;
            submitBtn.disabled = true;
            submitBtn.innerHTML = `
                <span>Sending...</span>
                <svg class="btn-icon spinning" viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round" style="animation: spin 1s linear infinite;">
                    <line x1="12" y1="2" x2="12" y2="6"></line>
                    <line x1="12" y1="18" x2="12" y2="22"></line>
                    <line x1="4.93" y1="4.93" x2="7.76" y2="7.76"></line>
                    <line x1="16.24" y1="16.24" x2="19.07" y2="19.07"></line>
                    <line x1="2" y1="12" x2="6" y2="12"></line>
                    <line x1="18" y1="12" x2="22" y2="12"></line>
                    <line x1="4.93" y1="19.07" x2="7.76" y2="16.24"></line>
                    <line x1="16.24" y1="7.76" x2="19.07" y2="4.93"></line>
                </svg>
            `;

            // Inject CSS spin animation dynamically if not present
            if (!document.getElementById('spinStyle')) {
                const style = document.createElement('style');
                style.id = 'spinStyle';
                style.innerHTML = `@keyframes spin { 100% { transform: rotate(360deg); } }`;
                document.head.appendChild(style);
            }

            // Mock API delay (1.5 seconds)
            setTimeout(() => {
                // Success response UI update
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalBtnContent;
                
                formFeedback.textContent = 'Thank you! Your message has been sent successfully. I will get back to you soon.';
                formFeedback.classList.add('success');

                // Clear input fields
                contactForm.reset();
                emailValidationMsg.textContent = '';
                emailValidationMsg.className = 'validation-message';
            }, 1500);
        });
    }
});
