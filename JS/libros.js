
// DATOS DE LOS LIBROS
// Cada identificador debe coincidir con el de la URL del catálogo.

const libros = {

    "alchemised": {
        titulo: "Alchemised",
        autor: "SenLinYu",
        genero: "Fantasía oscura",
        editorial: "Montena",
        formato: "Consultar edición",
        imagen: "IMG/libro1.jpg",
        sinopsis: "En un mundo devastado por la guerra y dominado por la nigromancia, Helena Marino, una antigua alquimista, permanece cautiva y ha perdido gran parte de sus recuerdos. Para descubrir qué ocurrió realmente, tendrá que enfrentarse a los secretos de su pasado.",
        enlaceEditorial: "https://www.penguinlibros.com/es/libros-de-fantasia/384112-libro-alchemised-9788410050075"
    },

    "quicksilver": {
        titulo: "Quicksilver",
        autor: "Callie Hart",
        genero: "Fantasía romántica",
        editorial: "Pendiente de confirmar edición",
        formato: "Consultar edición",
        imagen: "IMG/libro9.jpg",
        sinopsis: "Una historia de fantasía romántica ambientada en un mundo de magia, criaturas feéricas y secretos. Saeris se verá envuelta en una aventura que cambiará por completo su destino.",
        enlaceEditorial: ""
    },

    "muerte-oscuridad": {
        titulo: "Muerte a la Oscuridad",
        autor: "Stella Tack",
        genero: "Fantasía urbana",
        editorial: "Inlov",
        formato: "Tapa dura",
        imagen: "IMG/libro6.jpg",
        sinopsis: "Leaf Young termina poseída por un demonio y recibe una oportunidad inesperada: ingresar en la Black Bird Academy, una escuela donde se forman los exorcistas encargados de proteger a la humanidad. Allí tendrá que aprender a controlar su nueva situación.",
        enlaceEditorial: "https://www.editorialinlov.com/libros/muerte-a-la-oscuridad"
    },

    "alas-sangre": {
        titulo: "Alas de sangre",
        autor: "Rebecca Yarros",
        genero: "Fantasía romántica",
        editorial: "Editorial Planeta",
        formato: "Tapa dura",
        imagen: "IMG/libro5.jpg",
        sinopsis: "Violet Sorrengail esperaba llevar una vida tranquila entre los escribas, pero las órdenes de su madre la obligan a ingresar en el Colegio de Guerra de Basgiath. Allí tendrá que enfrentarse a duras pruebas para conseguir un vínculo con un dragón y sobrevivir.",
        enlaceEditorial: "https://www.planetadelibros.com/libro-alas-de-sangre-empireo-1/384147"
    },

    "todos-lugares": {
        titulo: "Todos los lugares que mantuvimos en secreto",
        autor: "Inma Rubiales",
        genero: "Romance contemporáneo",
        editorial: "Editorial Planeta",
        formato: "Consultar edición",
        imagen: "IMG/libro11.jpg",
        sinopsis: "Maeve atraviesa una etapa complicada de su vida y decide regresar al pueblo donde pasó parte de su infancia. Allí se reencuentra con Connor, su antiguo mejor amigo. Juntos elaborarán una lista de experiencias que quieren vivir y descubrirán nuevas formas de mirar al futuro.",
        enlaceEditorial: "https://www.planetadelibros.com/libro-todos-los-lugares-que-mantuvimos-en-secreto/390037"
    },

    "heartless": {
        titulo: "Heartless",
        autor: "Elsie Silver",
        genero: "Romance contemporáneo",
        editorial: "Contraluz",
        formato: "Consultar edición",
        imagen: "IMG/libro12.jpg",
        sinopsis: "Ficha descriptiva pendiente de completar tras confirmar la edición concreta del libro.",
        enlaceEditorial: ""
    },

    "hunting-adeline": {
        titulo: "Hunting Adeline",
        autor: "H. D. Carlton",
        genero: "Dark romance",
        editorial: "Pendiente de confirmar edición",
        formato: "Consultar edición",
        imagen: "IMG/libro2.jpg",
        sinopsis: "Segunda parte de la bilogía Cat and Mouse. La historia continúa siguiendo a Adeline y Zade, mientras ambos se enfrentan a las consecuencias de los acontecimientos anteriores.",
        enlaceEditorial: ""
    },

    "deseos-navidad": {
        titulo: "10 deseos oscuros por Navidad",
        autor: "Lucero Gil",
        genero: "Dark romance",
        editorial: "Pendiente de confirmar edición",
        formato: "Consultar edición",
        imagen: "IMG/libro3.jpg",
        sinopsis: "Ficha descriptiva pendiente de completar tras confirmar la edición concreta del libro.",
        enlaceEditorial: ""
    },

    "boss": {
        titulo: "Boss",
        autor: "Eva Muñoz",
        genero: "Dark romance",
        editorial: "Montena",
        formato: "Tapa blanda",
        imagen: "IMG/libro7.jpg",
        sinopsis: "Emma James se convierte en el objetivo de una poderosa familia de la mafia rusa. En medio de rivalidades y secretos, tendrá que luchar por su supervivencia mientras se ve envuelta en un peligroso juego.",
        enlaceEditorial: "https://www.penguinlibros.com/es/novela-romantica/392899-libro-boss-9788419848307"
    },

    "a-oscuras": {
        titulo: "A oscuras",
        autor: "Navessa Allen",
        genero: "Romance oscuro",
        editorial: "Ediciones B",
        formato: "Consultar edición",
        imagen: "IMG/libro10.jpg",
        sinopsis: "Alyssa Cappellucci siente fascinación por los hombres enmascarados que sigue por internet. Lo que comienza como una fantasía da un giro inesperado cuando uno de ellos entra en su vida.",
        enlaceEditorial: "https://www.penguinlibros.com/es/novela-romantica/365622-libro-a-oscuras-adentrate-en-la-oscuridad-1-9788466680516"
    },

    "la-asistenta": {
        titulo: "La asistenta",
        autor: "Freida McFadden",
        genero: "Thriller psicológico",
        editorial: "Suma de Letras",
        formato: "Consultar edición",
        imagen: "IMG/libro13.jpg",
        sinopsis: "Millie consigue trabajo como asistenta en casa de la familia Winchester. Al principio parece una oportunidad perfecta, pero pronto empieza a descubrir comportamientos extraños y secretos que convierten su nuevo empleo en una situación inquietante.",
        enlaceEditorial: "https://www.penguinlibros.com/es/novela-negra-misterio-y-thriller/330291-libro-la-asistenta-9788491294283"
    },

    "it": {
        titulo: "IT",
        autor: "Stephen King",
        genero: "Terror",
        editorial: "Debolsillo",
        formato: "Consultar edición",
        imagen: "IMG/libro14.jpg",
        sinopsis: "En el pueblo de Derry ocurren sucesos inquietantes que parecen repetirse con el paso de los años. Un grupo de amigos tendrá que enfrentarse a una amenaza relacionada con los recuerdos de su infancia.",
        enlaceEditorial: "https://www.penguinlibros.com/es/novela-negra-misterio-y-thriller/34200-libro-it-9788466345347"
    }
};


