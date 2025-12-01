// ==================== VARIABLES GLOBALES ====================

// Quiz - 28 PREGUNTAS
const quizData = [
    {
        question: "¿En qué mes nos conocimos?",
        options: ["Enero", "Marzo", "Junio", "Octubre"],
        correct: 2
    },
    {
        question: "¿Cuál es mi color favorito?",
        options: ["Rojo", "Azul", "Verde", "Amarillo"],
        correct: 0
    },
    {
        question: "¿Cuál es mi comida favorita?",
        options: ["Pizza", "lazaña", "Sushi", "Hamburguesa"],
        correct: 1
    },
    {
        question: "¿Cuándo es mi cumpleaños?",
        options: ["Febrero 20", "Octubre 24", "Marzo 10", "Abril 25"],
        correct: 1
    },
    {
        question: "¿Cuál es el lugar que más me gustaria ir contigo?",
        options: ["Playa", "Montaña", "Centro comercial", "Cine"],
        correct: 0
    },
    {
        question: "¿Cual fue nuestro primer juego?",
        options: ["Roblox", "Free", "Fornite", "Clach"],
        correct: 0
    },
    {
        question: "¿Cuál es mi serie favorita?",
        options: ["Stranger Things", "Breaking Bad", "The Office", "Jujutsu kaisen"],
        correct: 3
    },
    {
        question: "¿Qué animal es mi favorito?",
        options: ["Gato", "Perro", "Pajaro", "Conejo"],
        correct: 0
    },
    {
        question: "¿Cuál es mi bebida favorita?",
        options: ["Agua", "Té", "Jugo", "Refresco"],
        correct: 0
    },
    {
        question: "¿Cuántas mascotas tengo?",
        options: ["Una", "Dos", "Tres", "Cuatro"],
        correct: 3
    },
    {
        question: "¿Cuál es mi libro favorito?",
        options: ["El Quijote", "Orgullo y Prejuicio", "Cien Años de Soledad", "Avenger civili war"],
        correct: 3
    },
    {
        question: "¿Cuál es mi película favorita?",
        options: ["Titanic", "El Notebook", "Cars", "El Rey León"],
        correct: 2
    },
    {
        question: "¿Cuál es mi hobby favorito?",
        options: ["Leer", "Futbol", "Viajar", "Cocinar"],
        correct: 1
    },
    {
        question: "¿En qué mes es nuestro aniversario?",
        options: ["Febrero", "Junio", "Agosto", "Diciembre"],
        correct: 1
    },
    {
        question: "¿Cuál es mi canción favorita?",
        options: ["Bohemian Rhapsody", "Shape of You", "M.A.I", "Despacito"],
        correct: 2
    },
    {
        question: "¿Cuál es mi deporte favorito?",
        options: ["Fútbol", "Baloncesto", "Natación", "Tenis"],
        correct: 0
    },
    {
        question: "¿Cuál es mi postre favorito?",
        options: ["Pastel de chocolate", "Flan", "Helado", "Manjarate"],
        correct: 3
    },
    {
        question: "¿Cuál es mi idioma quiero aprender?",
        options: ["Inglés", "Francés", "Aleman", "Portugués"],
        correct: 2
    },
    {
        question: "¿Qué tipo de música me gusta más?",
        options: ["Rock", "Pop", "Reggaeton", "Clásica"],
        correct: 1
    },
    {
        question: "¿Cuál es mi país que más quiero visitar?",
        options: ["Japón", "Italia", "Mexico", "Australia"],
        correct: 2
    },
    {
        question: "¿Cuál es mi número de la suerte?",
        options: ["7", "13", "21", "24"],
        correct: 3
    },
    {
        question: "¿Cuántas veces me da ganas de besarte?",
        options: ["Menos de 5", "Entre 5 y 10", "Entre 10 y 20", "Siempre"],
        correct: 3
    },
    {
        question: "¿Cuál es mi sueño más grande?",
        options: ["Viajar el mundo", "Tener una familia", "Ser exitoso", "Vivir tranquilo"],
        correct: 1
    },
    {
        question: "¿Cuál es mi flor favorita?",
        options: ["Rosa", "Lirio", "Cualquiera que sea tuya", "Orquídea"],
        correct: 2
    },
    {
        question: "¿Cuál es mi estación favorita del año?",
        options: ["Primavera", "Verano", "Otoño", "Invierno"],
        correct: 3
    },
    {
        question: "¿Qué me hace más feliz?",
        options: ["Dinero", "Tiempo contigo", "Éxito profesional", "Amigos"],
        correct: 1
    },
    {
        question: "¿Cuál es mi promesa más importante para ti?",
        options: ["Amarte siempre", "Apoyarte", "Estar a tu lado", "Todas las anteriores"],
        correct: 3
    },
    {
        question: "¿Cuántos años llevo contigo?",
        options: ["Menos de 1 año", "Entre 1 y 2 años", "Más de 2 años", "Toda la vida"],
        correct: 0
    }
];

