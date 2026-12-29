// Initialize Lucide Icons
if (typeof lucide !== 'undefined') {
    lucide.createIcons();
}

// Mobile Navigation Toggle
function toggleMenu() {
    const menu = document.getElementById('mobile-menu');
    const icon = document.getElementById('menu-icon');
    if (!menu) return;
    const isHidden = menu.classList.toggle('hidden');
    if (icon) {
        icon.setAttribute('data-lucide', isHidden ? 'menu' : 'x');
        if (typeof lucide !== 'undefined') lucide.createIcons();
    }
}

// Independent Carousel Logic
function moveCarousel(trackId, direction) {
    const track = document.getElementById(trackId);
    if (!track) return;

    const slides = track.querySelectorAll('.carousel-slide');
    if (!slides.length) return;

    let current = parseInt(track.getAttribute('data-current') || '0', 10);
    current += direction;
    if (current < 0) current = slides.length - 1;
    if (current >= slides.length) current = 0;

    track.setAttribute('data-current', current);
    track.style.transform = `translateX(-${current * 100}%)`;
}

// Auto-rotation for all standard carousels
setInterval(() => {
    document.querySelectorAll('.carousel-track').forEach(track => {
        if (track.id) moveCarousel(track.id, 1);
    });
}, 6000);

// Leadership Carousel (with dots & pause on hover)
(() => {
    const carousel = document.getElementById('leadership-carousel');
    if (!carousel) return;

    const track = carousel.querySelector('[data-carousel-track]');
    const dots = Array.from(carousel.querySelectorAll('[data-carousel-dots] button'));
    const total = dots.length;
    let index = 0;
    let timer;

    function goTo(nextIndex) {
        index = (nextIndex + total) % total;
        track.style.transform = `translateX(-${index * 100}%)`;
        dots.forEach((dot, i) => {
            dot.classList.toggle('bg-white', i === index);
            dot.classList.toggle('bg-white/40', i !== index);
        });
    }

    function startAuto() {
        stopAuto();
        timer = setInterval(() => goTo(index + 1), 6000);
    }

    function stopAuto() {
        clearInterval(timer);
    }

    const prevBtn = carousel.querySelector('[data-carousel-prev]');
    const nextBtn = carousel.querySelector('[data-carousel-next]');
    if (prevBtn) prevBtn.addEventListener('click', () => { goTo(index - 1); startAuto(); });
    if (nextBtn) nextBtn.addEventListener('click', () => { goTo(index + 1); startAuto(); });
    dots.forEach((dot, i) => dot.addEventListener('click', () => { goTo(i); startAuto(); }));

    carousel.addEventListener('mouseenter', stopAuto);
    carousel.addEventListener('mouseleave', startAuto);
    startAuto();
})();



