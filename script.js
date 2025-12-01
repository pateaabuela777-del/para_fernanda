// Función para mostrar/ocultar secciones
function showSection(sectionId) {
    // Ocultar todas las secciones
    const sections = document.querySelectorAll('.section');
    sections.forEach(section => {
        section.classList.remove('active');
    });

    // Mostrar la sección seleccionada
    const selectedSection = document.getElementById(sectionId);
    if (selectedSection) {
        selectedSection.classList.add('active');
    }

    // Scroll al top
    window.scrollTo(0, 0);
}

// Función para ir a la página de juegos
function goToGames() {
    window.location.href = 'fer.html';
}

// Ir directamente al quiz (abre fer.html y apunta al hash #quiz)
function goToQuiz() {
    window.location.href = 'fer.html#quiz';
}

// Función para expandir/contraer respuestas
function toggleAnswer(button) {
    button.classList.toggle('active');
    const answer = button.nextElementSibling;
    answer.classList.toggle('show');
}

// Inicializar con la portada activa
document.addEventListener('DOMContentLoaded', function() {
    showSection('portada');
    
    // Añadir sonido opcional al hacer clic en botones (comentado)
    // const buttons = document.querySelectorAll('.btn');
    // buttons.forEach(button => {
    //     button.addEventListener('click', function() {
    //         // Aquí puedes añadir un sonido si lo deseas
    //     });
    // });
});

// --- Vista completa de fotos (hover / touch) ---
function openPhoto(src) {
    const modal = document.getElementById('photoModal');
    const img = document.getElementById('photoModalImg');
    if (!modal || !img) return;
    img.src = src;
    modal.style.display = 'flex';
}

function closePhoto() {
    const modal = document.getElementById('photoModal');
    const img = document.getElementById('photoModalImg');
    if (!modal || !img) return;
    img.src = '';
    modal.style.display = 'none';
}

// Adjuntar listeners a imágenes de la galería (solo click/tap)
document.addEventListener('DOMContentLoaded', function() {
    const imgs = document.querySelectorAll('.photo-item img');
    imgs.forEach(img => {
        // Mostrar al hacer click/tap
        img.addEventListener('click', (e) => {
            openPhoto(e.currentTarget.src);
        });
    });
});