// Juego de Memoria 1 - PAREJAS
const memoryPairs1 = [
    { emoji: '💕', pair: 'love1' },
    { emoji: '💑', pair: 'couple' },
    { emoji: '💏', pair: 'kiss' },
    { emoji: '🌹', pair: 'rose' },
    { emoji: '💍', pair: 'ring' },
    { emoji: '💝', pair: 'gift' },
    { emoji: '💐', pair: 'flowers' },
    { emoji: '💞', pair: 'hearts' }
];

// Juego de Memoria 2 - AMOR
const memoryPairs2 = [
    { emoji: '😍', pair: 'heart_eyes' },
    { emoji: '🥰', pair: 'love_face' },
    { emoji: '😘', pair: 'kiss_face' },
    { emoji: '🤍', pair: 'white_heart' },
    { emoji: '❤️', pair: 'red_heart' },
    { emoji: '💗', pair: 'growing_heart' },
    { emoji: '💖', pair: 'sparkling_heart' },
    { emoji: '💘', pair: 'cupid_arrow' }
];

// Estado del Quiz
let currentQuestion = 0;
let quizScore = 0;
let userAnswers = [];
let quizStarted = false;

// Estado de Juegos de Memoria
let memoryFlipped1 = [];
let memoryMatched1 = [];
let memoryScore1 = 0;
let canFlip1 = true;

let memoryFlipped2 = [];
let memoryMatched2 = [];
let memoryScore2 = 0;
let canFlip2 = true;

// ==================== FUNCIONES DE NAVEGACIÓN ====================

function showSection(sectionId) {
    const sections = document.querySelectorAll('.section');
    sections.forEach(section => section.classList.remove('active'));
    document.getElementById(sectionId).classList.add('active');
    window.scrollTo(0, 0);
    // Ensure background audio (if present) continues playing when switching sections
    try {
        const bg = document.getElementById('bgMusic');
        // mwIsPlaying is defined in music-widget.js — if present, use it to decide resume
        const shouldResume = (typeof mwIsPlaying !== 'undefined') ? mwIsPlaying : false;
        if (bg && bg.src && bg.paused && shouldResume) {
            bg.play().catch(() => {});
        }
    } catch (e) {}
}

// Add a quick navigation button to the card that links directly to `carta.html`.
function addCartaShortcutToSection(sectionId) {
    try {
        const section = document.getElementById(sectionId);
        if (!section) return;
        // find the card/container where buttons usually live
        const container = section.querySelector('.card') || section;
        if (!container) return;
        // Avoid adding duplicate button
        if (container.querySelector('.btn-carta-shortcut')) return;

        const btn = document.createElement('button');
        btn.className = 'btn-carta-shortcut btn btn-primary';
        btn.textContent = 'Ir a Carta ❤️';
        btn.title = 'Ir directamente a la carta';
        btn.onclick = () => { window.location.href = 'carta.html'; };
        // Prefer adding right after a header if present (game, quiz or drawing sections)
        const header = container.querySelector('.game-header, .quiz-header, .drawing-header');
        if (header && header.parentNode) {
            header.parentNode.insertBefore(btn, header.nextSibling);
        } else {
            // Fallback: add at the top of the container
            container.insertBefore(btn, container.firstChild);
        }
    } catch (e) {}
}

