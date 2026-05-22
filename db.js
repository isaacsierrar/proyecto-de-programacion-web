// =============================================
//  db.js - base de datos con localStorage
//  G Records Studio
//
//  localStorage es un espacio que tiene el navegador
//  para guardar informacion aunque cierres la pagina.
//  Guardamos todo como texto en formato JSON y cuando
//  lo necesitamos lo convertimos de vuelta a objeto.
// =============================================


// ---- ARTISTAS ----

// estos son los artistas que aparecen la primera vez que se abre la pagina
// si borramos el localStorage vuelven a aparecer estos
var ARTISTAS_INICIALES = [
  {
    id: 1,
    nombre: "El Costeño",
    genero: "Champeta",
    descripcion: "Máximo representante de la champeta del Caribe colombiano.",
    color: "gold"
  },
  {
    id: 2,
    nombre: "La Reina K",
    genero: "Reggaetón",
    descripcion: "Voz femenina que está rompiendo los charts urbanos.",
    color: "purple"
  },
  {
    id: 3,
    nombre: "Dread Lion",
    genero: "Reggae",
    descripcion: "Mensajes de paz y raíces jamaicanas desde Colombia.",
    color: "green"
  },
  {
    id: 4,
    nombre: "MC Palabra",
    genero: "Rap",
    descripcion: "Letras con propósito social y flow inconfundible.",
    color: "red"
  },
  {
    id: 5,
    nombre: "Afro Beats CR",
    genero: "Afrobeat",
    descripcion: "Fusión africana con sabor colombiano.",
    color: "blue"
  },
  {
    id: 6,
    nombre: "Luna Suave",
    genero: "Balada",
    descripcion: "Voz que emociona con letras profundas y melodías únicas.",
    color: "purple"
  }
];


// funcion para obtener todos los artistas guardados
// si no hay ninguno guardado, devuelve los de ejemplo
function obtenerArtistas() {
  var data = localStorage.getItem('grecords_artistas');

  if (data != null) {
    // JSON.parse convierte el texto guardado a un arreglo de objetos
    return JSON.parse(data);
  } else {
    // primera vez que se abre la pagina - cargamos los artistas de ejemplo
    console.log('no habia artistas guardados, cargando los de ejemplo');
    guardarArtistas(ARTISTAS_INICIALES);
    return ARTISTAS_INICIALES;
  }
}

// funcion para guardar la lista completa de artistas
// JSON.stringify convierte el arreglo a texto para poderlo guardar
function guardarArtistas(lista) {
  localStorage.setItem('grecords_artistas', JSON.stringify(lista));
}

// funcion para agregar un artista nuevo a la lista
function agregarArtista(artista) {
  var lista = obtenerArtistas();

  // usamos Date.now() como ID unico porque siempre da un numero diferente
  artista.id = Date.now();

  lista.push(artista); // push agrega el elemento al final del arreglo
  guardarArtistas(lista);

  console.log('artista agregado:', artista.nombre);
  return artista;
}

// funcion para eliminar un artista usando su ID
function eliminarArtista(id) {
  var lista = obtenerArtistas();

  // filter crea un nuevo arreglo sin el artista que tiene ese id
  var listaActualizada = lista.filter(function (a) {
    return a.id !== id;
  });

  guardarArtistas(listaActualizada);
  console.log('artista eliminado, id:', id);
}


// ---- MENSAJES ----

// funcion para obtener todos los mensajes del formulario
function obtenerMensajes() {
  var data = localStorage.getItem('grecords_mensajes');

  if (data != null) {
    return JSON.parse(data);
  }

  return []; // si no hay mensajes devolvemos un arreglo vacio
}

// funcion para guardar un mensaje nuevo (viene del formulario de contacto)
function guardarMensaje(mensaje) {
  var lista = obtenerMensajes();

  // le agregamos un id unico y la fecha y hora de cuando se envio
  mensaje.id = Date.now();
  mensaje.fecha = new Date().toLocaleDateString('es-CO');
  mensaje.hora = new Date().toLocaleTimeString('es-CO', { hour: '2-digit', minute: '2-digit' });

  // unshift agrega el mensaje al principio para que los mas nuevos aparezcan primero
  lista.unshift(mensaje);

  localStorage.setItem('grecords_mensajes', JSON.stringify(lista));
  console.log('mensaje guardado:', mensaje.nombre, mensaje.apellido);
}

// funcion para eliminar un mensaje por su ID
function eliminarMensaje(id) {
  var lista = obtenerMensajes();
  var listaActualizada = lista.filter(function (m) {
    return m.id !== id;
  });
  localStorage.setItem('grecords_mensajes', JSON.stringify(listaActualizada));
}

// funcion para borrar TODOS los datos (artistas y mensajes)
// cuidado con esta funcion - no se puede deshacer
function limpiarTodo() {
  localStorage.removeItem('grecords_artistas');
  localStorage.removeItem('grecords_mensajes');
  console.log('todos los datos fueron borrados');
}
