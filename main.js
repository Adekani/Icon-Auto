document.addEventListener('DOMContentLoaded', () => {
    
    // --- Mobile Menu Toggle ---
    const mobileBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const navBar = document.getElementById('navbar');

    if (mobileBtn) {
        mobileBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
            // Change icon from bars to times
            const icon = mobileBtn.querySelector('i');
            if(mobileMenu.classList.contains('hidden')) {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            } else {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            }
        });
    }

    // --- Navbar Scroll Effect ---
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navBar.classList.add('shadow-lg', 'bg-brand-black');
            navBar.classList.remove('bg-brand-black/90');
        } else {
            navBar.classList.remove('shadow-lg', 'bg-brand-black');
            navBar.classList.add('bg-brand-black/90');
        }
    });

    // --- Intersection Observer for Scroll Animations ---
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target); // Only animate once
            }
        });
    }, observerOptions);

    const revealElements = document.querySelectorAll('.reveal-on-scroll');
    revealElements.forEach(el => observer.observe(el));


    // --- Contact Form to WhatsApp Logic ---
    const contactForm = document.getElementById('whatsapp-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const name = document.getElementById('name').value;
            const subject = document.getElementById('subject').value;
            const message = document.getElementById('message').value;

            // Format: Good day Icon Automotive, [Name] here. Regarding [Subject]: [Message]
            const finalMessage = `Good day Icon Automotive, ${name} here. Regarding ${subject}: ${message}`;
            
            // Encode for URL
            const encodedMessage = encodeURIComponent(finalMessage);
            const phoneNumber = "2347085060716";
            
            // Redirect
            window.open(`https://wa.me/${phoneNumber}?text=${encodedMessage}`, '_blank');
        });
    }

    // --- Console Branding ---
    console.log("%c ICON AUTOMOTIVE ", "background: #020202; color: #E60002; font-size: 20px; font-weight: bold; padding: 10px; border: 2px solid #E60002;");
    console.log("Website by Adekani");
});