// Checks if we should show the carta shortcut: only after user has finished the quiz and read the carta once
function checkShowCartaShortcut() {
    try {
        const hasReadCarta = localStorage.getItem('hasReadCarta') === '1';
        const quizCompleted = localStorage.getItem('quizCompleted') === '1';
        if (!quizCompleted || !hasReadCarta) return;
        // Add shortcut to the sections that are minigames: memoryGame1, memoryGame2, drawingArea, quiz
        const targetSections = ['memoryGame1', 'memoryGame2', 'drawingArea', 'quiz'];
        targetSections.forEach(sid => addCartaShortcutToSection(sid));
    } catch (e) {}
}

function goToMenu() {
    showSection('menu');
    resetAll();
}

function goToHome() {
    window.location.href = 'index.html';
}

// [Música: eliminada por preferencia del usuario]

// ==================== FUNCIONES DEL QUIZ ====================

function startQuiz() {
    currentQuestion = 0;
    quizScore = 0;
    userAnswers = new Array(quizData.length).fill(null);
    quizStarted = true;
    showSection('quiz');
    loadQuestion();
}

function loadQuestion() {
    const question = quizData[currentQuestion];
    document.getElementById('questionTitle').textContent = `Pregunta ${currentQuestion + 1}`;
    document.getElementById('questionText').textContent = question.question;
    document.getElementById('questionCount').textContent = `${currentQuestion + 1}/${quizData.length}`;
    
    // Actualizar barra de progreso
    const progress = ((currentQuestion + 1) / quizData.length) * 100;
    document.getElementById('progressFill').style.width = progress + '%';
    
    // Cargar opciones
    const optionBtns = document.querySelectorAll('.option-btn');
    optionBtns.forEach((btn, index) => {
        btn.textContent = question.options[index];
        btn.classList.remove('selected', 'correct', 'incorrect');
        
        if (userAnswers[currentQuestion] === index) {
            btn.classList.add('selected');
        }
    });
    
    // Actualizar botones de navegación
    document.getElementById('prevBtn').disabled = currentQuestion === 0;
    document.getElementById('nextBtn').textContent = currentQuestion === quizData.length - 1 ? 'Terminar' : 'Siguiente →';
}

function selectOption(btn, index) {
    userAnswers[currentQuestion] = index;
    
    // Remover selecciones previas
    document.querySelectorAll('.option-btn').forEach(b => {
        b.classList.remove('selected', 'correct', 'incorrect');
    });
    
    // Marcar la opción seleccionada
    btn.classList.add('selected');
}

function previousQuestion() {
    if (currentQuestion > 0) {
        currentQuestion--;
        loadQuestion();
    }
}

function nextQuestion() {
    if (currentQuestion < quizData.length - 1) {
        currentQuestion++;
        loadQuestion();
    } else {
        finishQuiz();
    }
}

function finishQuiz() {
    // Calcular puntuación
    quizScore = 0;
    userAnswers.forEach((answer, index) => {
        if (answer === quizData[index].correct) {
            quizScore++;
        }
    });
    
    showResults();
    // Mark quiz as completed so the carta can be unlocked and shortcuts shown
    try { localStorage.setItem('quizCompleted', '1'); } catch (e) {}
    try { checkShowCartaShortcut(); } catch (e) {}
}