// CARGAR LOS DATOS DEL LIBRO SELECCIONADO

// Obtenemos el identificador que aparece después de ?id= en la URL.
const parametrosURL = new URLSearchParams(window.location.search);
const idLibro = parametrosURL.get("id");

// Buscamos el libro correspondiente dentro del objeto.
const libroSeleccionado = libros[idLibro];

// Comprobamos si existe el libro.
if (libroSeleccionado) {

    // Actualizamos el título de la página.
    document.title = libroSeleccionado.titulo + " | Aurea Editorial";

    // Mostramos los datos en la ficha.
    document.getElementById("titulo-libro").textContent = libroSeleccionado.titulo;
    document.getElementById("autor-libro").textContent = libroSeleccionado.autor;
    document.getElementById("genero-libro").textContent = libroSeleccionado.genero;
    document.getElementById("sinopsis-libro").textContent = libroSeleccionado.sinopsis;

    // Actualizamos los datos técnicos.
    document.getElementById("dato-autor").textContent = libroSeleccionado.autor;
    document.getElementById("dato-genero").textContent = libroSeleccionado.genero;
    document.getElementById("dato-editorial").textContent = libroSeleccionado.editorial;
    document.getElementById("dato-formato").textContent = libroSeleccionado.formato;

    // Cambiamos la portada según el libro seleccionado.
    const portada = document.getElementById("portada-libro");
    portada.src = libroSeleccionado.imagen;
    portada.alt = "Portada de " + libroSeleccionado.titulo;

    // Actualizamos el enlace a la página oficial de la editorial.
    const enlaceEditorial = document.getElementById("enlace-editorial");

    if (libroSeleccionado.enlaceEditorial) {
        enlaceEditorial.href = libroSeleccionado.enlaceEditorial;
        enlaceEditorial.style.display = "inline-block";
    } else {
        enlaceEditorial.style.display = "none";
    }

} else {

    // Si el identificador no existe, mostramos un mensaje.
    document.getElementById("titulo-libro").textContent = "Libro no encontrado";
    document.getElementById("autor-libro").textContent = "";
    document.getElementById("genero-libro").textContent = "";
    document.getElementById("sinopsis-libro").textContent =
        "No hemos encontrado el libro que buscas. Vuelve al catálogo para descubrir nuestras lecturas.";

    // Ocultamos el enlace si el libro no existe.
    document.getElementById("enlace-editorial").style.display = "none";
}
