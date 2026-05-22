// =============================================
//  artistas.js - pagina de artistas
//  G Records Studio
//  aqui mostramos las tarjetas de los artistas
//  y los filtros por genero
// =============================================


// ---- cursor ----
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


// ---- animaciones de entrada ----
// usamos IntersectionObserver para animar elementos cuando aparecen en pantalla
var observador = new IntersectionObserver(function (entries) {
  for (var i = 0; i < entries.length; i++) {
    if (entries[i].isIntersecting) {
      entries[i].target.classList.add('visible');
    }
  }
}, { threshold: 0.1 });

var elementosAnimados = document.querySelectorAll('.reveal');
for (var i = 0; i < elementosAnimados.length; i++) {
  observador.observe(elementosAnimados[i]);
}


// ---- funcion principal: mostrar tarjetas de artistas ----
// recibe un arreglo de artistas y los dibuja en el grid
function renderizarArtistas(lista) {
  var grid = document.getElementById('artistasGrid');
  var sinResultados = document.getElementById('sinResultados');

  grid.innerHTML = ''; // borramos las tarjetas anteriores

  // si no hay artistas para mostrar, mostramos el mensaje
  if (lista.length === 0) {
    sinResultados.style.display = 'block';
    console.log('no se encontraron artistas para este genero');
    return;
  }

  sinResultados.style.display = 'none';

  console.log('mostrando', lista.length, 'artistas');

  // creamos una tarjeta por cada artista del arreglo
  for (var i = 0; i < lista.length; i++) {
    var artista = lista[i];

    // tomamos la primera letra del nombre como avatar
    var inicial = artista.nombre.charAt(0).toUpperCase();

    var tarjeta = document.createElement('div');
    tarjeta.className = 'artista-card reveal'; // reveal para la animacion de entrada

    // construimos el HTML de la tarjeta
    tarjeta.innerHTML =
      '<div class="artista-inicial color-' + artista.color + '">' + inicial + '</div>' +
      '<div class="artista-info">' +
        '<span class="artista-genero">' + artista.genero + '</span>' +
        '<h3>' + artista.nombre + '</h3>' +
        '<p>' + artista.descripcion + '</p>' +
      '</div>';

    grid.appendChild(tarjeta);

    // registramos la tarjeta nueva en el observador para que se anime
    observador.observe(tarjeta);
  }
}


// ---- filtros por genero ----
var botonesF = document.querySelectorAll('.filtro');

// cargamos todos los artistas desde localStorage (funcion de db.js)
var todosLosArtistas = obtenerArtistas();
console.log('artistas cargados:', todosLosArtistas.length);

// mostramos todos al cargar la pagina
renderizarArtistas(todosLosArtistas);

// cuando se hace clic en un filtro
for (var i = 0; i < botonesF.length; i++) {
  botonesF[i].addEventListener('click', function () {
    // marcamos el boton clickeado como activo
    for (var j = 0; j < botonesF.length; j++) {
      botonesF[j].classList.remove('active');
    }
    this.classList.add('active');

    var generoElegido = this.getAttribute('data-genero');
    console.log('filtrando por genero:', generoElegido);

    if (generoElegido === 'todos') {
      // si es "todos" mostramos todos los artistas
      renderizarArtistas(todosLosArtistas);
    } else {
      // si no, filtramos por el genero seleccionado
      var artistasFiltrados = [];

      for (var k = 0; k < todosLosArtistas.length; k++) {
        if (todosLosArtistas[k].genero === generoElegido) {
          artistasFiltrados.push(todosLosArtistas[k]);
        }
      }

      renderizarArtistas(artistasFiltrados);
    }
  });
}
