const sections = document.querySelectorAll('.section, header');

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
    if (entry.isIntersecting) {
        entry.target.classList.add('reveal');
    }
    });
}, { threshold: 0.2 });

sections.forEach(sec => {
    sec.classList.add('hidden-section');
    observer.observe(sec);
});