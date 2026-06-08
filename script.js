// Sélection des éléments
const burger = document.querySelector('.burger');
const navLinks = document.querySelector('.nav-links');
const navItems = document.querySelectorAll('.nav-links a');

// 1. OUVRIR / FERMER le menu burger
burger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    
    // Change le symbole ☰ en X quand ouvert
    if(navLinks.classList.contains('active')) {
        burger.innerHTML = '&#10005;'; // X
    } else {
        burger.innerHTML = '&#9776;'; // ☰
    }
});

// 2. FERMER le menu quand on clique sur un lien
navItems.forEach(item => {
    item.addEventListener('click', () => {
        navLinks.classList.remove('active');
        burger.innerHTML = '&#9776;'; // remet ☰
    });
});

// 3. EFFET SCROLL sur la navbar
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if(window.scrollY > 50) {
        navbar.style.padding = '10px 50px';
        navbar.style.background = 'rgba(10, 10, 10, 0.98)';
    } else {
        navbar.style.padding = '20px 50px';
        navbar.style.background = 'rgba(10, 10, 10, 0.95)';
    }
});

// 4. FERMER le menu si on clique en dehors
document.addEventListener('click', (e) => {
    if(!e.target.closest('.navbar') && navLinks.classList.contains('active')) {
        navLinks.classList.remove('active');
        burger.innerHTML = '&#9776;';
    }
});