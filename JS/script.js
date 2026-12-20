
/* CARRUSEL DE LIBROS */

// Seleccionamos el elemento HTML que contiene el carrusel.
const carrusel = document.querySelector('.carrusel-libros');

// Comprobamos que el carrusel existe en la página.
// Esto evita errores en otras páginas que no tengan carrusel.
if (carrusel) {

    // Variables que utilizaremos para controlar el arrastre.
    let pulsado = false;
    let posicionInicial;
    let desplazamientoInicial;


    // ARRASTRAR EL CARRUSEL CON EL RATÓN


    // Detectamos cuándo el usuario pulsa el botón del ratón.
    carrusel.addEventListener('mousedown', (e) => {

        // Indicamos que el ratón está pulsado.
        pulsado = true;

        // Guardamos la posición horizontal inicial del ratón.
        posicionInicial = e.pageX;

        // Guardamos cuánto se había desplazado el carrusel.
        desplazamientoInicial = carrusel.scrollLeft;
    });


    // Detectamos el movimiento del ratón sobre el carrusel.
    carrusel.addEventListener('mousemove', (e) => {

        // Si el ratón no está pulsado, no hacemos nada.
        if (!pulsado) return;

        // Evitamos el comportamiento de selección de texto.
        e.preventDefault();

        // Calculamos cuánto se ha movido el ratón horizontalmente.
        const distancia = e.pageX - posicionInicial;

        // Desplazamos el carrusel según el movimiento del ratón.
        carrusel.scrollLeft = desplazamientoInicial - distancia;
    });


    // Cuando el usuario suelta el ratón,
    // dejamos de arrastrar el carrusel.
    window.addEventListener('mouseup', () => {
        pulsado = false;
    });

    // CENTRAR EL QUINTO LIBRO AL CARGAR LA PÁGINA

    window.addEventListener('load', () => {

        // Seleccionamos todos los libros del carrusel.
        const libros = document.querySelectorAll('.libro');

        // Seleccionamos el quinto libro (posición 4,
        // porque JavaScript empieza a contar desde 0).
        const libroCentral = libros[4];

        // Comprobamos que el quinto libro existe.
        if (libroCentral) {

            // Calculamos la posición necesaria para
            // colocar el libro en el centro del carrusel.
            const posicion = libroCentral.offsetLeft
                - (carrusel.clientWidth / 2)
                + (libroCentral.clientWidth / 2);

            // Aplicamos el desplazamiento calculado.
            carrusel.scrollLeft = posicion;
        }
    });


    // DESTACAR EL LIBRO MÁS CERCANO AL CENTRO
   
    function actualizarLibroDestacado() {

        // Seleccionamos todos los libros.
        const libros = document.querySelectorAll('.libro');

        // Calculamos la posición del centro del carrusel.
        const centro = carrusel.getBoundingClientRect().left
            + carrusel.clientWidth / 2;

        // Variables para guardar el libro más cercano.
        let libroCercano = null;
        let distanciaMinima = Infinity;

        // Recorremos todos los libros del carrusel.
        libros.forEach((libro) => {

            // Obtenemos la posición y el tamaño del libro.
            const posicion = libro.getBoundingClientRect();

            // Calculamos el centro horizontal de cada libro.
            const centroLibro = posicion.left + posicion.width / 2;

            // Calculamos la distancia entre el libro y el centro.
            const distancia = Math.abs(centro - centroLibro);

            // Quitamos la clase destacado de todos los libros.
            libro.classList.remove('destacado');

            // Comprobamos si este libro está más cerca del centro.
            if (distancia < distanciaMinima) {

                // Actualizamos la distancia mínima.
                distanciaMinima = distancia;

                // Guardamos el libro más cercano.
                libroCercano = libro;
            }
        });

        // Añadimos la clase destacado al libro central.
        if (libroCercano) {
            libroCercano.classList.add('destacado');
        }
    }


    // Actualizamos el libro destacado cada vez que
    // el usuario desplaza horizontalmente el carrusel.
    carrusel.addEventListener('scroll', actualizarLibroDestacado);

    // También actualizamos el libro destacado al cargar.
    window.addEventListener('load', actualizarLibroDestacado);
}


/*PÉTALOS QUE SE MUEVEN CON EL SCROLL */

// Seleccionamos el contenedor de los pétalos de la portada.
const contenedorPetalos = document.querySelector('.petalos');

// Comprobamos que el contenedor existe.
// Así evitamos errores en las páginas sin este elemento.
if (contenedorPetalos) {

    // Creamos un array para guardar los datos de cada pétalo.
    const petalos = [];


    // CREACIÓN DE LOS PÉTALOS
  
    // Utilizamos un bucle para crear 25 pétalos.
    for (let i = 0; i < 25; i++) {

        // Creamos un nuevo elemento HTML span.
        const petalo = document.createElement('span');

        // Le asignamos la clase CSS que define su apariencia.
        petalo.classList.add('petalo');

        // Generamos una posición horizontal aleatoria.
        const posicionX = Math.random() * 95;

        // Generamos una posición vertical aleatoria.
        const posicionY = Math.random() * 85;

        // Asignamos una velocidad diferente a cada pétalo.
        const velocidad = 0.15 + Math.random() * 0.5;

        // Generamos un ángulo de rotación aleatorio.
        const giro = Math.random() * 360;

        // Aplicamos las posiciones al elemento.
        petalo.style.left = posicionX + '%';
        petalo.style.top = posicionY + '%';

        // Añadimos el pétalo al contenedor de la portada.
        contenedorPetalos.appendChild(petalo);

        // Guardamos el elemento y sus propiedades en el array.
        petalos.push({
            elemento: petalo,
            velocidad: velocidad,
            giro: giro
        });
    }

    // MOVIMIENTO DE LOS PÉTALOS AL HACER SCROLL
  
    // Detectamos cuándo el usuario desplaza la página.
    window.addEventListener('scroll', () => {

        // Obtenemos la cantidad de desplazamiento vertical.
        const desplazamiento = window.scrollY;

        // Recorremos todos los pétalos creados.
        petalos.forEach((petalo) => {

            // Calculamos cuánto debe moverse cada pétalo.
            // La velocidad es diferente para cada uno.
            const movimiento = desplazamiento * petalo.velocidad;

            // Aplicamos el desplazamiento vertical y la rotación.
            petalo.elemento.style.transform =
                `translateY(${movimiento}px) rotate(${petalo.giro + movimiento}deg)`;
        });
    });
}