function showResults() {
    document.getElementById('finalScore').textContent = quizScore;
    
    let message = '';
    const percentage = (quizScore / quizData.length) * 100;
    
    if (percentage === 100) {
        message = "¡Perfecto! ¡Eres increíble! 💯";
    } else if (percentage >= 85) {
        message = "¡Excelente! ¡Me conoces muy bien! 🌟";
    } else if (percentage >= 70) {
        message = "¡Muy bien! ¡Conoces mis secretos! 😊";
    } else if (percentage >= 50) {
        message = "¡Bien hecho! ¡Seguimos aprendiendo juntos! 💕";
    } else {
        message = "¡Espera! ¡Necesitas conocerme más! 😂";
    }
    
    document.getElementById('resultMessage').textContent = message;
    
    // Detalles de respuestas
    let details = '<h3>Resumen:</h3>';
    details += `<p>Correctas: ${quizScore} de ${quizData.length}</p>`;
    details += `<p>Porcentaje: ${percentage.toFixed(1)}%</p>`;
    details += '<h3 style="margin-top:15px;">Respuestas Detalladas:</h3>';
    details += '<div style="text-align:left; max-height:200px; overflow-y:auto;">';
    
    // Agregar desglose pregunta por pregunta
    quizData.forEach((q, idx) => {
        const userAnswer = userAnswers[idx];
        const isCorrect = userAnswer === q.correct;
        const userText = userAnswer !== undefined ? q.options[userAnswer] : 'No respondida';
        const correctText = q.options[q.correct];
        
        if (isCorrect) {
            details += `<p style="color:green;margin:5px 0;"><strong>P${idx+1}:</strong> ✓ ${userText}</p>`;
        } else {
            details += `<p style="color:red;margin:5px 0;"><strong>P${idx+1}:</strong> ✗ ${userText} (Correcta: ${correctText})</p>`;
        }
    });
    
    details += '</div>';
    document.getElementById('resultsDetails').innerHTML = details;
    
    showSection('quizResults');
}

// ==================== FUNCIONES DEL JUEGO DE MEMORIA 1 ====================

function startMemoryGame1() {
    memoryFlipped1 = [];
    memoryMatched1 = [];
    memoryScore1 = 0;
    canFlip1 = true;
    document.getElementById('memoryScore1').textContent = '0';
    document.getElementById('memoryInfo1').textContent = 'Haz clic en las cartas para encontrar los pares románticos.';
    
    // Crear grid
    const grid = document.getElementById('memoryGrid1');
    grid.innerHTML = '';
    
    // Duplicar pares y mezclar
    const cards = [...memoryPairs1, ...memoryPairs1].sort(() => Math.random() - 0.5);
    
    cards.forEach((card, index) => {
        const cardElement = document.createElement('div');
        cardElement.className = 'memory-card';
        cardElement.innerHTML = '?';
        cardElement.dataset.index = index;
        cardElement.dataset.pair = card.pair;
        cardElement.onclick = () => flipMemoryCard1(cardElement);
        grid.appendChild(cardElement);
    });
    
    showSection('memoryGame1');
}

function flipMemoryCard1(card) {
    if (!canFlip1 || card.classList.contains('flipped') || card.classList.contains('matched')) {
        return;
    }
    
    const cardData = memoryPairs1.find(p => p.pair === card.dataset.pair);
    card.innerHTML = cardData.emoji;
    card.classList.add('flipped');
    memoryFlipped1.push(card);
    
    if (memoryFlipped1.length === 2) {
        canFlip1 = false;
        checkMemoryMatch1();
    }
}

function checkMemoryMatch1() {
    const [card1, card2] = memoryFlipped1;
    const isMatch = card1.dataset.pair === card2.dataset.pair;
    
    if (isMatch) {
        memoryScore1 += 10;
        document.getElementById('memoryScore1').textContent = memoryScore1;
        card1.classList.add('matched');
        card2.classList.add('matched');
        memoryFlipped1 = [];
        canFlip1 = true;
        
        if (document.querySelectorAll('#memoryGrid1 .memory-card.matched').length === memoryPairs1.length * 2) {
            document.getElementById('memoryInfo1').textContent = `¡Ganaste! ¡Puntuación: ${memoryScore1}! 🎉`;
        }
    } else {
        setTimeout(() => {
            card1.classList.remove('flipped');
            card2.classList.remove('flipped');
            card1.innerHTML = '?';
            card2.innerHTML = '?';
            memoryFlipped1 = [];
            canFlip1 = true;
        }, 1000);
    }
}

