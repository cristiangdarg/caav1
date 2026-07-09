// Base de datos de pictogramas ampliada
const pictogramas = [
    // PERSONAS
    { id: 1, texto: "Yo", cat: "personas", icono: "👦" },
    { id: 2, texto: "Mamá", cat: "personas", icono: "👩" },
    { id: 3, texto: "Papá", cat: "personas", icono: "👨" },
    { id: 4, texto: "Profesor", cat: "personas", icono: "🧑‍🏫" },
    { id: 5, texto: "Amigo", cat: "personas", icono: "🧑‍🤝‍🧑" },

    // ACCIONES
    { id: 6, texto: "Quiero", cat: "acciones", icono: "🫴" },
    { id: 7, texto: "Comer", cat: "acciones", icono: "🥄" },
    { id: 8, texto: "Ir al baño", cat: "acciones", icono: "🚽" },
    { id: 9, texto: "Jugar", cat: "acciones", icono: "🧩" },
    { id: 10, texto: "Dormir", cat: "acciones", icono: "🛌" },
    { id: 11, texto: "Ver", cat: "acciones", icono: "👀" },
    { id: 12, texto: "Escuchar", cat: "acciones", icono: "👂" },

    // EMOCIONES
    { id: 13, texto: "Feliz", cat: "emociones", icono: "😀" },
    { id: 14, texto: "Triste", cat: "emociones", icono: "😢" },
    { id: 15, texto: "Enojado", cat: "emociones", icono: "😡" },
    { id: 16, texto: "Asustado", cat: "emociones", icono: "😨" },
    { id: 17, texto: "Cansado", cat: "emociones", icono: "🥱" },

    // OBJETOS
    { id: 18, texto: "Agua", cat: "objetos", icono: "🥛" },
    { id: 19, texto: "Comida", cat: "objetos", icono: "🍎" },
    { id: 20, texto: "Juguete", cat: "objetos", icono: "🧸" },
    { id: 21, texto: "Tablet", cat: "objetos", icono: "📱" },
    { id: 22, texto: "Libro", cat: "objetos", icono: "📘" },
    { id: 23, texto: "Ropa", cat: "objetos", icono: "👕" },

    // LUGARES
    { id: 24, texto: "Casa", cat: "lugares", icono: "🏠" },
    { id: 25, texto: "Escuela", cat: "lugares", icono: "🏫" },
    { id: 26, texto: "Plaza", cat: "lugares", icono: "🌳" },
    { id: 27, texto: "Médico", cat: "lugares", icono: "🏥" }
];

let fraseActual = [];

// Inicializar la aplicación
document.addEventListener("DOMContentLoaded", () => {
    renderPictograms("todos");
});

// Renderizar las tarjetas en el grid
function renderPictograms(categoria) {
    const grid = document.getElementById("pictogramsGrid");
    grid.innerHTML = "";

    const filtrados = categoria === "todos" 
        ? pictogramas 
        : pictogramas.filter(p => p.cat === categoria);

    filtrados.forEach(p => {
        const card = document.createElement("div");
        card.className = "picto-card";
        card.setAttribute("data-cat", p.cat);
        card.onclick = () => addToPhrase(p);

        // Renderizado usando fuentes de texto de gran tamaño para los emojis
        card.innerHTML = `
            <div class="picto-img" style="font-size: 50px; display:flex; align-items:center; justify-content:center;">${p.icono}</div>
            <span class="picto-label">${p.texto}</span>
        `;
        grid.appendChild(card);
    });
}

// Filtrar por categoría desde el menú superior
function filterCategory(categoria) {
    // Actualizar estados de botones
    document.querySelectorAll(".cat-btn").forEach(btn => btn.classList.remove("active"));
    event.target.classList.add("active");
    
    renderPictograms(categoria);
}

// Añadir pictograma a la barra superior
function addToPhrase(picto) {
    fraseActual.push(picto);
    updatePhraseDisplay();
    
    // Feedback de audio instantáneo por cada item presionado opcional
    speak(picto.texto);
}

// Actualizar visualmente la barra superior
function updatePhraseDisplay() {
    const display = document.getElementById("phraseDisplay");
    display.innerHTML = "";

    fraseActual.forEach((p, index) => {
        const item = document.createElement("div");
        item.className = "picto-card";
        item.setAttribute("data-cat", p.cat);
        item.style.minWidth = "70px";
        item.style.height = "85px";
        item.style.padding = "4px";
        item.onclick = (e) => {
            e.stopPropagation();
            removePhraseItem(index);
        };

        item.innerHTML = `
            <div style="font-size: 30px;">${p.icono}</div>
            <span class="picto-label" style="font-size:0.7rem;">${p.texto}</span>
        `;
        display.appendChild(item);
    });
}

// Quitar un elemento individual de la frase armada
function removePhraseItem(index) {
    fraseActual.splice(index, 1);
    updatePhraseDisplay();
}

// Limpiar la frase completa
function clearPhrase() {
    fraseActual = [];
    updatePhraseDisplay();
}

// Leer la frase armada en voz alta utilizando la Web Speech API
function speakPhrase() {
    if (fraseActual.length === 0) return;
    const textoCompleto = fraseActual.map(p => p.texto).join(" ");
    speak(textoCompleto);
}

function speak(texto) {
    if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel(); // Detiene lecturas previas
        const utterance = new SpeechSynthesisUtterance(texto);
        utterance.lang = 'es-AR'; // Español neutro o regional según soporte del dispositivo
        utterance.rate = 0.9;      // Velocidad ligeramente pausada para claridad
        window.speechSynthesis.speak(utterance);
    }
}