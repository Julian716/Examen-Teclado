document.addEventListener("DOMContentLoaded", function() {

    const pantalla = document.getElementById('pantalla');
    // Selecciona todos los botones del teclado
    const teclas = document.querySelectorAll('.tecla');
    let texto = '';
    let lastKey = null;
    // Guarda el tiempo del último clic
    let lastTime = 0;
    // Índice del carácter actual dentro del botón presionado
    let charIndex = 0;
    const delay = 800; // ms para cambiar de letra

    // Para cada tecla del teclado
    teclas.forEach(tecla => {
        tecla.addEventListener('click', () => {
            let chars = tecla.getAttribute('data-chars');
            // Si la tecla es la de 0, agregamos el espacio como segunda opción
            if (chars === "0") {
                chars = "0 ";
            }
            // Obtiene el tiempo actual
            const now = Date.now();

            // Si se presiona la misma tecla en menos de 'delay' ms
            if (lastKey === tecla && (now - lastTime) < delay) {
                // Siguiente letra del mismo botón
                charIndex = (charIndex + 1) % chars.length;
                // Reemplaza el último carácter por el nuevo seleccionado
                texto = texto.slice(0, -1) + chars[charIndex];

            } else {
                // Nuevo botón o mucho tiempo después
                charIndex = 0;
                texto += chars[charIndex];
            }

            // Muestra el texto en la pantalla tal cual está
            pantalla.textContent = texto;
            lastKey = tecla;
            lastTime = now;
        });
    });

    // Evento para el botón "Borrar"
    document.getElementById('borrar').onclick = function() {
        // Elimina el último carácter del texto
        texto = texto.slice(0, -1);
        pantalla.textContent = texto;
    };

    // Evento para el botón "Enviar"
    document.getElementById('enviar').onclick = function() {
        alert('Texto enviado: ' + pantalla.textContent);
        // Limpia el texto y la pantalla
        texto = '';
        pantalla.textContent = '';
    };
    
});