// ==================== FUNCIONES DEL JUEGO DE MEMORIA 2 ====================

function startMemoryGame2() {
    memoryFlipped2 = [];
    memoryMatched2 = [];
    memoryScore2 = 0;
    canFlip2 = true;
    document.getElementById('memoryScore2').textContent = '0';
    document.getElementById('memoryInfo2').textContent = '¡Encuentra todos los pares de amor!';
    
    // Crear grid
    const grid = document.getElementById('memoryGrid2');
    grid.innerHTML = '';
    
    // Duplicar pares y mezclar
    const cards = [...memoryPairs2, ...memoryPairs2].sort(() => Math.random() - 0.5);
    
    cards.forEach((card, index) => {
        const cardElement = document.createElement('div');
        cardElement.className = 'memory-card';
        cardElement.innerHTML = '?';
        cardElement.dataset.index = index;
        cardElement.dataset.pair = card.pair;
        cardElement.onclick = () => flipMemoryCard2(cardElement);
        grid.appendChild(cardElement);
    });
    
    showSection('memoryGame2');
}

function flipMemoryCard2(card) {
    if (!canFlip2 || card.classList.contains('flipped') || card.classList.contains('matched')) {
        return;
    }
    
    const cardData = memoryPairs2.find(p => p.pair === card.dataset.pair);
    card.innerHTML = cardData.emoji;
    card.classList.add('flipped');
    memoryFlipped2.push(card);
    
    if (memoryFlipped2.length === 2) {
        canFlip2 = false;
        checkMemoryMatch2();
    }
}

function checkMemoryMatch2() {
    const [card1, card2] = memoryFlipped2;
    const isMatch = card1.dataset.pair === card2.dataset.pair;
    
    if (isMatch) {
        memoryScore2 += 10;
        document.getElementById('memoryScore2').textContent = memoryScore2;
        card1.classList.add('matched');
        card2.classList.add('matched');
        memoryFlipped2 = [];
        canFlip2 = true;
        
        if (document.querySelectorAll('#memoryGrid2 .memory-card.matched').length === memoryPairs2.length * 2) {
            document.getElementById('memoryInfo2').textContent = `¡Ganaste! ¡Puntuación: ${memoryScore2}! 🎉`;
        }
    } else {
        setTimeout(() => {
            card1.classList.remove('flipped');
            card2.classList.remove('flipped');
            card1.innerHTML = '?';
            card2.innerHTML = '?';
            memoryFlipped2 = [];
            canFlip2 = true;
        }, 1000);
    }
}

// ==================== MÓDULO DE DIBUJO ====================

let isDrawing = false;
let currentColor = '#ff6b9d';
let currentBrushSize = 3;
let drawingMode = 'pen'; // 'pen' o 'eraser'
let canvas;
let ctx;
let drawings = JSON.parse(localStorage.getItem('drawings')) || [];

function startDrawing() {
    showSection('drawingArea');
    initializeCanvas();
    // resize asegurando que el canvas se ajuste al contenedor
    resizeCanvas();
    // redimensionar al cambiar el tamaño de la ventana (debounce)
    window.addEventListener('resize', debounce(resizeCanvas, 150));
}

