/* ==========================================================================
   KALP CONSUMER PRODUCTS - SITE FUNCTIONALITY
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

    // 1. Sticky Header & Scroll Progress Bar Functionality
    const header = document.querySelector('.site-header');
    const scrollProgress = document.getElementById('scrollProgress');
    
    const handleScroll = () => {
        if (window.scrollY > 40) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        if (scrollProgress) {
            const windowHeight = document.documentElement.scrollHeight - window.innerHeight;
            if (windowHeight > 0) {
                const scrolledPercent = (window.scrollY / windowHeight) * 100;
                scrollProgress.style.width = scrolledPercent + '%';
            }
        }
    };
    
    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial check on load

    // ----------------------------------------------------
    // 2. Mobile Drawer Navigation
    // ----------------------------------------------------
    const mobileToggle = document.getElementById('mobileToggle');
    const mobileDrawer = document.getElementById('mobileDrawer');
    
    // Create backdrop overlay dynamically if it doesn't exist
    let overlay = document.querySelector('.drawer-overlay');
    if (!overlay) {
        overlay = document.createElement('div');
        overlay.className = 'drawer-overlay';
        document.body.appendChild(overlay);
    }

    const toggleDrawer = (forceClose = false) => {
        const isOpen = mobileDrawer.classList.contains('active');
        if (isOpen || forceClose) {
            mobileToggle.classList.remove('active');
            mobileDrawer.classList.remove('active');
            overlay.classList.remove('active');
            document.body.style.overflow = '';
        } else {
            mobileToggle.classList.add('active');
            mobileDrawer.classList.add('active');
            overlay.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    };

    mobileToggle.addEventListener('click', () => toggleDrawer());
    overlay.addEventListener('click', () => toggleDrawer(true));

    // Handle Mobile Dropdown Accordion
    const drawerDropdownToggle = document.querySelector('.drawer-dropdown-toggle');
    const drawerSubmenu = document.querySelector('.drawer-submenu');
    
    if (drawerDropdownToggle && drawerSubmenu) {
        drawerDropdownToggle.addEventListener('click', (e) => {
            e.preventDefault();
            drawerSubmenu.classList.toggle('active');
            const dropIcon = drawerDropdownToggle.querySelector('.dropdown-icon');
            if (dropIcon) {
                dropIcon.style.transform = drawerSubmenu.classList.contains('active') ? 'rotate(180deg)' : '';
            }
        });
    }

    // Close drawer when clicking links that are not dropdown triggers
    const drawerLinks = document.querySelectorAll('.drawer-link:not(.drawer-dropdown-toggle), .drawer-sublink');
    drawerLinks.forEach(link => {
        link.addEventListener('click', () => toggleDrawer(true));
    });

    // ----------------------------------------------------
    // 3. Scroll Reveal Animation using IntersectionObserver
    // ----------------------------------------------------
    const revealElements = document.querySelectorAll('.scroll-reveal');
    
    if ('IntersectionObserver' in window && revealElements.length > 0) {
        const revealCallback = (entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                    observer.unobserve(entry.target); // Run animation once
                }
            });
        };
        
        const revealObserver = new IntersectionObserver(revealCallback, {
            root: null,
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });
        
        revealElements.forEach(element => {
            revealObserver.observe(element);
        });
    } else {
        // Fallback for older browsers
        revealElements.forEach(element => {
            element.classList.add('revealed');
        });
    }

    // ----------------------------------------------------
    // 4. Modal System (Success Feedback)
    // ----------------------------------------------------
    // Create modal elements dynamically
    let modalOverlay = document.querySelector('.modal-overlay');
    if (!modalOverlay) {
        modalOverlay = document.createElement('div');
        modalOverlay.className = 'modal-overlay';
        modalOverlay.innerHTML = `
            <div class="modal-content">
                <svg class="modal-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                    <polyline points="22 4 12 14.01 9 11.01"></polyline>
                </svg>
                <h3 class="modal-title">Inquiry Received</h3>
                <p class="modal-text" id="modalText">Thank you for your submission. Our commercial team will contact you within 24 business hours.</p>
                <button class="modal-btn" id="modalCloseBtn">Done</button>
            </div>
        `;
        document.body.appendChild(modalOverlay);
    }
    
    const modalCloseBtn = document.getElementById('modalCloseBtn');
    const modalText = document.getElementById('modalText');
    
    const showModal = (message) => {
        if (modalText && message) {
            modalText.innerText = message;
        }
        modalOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    };

    const closeModal = () => {
        modalOverlay.classList.remove('active');
        document.body.style.overflow = '';
    };

    if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeModal);
    modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) closeModal();
    });

    // ----------------------------------------------------
    // 5. Form Submissions Handling
    // ----------------------------------------------------
    
    // Product Category Enquiry Form
    const categoryEnquiryForm = document.getElementById('categoryEnquiryForm');
    if (categoryEnquiryForm) {
        categoryEnquiryForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const name = document.getElementById('enquiryName').value.trim();
            const company = document.getElementById('enquiryCompany').value.trim();
            const email = document.getElementById('enquiryEmail').value.trim();
            const product = document.getElementById('enquiryProduct').value;
            
            if (!name || !email || !product) {
                alert('Please fill in all required fields.');
                return;
            }
            
            const msg = `Dear ${name}, thank you for your inquiry regarding ${product}. Our technical and commercial team from Kalp Consumer Products will review your request for ${company ? company : 'your company'} and email you specifications, pricing, and MSDS sheets shortly.`;
            
            showModal(msg);
            categoryEnquiryForm.reset();
        });
    }

    // General Contact Form
    const generalContactForm = document.getElementById('generalContactForm');
    if (generalContactForm) {
        generalContactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const name = document.getElementById('contactName').value.trim();
            const subject = document.getElementById('contactSubject').value.trim();
            
            if (!name || !subject) {
                alert('Please fill in all required fields.');
                return;
            }
            
            const msg = `Thank you, ${name}. Your message regarding "${subject}" has been routed to our corporate office. A representative will contact you shortly.`;
            
            showModal(msg);
            generalContactForm.reset();
        });
    }

    // ----------------------------------------------------
    // 6. Interactive 3D Card Tilt Effect
    // ----------------------------------------------------
    const tiltCards = document.querySelectorAll('.product-card, .specs-card');
    
    tiltCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left; 
            const y = e.clientY - rect.top;  
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = ((centerY - y) / centerY) * 8;
            const rotateY = ((x - centerX) / centerX) * 8;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
        });
    });

    // ----------------------------------------------------
    // 7. Horizontal Interactive Timeline Controller
    // ----------------------------------------------------
    const timelineNodes = document.querySelectorAll('.timeline-node');
    const timelineTrackFill = document.querySelector('.timeline-track-fill');
    const timelineCards = document.querySelectorAll('.timeline-card-content');
    
    if (timelineNodes.length > 0 && timelineTrackFill) {
        const updateTimeline = (activeIndex) => {
            timelineNodes.forEach((node, idx) => {
                if (idx === activeIndex) {
                    node.classList.add('active');
                } else {
                    node.classList.remove('active');
                }
            });
            
            const percent = (activeIndex / (timelineNodes.length - 1)) * 100;
            timelineTrackFill.style.width = percent + '%';
            
            timelineCards.forEach((card, idx) => {
                if (idx === activeIndex) {
                    card.classList.add('active');
                } else {
                    card.classList.remove('active');
                }
            });
        };
        
        timelineNodes.forEach((node, idx) => {
            node.addEventListener('click', () => {
                updateTimeline(idx);
            });
        });
        
        updateTimeline(0);
    }

    // ----------------------------------------------------
    // 8. Products Dropdown Link Click-Close Handler
    // ----------------------------------------------------
    const dropdownMenuLinks = document.querySelectorAll('.dropdown-menu a');
    dropdownMenuLinks.forEach(link => {
        link.addEventListener('click', () => {
            const dropdownMenu = link.closest('.dropdown-menu');
            if (dropdownMenu) {
                dropdownMenu.style.opacity = '0';
                dropdownMenu.style.visibility = 'hidden';
                dropdownMenu.style.transform = 'translateX(-50%) translateY(10px)';
                
                setTimeout(() => {
                    dropdownMenu.style.opacity = '';
                    dropdownMenu.style.visibility = '';
                    dropdownMenu.style.transform = '';
                }, 400);
            }
        });
    });
});
