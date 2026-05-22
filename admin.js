// =============================================
//  admin.js - logica del panel de administracion
//  G Records Studio
//  aqui manejamos los mensajes y los artistas
// =============================================


// ---- cursor (lo movemos con el mouse) ----
var cursor = document.getElementById('cursor');
document.addEventListener('mousemove', function (e) {
  cursor.style.left = e.clientX + 'px';
  cursor.style.top = e.clientY + 'px';
});


// ---- menu hamburguesa ----
var btnHamburguesa = document.getElementById('hamburger');
var menuMovil = document.getElementById('mobileNav');

btnHamburguesa.addEventListener('click', function () {
  btnHamburguesa.classList.toggle('open');
  menuMovil.classList.toggle('open');
});


// =============================================
//  NAVEGACION DEL SIDEBAR
//  cuando se hace clic en mensajes o artistas
//  mostramos la seccion correspondiente
// =============================================
var linksAdmin = document.querySelectorAll('.admin-link');
var seccionesAdmin = document.querySelectorAll('.admin-section');

for (var i = 0; i < linksAdmin.length; i++) {
  linksAdmin[i].addEventListener('click', function (e) {
    e.preventDefault(); // evitamos que el link navegue

    var seccionDestino = this.getAttribute('data-section');
    console.log('navegando a seccion:', seccionDestino);

    // quitamos la clase active de todos los links y secciones
    for (var j = 0; j < linksAdmin.length; j++) {
      linksAdmin[j].classList.remove('active');
    }
    for (var k = 0; k < seccionesAdmin.length; k++) {
      seccionesAdmin[k].classList.remove('active');
    }

    // activamos el link clickeado y su seccion
    this.classList.add('active');
    document.getElementById('sec-' + seccionDestino).classList.add('active');
  });
}


// =============================================
//  SECCION DE MENSAJES
// =============================================

function renderizarMensajes() {
  // obtenemos los mensajes guardados (funcion de db.js)
  var listaMensajes = obtenerMensajes();
  var contenedor = document.getElementById('mensajesLista');
  var estadoVacio = document.getElementById('emptyMensajes');
  var badge = document.getElementById('badgeMensajes');

  // actualizamos el numero que aparece en el sidebar
  badge.textContent = listaMensajes.length;

  contenedor.innerHTML = ''; // limpiamos antes de volver a pintar

  // si no hay mensajes mostramos el estado vacio
  if (listaMensajes.length === 0) {
    estadoVacio.style.display = 'block';
    console.log('no hay mensajes todavia');
    return;
  }

  estadoVacio.style.display = 'none';

  // creamos una tarjeta por cada mensaje
  for (var i = 0; i < listaMensajes.length; i++) {
    var msg = listaMensajes[i];

    var tarjeta = document.createElement('div');
    tarjeta.className = 'mensaje-card';

    // construimos el HTML de la tarjeta con los datos del mensaje
    tarjeta.innerHTML =
      '<div class="msg-head">' +
        '<div>' +
          '<span class="msg-nombre">' + msg.nombre + ' ' + msg.apellido + '</span>' +
          '<span class="msg-genero">' + (msg.genero || '—') + '</span>' +
        '</div>' +
        '<div class="msg-meta">' +
          '<span class="msg-fecha">' + msg.fecha + ' · ' + msg.hora + '</span>' +
          '<button class="btn-eliminar" data-id="' + msg.id + '">✕ Eliminar</button>' +
        '</div>' +
      '</div>' +
      '<div class="msg-body">' +
        '<div class="msg-campo"><span>Correo</span>' + msg.email + '</div>' +
        '<div class="msg-campo"><span>Servicio</span>' + (msg.servicio || '—') + '</div>' +
        '<div class="msg-mensaje"><span>Mensaje</span><p>' + msg.mensaje + '</p></div>' +
      '</div>';

    contenedor.appendChild(tarjeta);
  }

  // agregamos el evento de eliminar a cada boton
  var botonesEliminar = contenedor.querySelectorAll('.btn-eliminar');
  for (var i = 0; i < botonesEliminar.length; i++) {
    botonesEliminar[i].addEventListener('click', function () {
      var idMensaje = parseInt(this.getAttribute('data-id'));
      eliminarMensaje(idMensaje); // funcion de db.js
      renderizarMensajes(); // volvemos a pintar la lista
      console.log('mensaje eliminado, id:', idMensaje);
    });
  }
}

