// Contador de días, horas y minutos juntos
// Fecha de inicio: 3 de junio de 2025

function updateRelationshipCounter() {
    const startDate = new Date('June 3, 2025 00:00:00').getTime();
    const now = new Date().getTime();
    const difference = now - startDate;

    if (difference > 0) {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));

        document.getElementById('days-together').textContent = days;
        document.getElementById('hours-together').textContent = hours;
        document.getElementById('minutes-together').textContent = minutes;
    } else {
        // Aún no ha llegado la fecha
        document.getElementById('days-together').textContent = '0';
        document.getElementById('hours-together').textContent = '0';
        document.getElementById('minutes-together').textContent = '0';
    }
}

// Actualizar al cargar la página
document.addEventListener('DOMContentLoaded', function() {
    updateRelationshipCounter();
    // Actualizar cada minuto
    setInterval(updateRelationshipCounter, 60000);
});
