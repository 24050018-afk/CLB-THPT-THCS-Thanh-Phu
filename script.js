// --- Xử lý Banner lướt ngang ---
const slider = document.getElementById('slider');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
let currentIdx = 0;

function moveSlider() {
    slider.style.transform = `translateX(-${currentIdx * 50}%)`;
}

nextBtn.addEventListener('click', () => {
    currentIdx = (currentIdx === 1) ? 0 : 1; // Chuyển qua lại giữa 2 slide
    moveSlider();
});

prevBtn.addEventListener('click', () => {
    currentIdx = (currentIdx === 0) ? 1 : 0;
    moveSlider();
});

// Tự động lướt sau mỗi 6 giây
setInterval(() => {
    currentIdx = (currentIdx === 1) ? 0 : 1;
    moveSlider();
}, 6000);

// --- Hiệu ứng Navbar khi cuộn trang ---
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// --- Hiệu ứng xuất hiện khi cuộn (Scroll Reveal) ---
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.sport-card').forEach(card => {
    card.style.opacity = "0";
    card.style.transform = "translateY(50px)";
    card.style.transition = "all 1s ease-out";
    observer.observe(card);
});