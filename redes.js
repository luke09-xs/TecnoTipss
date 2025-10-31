/* === TU SCRIPT (redes.js) === */
document.addEventListener('DOMContentLoaded', function() {

    // --- EFECTO DE TIPEO EN EL SUBTÍTULO ---
    const subtitleElement = document.getElementById('typing-subtitle');
    const textToType = "Tu recurso definitivo para entender el mundo de las redes.";
    let index = 0;

    function type() {
        if (index < textToType.length) {
            subtitleElement.textContent += textToType.charAt(index);
            index++;
            setTimeout(type, 50); // Velocidad de tipeo
        }
    }
    type(); // Iniciar el efecto de tipeo

    // --- BOTÓN DE VOLVER ARRIBA ---
    const backToTopBtn = document.getElementById("backToTopBtn");
    window.onscroll = function() {
        if (document.body.scrollTop > 100 || document.documentElement.scrollTop > 100) {
            backToTopBtn.style.display = "block";
        } else {
            backToTopBtn.style.display = "none";
        }
    };
    backToTopBtn.addEventListener('click', function() {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // --- ANIMACIÓN DE SECCIONES AL HACER SCROLL ---
    const hiddenElements = document.querySelectorAll('.hidden');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, {
        threshold: 0.1 // La animación se activa cuando el 10% del elemento es visible
    });

    hiddenElements.forEach((el) => observer.observe(el));
});