// Ajusta el canvas al ancho del contenedor (manteniendo la relación de aspecto)
function resizeCanvas() {
    const wrapper = document.querySelector('.canvas-wrapper');
    if (!wrapper || !canvas) return;

    // relación original (altura / ancho)
    const originalRatio = 600 / 800;
    const styleWidth = Math.min(800, wrapper.clientWidth - 20);
    const desiredWidth = Math.max(200, styleWidth);
    const desiredHeight = Math.round(desiredWidth * originalRatio);

    // guardar contenido actual
    let dataUrl = null;
    try { dataUrl = canvas.toDataURL(); } catch (e) { dataUrl = null; }

    // ajustar atributos reales y estilo
    canvas.width = desiredWidth;
    canvas.height = desiredHeight;
    canvas.style.width = desiredWidth + 'px';
    canvas.style.height = desiredHeight + 'px';

    // restaurar contexto y contenido si existía
    ctx = canvas.getContext('2d');
    if (dataUrl) {
        const img = new Image();
        img.onload = function() {
            // dibujar la imagen escalada al nuevo tamaño
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            ctx.drawImage(img, 0, 0, desiredWidth, desiredHeight);
        };
        img.src = dataUrl;
    } else {
        // si no hay contenido previo, inicializar fondo blanco
        ctx.fillStyle = 'white';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
    }
}

