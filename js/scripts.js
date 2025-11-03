document.addEventListener('DOMContentLoaded', () => {
    // Initialize AOS animations
    AOS.init({
        duration: 800,
        easing: 'ease-in-out',
        once: true,
        mirror: false,
    });

    // Highlight active menu item on scroll
    const sections = document.querySelectorAll('section, header');
    const navLinks = document.querySelectorAll('#sidebar .components li a');

    function activateMenu() {
        let scrollPos = window.scrollY || window.pageYOffset;

        sections.forEach(section => {
            if (section.offsetTop <= scrollPos + 100 && (section.offsetTop + section.offsetHeight) > scrollPos + 100) {
                navLinks.forEach(link => {
                    link.parentElement.classList.remove('active');
                    if (link.getAttribute('href').substring(1) === section.id) {
                        link.parentElement.classList.add('active');
                    }
                });
            }
        });
    }

    window.addEventListener('scroll', activateMenu);

    // Smooth scroll for nav links
    navLinks.forEach(link => {
        link.addEventListener('click', e => {
            e.preventDefault();
            const targetId = link.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            if (targetSection) {
                window.scrollTo({
                    top: targetSection.offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Chat button click handler (placeholder)
    const chatButton = document.querySelector('.chat-button');
    chatButton.addEventListener('click', () => {
        alert('Chat feature coming soon!');
    });
});