// llamamos la funcion al cargar la pagina para mostrar los mensajes
renderizarMensajes();


// =============================================
//  SECCION DE ARTISTAS
// =============================================

function renderizarArtistasAdmin() {
  var listaArtistas = obtenerArtistas(); // funcion de db.js
  var contenedor = document.getElementById('artistasAdminLista');
  var badge = document.getElementById('badgeArtistas');

  badge.textContent = listaArtistas.length;
  contenedor.innerHTML = ''; // limpiamos antes de pintar

  for (var i = 0; i < listaArtistas.length; i++) {
    var artista = listaArtistas[i];

    var fila = document.createElement('div');
    fila.className = 'artista-fila';

    // la inicial es la primera letra del nombre en mayuscula
    var inicial = artista.nombre.charAt(0).toUpperCase();

    fila.innerHTML =
      '<div class="artista-fila-inicial color-' + artista.color + '">' + inicial + '</div>' +
      '<div class="artista-fila-info">' +
        '<strong>' + artista.nombre + '</strong>' +
        '<span>' + artista.genero + '</span>' +
      '</div>' +
      '<p class="artista-fila-desc">' + artista.descripcion + '</p>' +
      '<button class="btn-eliminar" data-id="' + artista.id + '">✕</button>';

    contenedor.appendChild(fila);
  }

  // botones de eliminar artista
  var botonesEliminar = contenedor.querySelectorAll('.btn-eliminar');
  for (var i = 0; i < botonesEliminar.length; i++) {
    botonesEliminar[i].addEventListener('click', function () {
      var idArtista = parseInt(this.getAttribute('data-id'));
      if (confirm('¿Eliminar este artista?')) {
        eliminarArtista(idArtista); // funcion de db.js
        renderizarArtistasAdmin();
        console.log('artista eliminado, id:', idArtista);
      }
    });
  }
}

// cargamos los artistas al iniciar
renderizarArtistasAdmin();


// ---- formulario para agregar artista nuevo ----
document.getElementById('btnAgregarArtista').addEventListener('click', function () {
  // obtenemos los valores del formulario
  var nombre = document.getElementById('newNombre').value.trim();
  var genero = document.getElementById('newGenero').value;
  var descripcion = document.getElementById('newDesc').value.trim();
  var color = document.getElementById('newColor').value;
  var msgAgregar = document.getElementById('addMsg');

  console.log('intentando agregar artista:', nombre, genero);

  // validamos que esten todos los campos llenos
  if (nombre === '' || genero === '' || descripcion === '') {
    msgAgregar.textContent = '⚠ Completa todos los campos.';
    msgAgregar.style.color = '#e05050';
    return; // salimos si falta algo
  }

  // agregamos el artista usando la funcion de db.js
  agregarArtista({
    nombre: nombre,
    genero: genero,
    descripcion: descripcion,
    color: color
  });

  // limpiamos el formulario
  document.getElementById('newNombre').value = '';
  document.getElementById('newGenero').value = '';
  document.getElementById('newDesc').value = '';

  // mostramos mensaje de exito
  msgAgregar.textContent = '✓ Artista agregado.';
  msgAgregar.style.color = '#c9a84c';

  // borramos el mensaje despues de 3 segundos
  setTimeout(function () {
    msgAgregar.textContent = '';
  }, 3000);

  renderizarArtistasAdmin(); // actualizamos la lista
});


// ---- boton limpiar todo ----
document.getElementById('btnLimpiar').addEventListener('click', function () {
  // pedimos confirmacion antes de borrar todo
  if (confirm('¿Seguro que quieres borrar TODOS los datos? Esto no se puede deshacer.')) {
    limpiarTodo(); // funcion de db.js - borra artistas y mensajes
    renderizarMensajes();
    renderizarArtistasAdmin();
    console.log('todos los datos borrados');
  }
});
