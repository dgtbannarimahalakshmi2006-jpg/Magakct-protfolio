document.addEventListener('DOMContentLoaded', () => {
    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // Mobile Menu Toggle (Basic implementation)
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
            if (navLinks.style.display === 'flex') {
                navLinks.style.flexDirection = 'column';
                navLinks.style.position = 'absolute';
                navLinks.style.top = '70px';
                navLinks.style.right = '0';
                navLinks.style.width = '100%';
                navLinks.style.background = 'rgba(15, 23, 42, 0.98)';
                navLinks.style.padding = '20px';
                navLinks.style.textAlign = 'center';
            }
        });
    }

    // Scroll Animation for Header
    window.addEventListener('scroll', () => {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 50) {
            navbar.style.boxShadow = '0 2px 20px rgba(0,0,0,0.3)';
        } else {
            navbar.style.boxShadow = 'none';
        }
    });

    // Modal Functionality
    // Modal Functionality
    function setupModal(modalId, btnId) {
        const modal = document.getElementById(modalId);
        const btn = document.getElementById(btnId);
        const span = modal ? modal.querySelector('.close-modal') : null;

        if (modal && btn && span) {
            // Open the modal
            btn.addEventListener('click', () => {
                modal.style.display = "block";
                // Force reflow
                void modal.offsetWidth;
                modal.classList.add('active');
                document.body.style.overflow = 'hidden'; // Prevent scrolling
            });

            // Close function
            const closeModal = () => {
                modal.classList.remove('active');
                setTimeout(() => {
                    modal.style.display = "none";
                    document.body.style.overflow = 'auto'; // Re-enable scrolling
                }, 300); // Wait for transition
            };

            // Close via X button
            span.addEventListener('click', closeModal);

            // Close via clicking outside
            window.addEventListener('click', (event) => {
                if (event.target == modal) {
                    closeModal();
                }
            });
        }
    }

    // Initialize modals
    setupModal('garmentModal', 'garment-designing-card');
    setupModal('patternModal', 'pattern-making-card');
    setupModal('drapingModal', 'draping-card');
    setupModal('sewingModal', 'sewing-card');
    setupModal('embroideryModal', 'embroidery-card');
    setupModal('fashionIllustrationModal', 'fashion-illustration-card');
    setupModal('teamManagementModal', 'team-management-card');
    setupModal('eventPlanningModal', 'event-planning-card');
    setupModal('publicSpeakingModal', 'public-speaking-card');

    // Initialize assignment modals


});

