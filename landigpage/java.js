// Variable para guardar el número de clics
let cuenta = 0;

// S sonrisas
function sumar() {
    cuenta = cuenta + 1;
    document.getElementById('counterValue').innerText = cuenta;
    
    // Animación visual
    const elemento = document.getElementById('counterValue');
    elemento.style.transform = 'scale(1.2)';
    setTimeout(() => {
        elemento.style.transform = 'scale(1)';
    }, 200);
}

// Reiniciar contador
function reiniciar() {
    cuenta = 0;
    document.getElementById('counterValue').innerText = cuenta;
}

// Desplazarse suavemente
function scrollToSection(id) {
    const section = document.getElementById(id);
    section.scrollIntoView({ behavior: 'smooth' });
}

// Respuesta del quiz
function verificarRespuesta(esCorrecta) {
    const respuestaDiv = document.getElementById('respuesta');
    
    if (esCorrecta === 1) {
        respuestaDiv.innerHTML = '<div class="alert alert-success"><i class="fas fa-check-circle"></i> ¡Correcto! El amor es la base de todo.</div>';
    } else {
        respuestaDiv.innerHTML = '<div class="alert alert-danger"><i class="fas fa-times-circle"></i> Incorrecto. Intenta de nuevo.</div>';
    }
    
    // Limpia
    setTimeout(() => {
        respuestaDiv.innerHTML = '';
    }, 3000);
}