// pequeño debounce
function debounce(func, wait) {
    let timeout;
    return function() {
        const later = () => {
            timeout = null;
            func.apply(this, arguments);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}


function initializeCanvas() {
    canvas = document.getElementById('drawingCanvas');
    ctx = canvas.getContext('2d');
    
    // Llenar el canvas con blanco
    ctx.fillStyle = 'white';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Event listeners para dibujar
    canvas.addEventListener('mousedown', (e) => startStroke(e));
    canvas.addEventListener('mousemove', (e) => draw(e));
    canvas.addEventListener('mouseup', () => stopStroke());
    canvas.addEventListener('mouseout', () => stopStroke());
    
    // Soporte táctil
    canvas.addEventListener('touchstart', (e) => {
        e.preventDefault();
        startStroke(getTouchPos(canvas, e));
    });
    canvas.addEventListener('touchmove', (e) => {
        e.preventDefault();
        draw(getTouchPos(canvas, e));
    });
    canvas.addEventListener('touchend', () => stopStroke());
}

function getTouchPos(canvas, touch) {
    const rect = canvas.getBoundingClientRect();
    return {
        clientX: touch.touches[0].clientX - rect.left,
        clientY: touch.touches[0].clientY - rect.top
    };
}

function startStroke(e) {
    isDrawing = true;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    ctx.beginPath();
    ctx.moveTo(x, y);
}

function draw(e) {
    if (!isDrawing) return;
    
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    if (drawingMode === 'eraser') {
        // Modo goma: usar clearRect para borrar
        ctx.clearRect(x - currentBrushSize / 2, y - currentBrushSize / 2, currentBrushSize, currentBrushSize);
    } else {
        // Modo lápiz: dibujar normalmente
        ctx.strokeStyle = currentColor;
        ctx.lineWidth = currentBrushSize;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.lineTo(x, y);
        ctx.stroke();
    }
}

function stopStroke() {
    isDrawing = false;
    ctx.closePath();
}

function changeColor(color) {
    currentColor = color;
}

function changeBrushSize(size) {
    currentBrushSize = parseInt(size);
    document.getElementById('sizeDisplay').textContent = size + 'px';
}

function setPenMode() {
    drawingMode = 'pen';
    document.getElementById('penBtn').classList.add('btn-mode-active');
    document.getElementById('eraserBtn').classList.remove('btn-mode-active');
}

function setEraserMode() {
    drawingMode = 'eraser';
    document.getElementById('eraserBtn').classList.add('btn-mode-active');
    document.getElementById('penBtn').classList.remove('btn-mode-active');
}

function clearCanvas() {
    if (confirm('¿Estás seguro de que quieres limpiar el lienzo?')) {
        ctx.fillStyle = 'white';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
    }
}

function downloadDrawing() {
    const link = document.createElement('a');
    link.href = canvas.toDataURL('image/png');
    link.download = `dibujo_${new Date().getTime()}.png`;
    link.click();
}

function saveDrawing() {
    const title = prompt('Dale un nombre a tu dibujo:');
    if (title === null) return;
    
    if (title.trim() === '') {
        alert('El nombre no puede estar vacío');
        return;
    }
    
    const drawingData = {
        id: new Date().getTime(),
        title: title,
        image: canvas.toDataURL('image/png'),
        date: new Date().toLocaleString('es-ES')
    };
    
    drawings.push(drawingData);
    localStorage.setItem('drawings', JSON.stringify(drawings));
    alert('¡Dibujo guardado exitosamente! 🎉');
    
    // Limpiar canvas automáticamente
    ctx.fillStyle = 'white';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
}

function showDrawings() {
    const gallery = document.getElementById('drawingsGallery');
    const drawingsList = document.getElementById('drawingsList');
    
    if (drawings.length === 0) {
        alert('Aún no tienes dibujos guardados. ¡Dibuja uno ahora!');
        return;
    }
    
    drawingsList.innerHTML = '';
    
    drawings.forEach((drawing) => {
        const thumbnail = document.createElement('div');
        thumbnail.className = 'drawing-thumbnail';
        thumbnail.innerHTML = `
            <img src="${drawing.image}" alt="${drawing.title}">
            <div class="drawing-info">
                <strong>${drawing.title}</strong>
                <div class="drawing-date">${drawing.date}</div>
                <div class="drawing-actions">
                    <button onclick="downloadDrawingById(${drawing.id})" title="Descargar">⬇️</button>
                    <button onclick="deleteDrawing(${drawing.id})" title="Eliminar">🗑️</button>
                </div>
            </div>
        `;
        drawingsList.appendChild(thumbnail);
    });
    
    gallery.style.display = 'block';
}

function backToDrawing() {
    document.getElementById('drawingsGallery').style.display = 'none';
}

function downloadDrawingById(id) {
    const drawing = drawings.find(d => d.id === id);
    if (drawing) {
        const link = document.createElement('a');
        link.href = drawing.image;
        link.download = `${drawing.title}_${id}.png`;
        link.click();
    }
}

function deleteDrawing(id) {
    if (confirm('¿Estás seguro de que quieres eliminar este dibujo?')) {
        drawings = drawings.filter(d => d.id !== id);
        localStorage.setItem('drawings', JSON.stringify(drawings));
        showDrawings();
    }
}

// ==================== FUNCIÓN DE REINICIO ====================

function resetAll() {
    quizStarted = false;
    currentQuestion = 0;
    quizScore = 0;
    userAnswers = [];
    memoryFlipped1 = [];
    memoryMatched1 = [];
    memoryScore1 = 0;
    canFlip1 = true;
    memoryFlipped2 = [];
    memoryMatched2 = [];
    memoryScore2 = 0;
    canFlip2 = true;
    isDrawing = false;
    
    // Ocultar galería de dibujos
    const gallery = document.getElementById('drawingsGallery');
    if (gallery) {
        gallery.style.display = 'none';
    }
}

// Inicializar
document.addEventListener('DOMContentLoaded', function() {
    console.log('¡Página cargada! Listos para jugar 🎮');
    // Si se abre con hash, mostrar la sección correspondiente (por ejemplo fer.html#quiz)
    try {
        const hash = window.location.hash ? window.location.hash.replace('#','') : '';
        if (hash) {
            if (hash === 'quiz') {
                // inicializar el quiz y mostrarlo
                startQuiz();
            } else {
                showSection(hash);
            }
        }
    } catch (e) {
        console.warn('No se pudo procesar el hash de la URL:', e);
    }
    try { checkShowCartaShortcut(); } catch (e) { /* ignore */ }
});

// If localStorage updates in other tabs/windows, re-check and show shortcuts if needed
window.addEventListener('storage', function(e) {
    if (e.key === 'hasReadCarta' || e.key === 'quizCompleted') {
        try { checkShowCartaShortcut(); } catch (ex) { /* ignore */ }
    }
});

// Navegar a la carta de amor
function goToCarta() {
    // Asegurarse de que el archivo exista en la misma carpeta
    window.location.href = 'carta.html';
}

// Music/widget code moved to music-widget.js
