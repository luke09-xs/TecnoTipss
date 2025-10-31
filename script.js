

document.addEventListener('DOMContentLoaded', () => {
    const inputs = document.querySelectorAll('.input-group input');

    // Función para verificar si un input tiene contenido
    function checkInput(input) {
        if (input.value !== "") {
            input.classList.add('valid');
        } else {
            input.classList.remove('valid');
        }
    }

    // Verificar al cargar la página (por si hay autocompletado)
    inputs.forEach(input => {
        checkInput(input);
        // Verificar también cuando el input cambia
        input.addEventListener('input', () => {
            checkInput(input);
        });
    });
});

// Nota:este es un codigo echo por un gran grupo de trabajo//
//Nico,daniel,luke//